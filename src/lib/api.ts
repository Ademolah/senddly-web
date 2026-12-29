export type BackendRole = 'SENDER' | 'MERCHANT' | 'RIDER' | 'FLEET_OWNER';

export interface BackendUserProfile {
  id: string;
  email?: string | null;
  phone_number?: string | null;
  phoneNumber?: string | null;
  first_name?: string | null;
  firstName?: string | null;
  last_name?: string | null;
  lastName?: string | null;
  full_name?: string | null;
  fullName?: string | null;
  role?: BackendRole | string;
  kyc_tier?: 1 | 2;
  is_active?: boolean;
  bvn_verified?: boolean;
  cac_number?: string | null;
  profile_photo_url?: string | null;
  created_at?: string;
  deleted_at?: string | null;
  rider_profile_id?: string;
  rider_kyc_status?: string;
  vehicle_id?: string;
  vehicle_class?: 'BIKE' | 'MINI_VAN' | 'TRUCK';
  bike_type?: 'MOTORCYCLE' | 'BICYCLE' | null;
  vehicle_fuel_type?: 'PMS' | 'CNG' | 'EV' | 'PEDAL';
  plate_number?: string | null;
  fleet_tag?: string | null;
  vehicle_make_model?: string;
}

export interface BackendWalletSummary {
  id: string;
  available_balance: number | string;
  escrow_balance: number | string;
  currency: string;
  is_frozen: boolean;
}

export interface BootstrapPayload {
  phoneNumber: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
  role: BackendRole;
}

export interface MeResponseData {
  user: BackendUserProfile;
  wallet: BackendWalletSummary | null;
}

interface ApiEnvelope<T> {
  status?: string;
  code?: string;
  message?: string;
  details?: unknown;
  data?: T;
}

function normalizeApiBase(raw: string): string {
  return raw
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/api\/v1$/i, '');
}

const rawApiUrl = String(import.meta.env.VITE_API_URL ?? '');
export const API_BASE_URL = normalizeApiBase(rawApiUrl);
export const isApiConfigured = Boolean(API_BASE_URL);

export class ApiClientError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(message: string, status: number, code = 'API_ERROR', details?: unknown) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function friendlySyncError(err: unknown): string {
  if (err instanceof ApiClientError) {
    const pgCode =
      err.details && typeof err.details === 'object' && 'code' in err.details
        ? String((err.details as { code?: unknown }).code ?? '')
        : '';

    if (err.code === 'PROFILE_INIT_FAILED' && pgCode === '23505') {
      return 'This phone number or email is already linked to another Senddly account.';
    }

    if (err.code === 'INVALID_NAME') {
      return 'Enter your legal first and last name matching your government ID (at least 2 characters each).';
    }

    return err.message;
  }

  if (err instanceof Error && err.message.trim()) {
    return err.message;
  }

  return 'Could not sync your Senddly profile right now.';
}

function formatErrorMessage(payload: ApiEnvelope<unknown> | null, fallback: string): string {
  if (!payload) return fallback;
  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message.trim();
  }
  return fallback;
}

async function apiRequest<T>(
  path: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiClientError(
      'Set VITE_API_URL in .env to sync accounts with the Senddly backend.',
      0,
      'API_NOT_CONFIGURED'
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
        ...(options.headers ?? {}),
      },
    });

    const rawText = await response.text();
    let parsed: ApiEnvelope<T> | null = null;
    if (rawText) {
      try {
        parsed = JSON.parse(rawText) as ApiEnvelope<T>;
      } catch {
        parsed = null;
      }
    }

    if (!response.ok) {
      throw new ApiClientError(
        formatErrorMessage(parsed, `Request failed (${response.status})`),
        response.status,
        parsed?.code ?? 'API_ERROR',
        parsed?.details
      );
    }

    if (!parsed || parsed.data === undefined) {
      throw new ApiClientError(
        'Unexpected response from the Senddly server.',
        response.status,
        'INVALID_RESPONSE'
      );
    }

    return parsed.data;
  } catch (err) {
    if (err instanceof ApiClientError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiClientError(
        'The server took too long to respond. Tap retry in a moment.',
        408,
        'TIMEOUT'
      );
    }
    throw new ApiClientError(
      'Could not reach the Senddly API. Check your connection or backend CORS settings.',
      0,
      'NETWORK_ERROR'
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function fetchMe(accessToken: string): Promise<MeResponseData> {
  return apiRequest<MeResponseData>('/api/v1/auth/me', accessToken, {
    method: 'GET',
  });
}

export function bootstrapBackendProfile(
  accessToken: string,
  payload: BootstrapPayload
): Promise<BackendUserProfile> {
  return apiRequest<BackendUserProfile>('/api/v1/auth/bootstrap', accessToken, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
