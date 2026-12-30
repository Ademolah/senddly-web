import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bike,
  Building2,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Package,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import {
  AUTH_ROLE_META,
  type ActionMode,
  type CityCode,
} from '../data/siteContent';
import {
  ApiClientError,
  bootstrapBackendProfile,
  fetchMe,
  friendlySyncError,
  isApiConfigured,
  type BackendRole,
  type BackendUserProfile,
  type BackendWalletSummary,
  type BootstrapPayload,
} from '../lib/api';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type AuthView = 'login' | 'signup' | 'verify' | 'forgot' | 'forgot-otp' | 'reset-password';
type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

const RECOVERY_OTP_LENGTH = 6;
const RECOVERY_RESEND_COOLDOWN_SECONDS = 60;
const RECOVERY_MIN_PASSWORD_LENGTH = 8;
const RECOVERY_STORAGE_KEY = 'senddly_password_recovery_pending';

function readRecoveryPendingFlag(): boolean {
  try {
    return window.sessionStorage.getItem(RECOVERY_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeRecoveryPendingFlag(pending: boolean): void {
  try {
    if (pending) {
      window.sessionStorage.setItem(RECOVERY_STORAGE_KEY, '1');
    } else {
      window.sessionStorage.removeItem(RECOVERY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted browsers.
  }
}

function parseRole(raw: string | null): ActionMode {
  const normalized = (raw ?? '').toLowerCase();
  if (normalized === 'rider' || normalized === 'deliver') return 'deliver';
  if (normalized === 'fleet' || normalized === 'fleet_owner') return 'fleet';
  return 'send';
}

function parseCity(raw: string | null): CityCode {
  if (raw === 'ABV' || raw === 'PHC') return raw;
  return 'LOS';
}

function parseView(raw: string | null): AuthView {
  if (raw === 'signup') return 'signup';
  if (raw === 'forgot') return 'forgot';
  return 'login';
}

function sanitizeNigerianPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('234') && digits.length > 10) {
    digits = digits.slice(3);
  }
  digits = digits.replace(/^0+/, '');
  return digits.slice(0, 10);
}

function roleToBackendEnum(role: ActionMode): BackendRole {
  if (role === 'deliver') return 'RIDER';
  if (role === 'fleet') return 'FLEET_OWNER';
  return 'SENDER';
}

function normalizeBackendRole(raw: unknown): BackendRole {
  const val = String(raw ?? 'SENDER').toUpperCase();
  if (val === 'RIDER') return 'RIDER';
  if (val === 'FLEET' || val === 'FLEET_OWNER') return 'FLEET_OWNER';
  if (val === 'MERCHANT') return 'MERCHANT';
  return 'SENDER';
}

function backendRoleToActionMode(role: BackendRole): ActionMode {
  if (role === 'RIDER') return 'deliver';
  if (role === 'FLEET_OWNER') return 'fleet';
  return 'send';
}

function formatBackendRoleLabel(role: BackendRole): string {
  if (role === 'RIDER') return 'Rider';
  if (role === 'FLEET_OWNER') return 'Fleet operator';
  if (role === 'MERCHANT') return 'Merchant';
  return 'Sender';
}

function cityName(code: CityCode): string {
  if (code === 'ABV') return 'Abuja';
  if (code === 'PHC') return 'Port Harcourt';
  return 'Lagos';
}

function buildBootstrapPayloadFromSession(nextSession: Session): BootstrapPayload | null {
  const meta = nextSession.user.user_metadata ?? {};
  const rawPhone = String(meta.phone ?? meta.phone_number ?? nextSession.user.phone ?? '').trim();
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    return null;
  }

  const rawFirst = String(meta.first_name ?? meta.firstName ?? '').trim();
  const rawLast = String(meta.last_name ?? meta.lastName ?? '').trim();
  const rawFull = String(meta.full_name ?? meta.fullName ?? '').trim();

  const hasSplit = rawFirst.length >= 2 && rawLast.length >= 2;
  const fallbackFull = rawFull.length >= 2 ? rawFull : '';

  if (!hasSplit && !fallbackFull) {
    return null;
  }

  const payload: BootstrapPayload = {
    phoneNumber: rawPhone.startsWith('+') ? rawPhone : `+${digitsOnly}`,
    email: nextSession.user.email ?? undefined,
    role: normalizeBackendRole(meta.account_type ?? meta.role),
  };

  if (hasSplit) {
    payload.firstName = rawFirst.slice(0, 80);
    payload.lastName = rawLast.slice(0, 80);
    payload.fullName = (fallbackFull || `${rawFirst} ${rawLast}`).slice(0, 160);
  } else {
    payload.fullName = fallbackFull.slice(0, 160);
  }

  return payload;
}

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [view, setView] = useState<AuthView>(() => parseView(searchParams.get('mode')));
  const [role, setRole] = useState<ActionMode>(() => parseRole(searchParams.get('role')));
  const [city, setCity] = useState<CityCode>(() => parseCity(searchParams.get('city')));

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [otpToken, setOtpToken] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [recoveryOtp, setRecoveryOtp] = useState('');
  const [recoveryVerified, setRecoveryVerified] = useState(false);
  const [recoveryCooldown, setRecoveryCooldown] = useState(0);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);

  const [backendProfile, setBackendProfile] = useState<BackendUserProfile | null>(null);
  const [backendWallet, setBackendWallet] = useState<BackendWalletSummary | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [syncError, setSyncError] = useState('');

  const explicitAuthRef = useRef(false);
  const recoveryModeRef = useRef(false);
  const syncInFlightRef = useRef<string | null>(null);
  const syncedUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (recoveryModeRef.current || readRecoveryPendingFlag()) {
      setView('reset-password');
    } else {
      setView(parseView(searchParams.get('mode')));
    }
    if (searchParams.get('role')) setRole(parseRole(searchParams.get('role')));
    if (searchParams.get('city')) setCity(parseCity(searchParams.get('city')));
  }, [searchParams]);

  const syncBackendSession = useCallback(
    async (
      activeSession: Session,
      explicitPayload?: BootstrapPayload,
      preferBootstrap = false
    ) => {
      const userId = activeSession.user.id;
      if (syncInFlightRef.current === userId) return;
      if (!isApiConfigured) {
        setSyncStatus('error');
        setSyncError('VITE_API_URL is not configured in this environment.');
        return;
      }

      syncInFlightRef.current = userId;
      setSyncStatus('syncing');
      setSyncError('');

      const token = activeSession.access_token;

      try {
        if (preferBootstrap) {
          const payload = explicitPayload ?? buildBootstrapPayloadFromSession(activeSession);
          if (!payload) {
            setSyncStatus('error');
            setSyncError(
              'Missing name or phone details to finish profile setup. Open the Senddly mobile app to complete setup.'
            );
            return;
          }

          try {
            const created = await bootstrapBackendProfile(token, payload);
            setBackendProfile(created);
            setBackendWallet(null);
            syncedUserIdRef.current = userId;
            setSyncStatus('synced');
            return;
          } catch (err) {
            if (err instanceof ApiClientError && err.status === 409) {
              const me = await fetchMe(token);
              setBackendProfile(me.user);
              setBackendWallet(me.wallet);
              syncedUserIdRef.current = userId;
              setSyncStatus('synced');
              return;
            }
            throw err;
          }
        }

        try {
          const me = await fetchMe(token);
          setBackendProfile(me.user);
          setBackendWallet(me.wallet);
          syncedUserIdRef.current = userId;
          setSyncStatus('synced');
          return;
        } catch (err) {
          if (
            err instanceof ApiClientError &&
            err.status === 403 &&
            (err.code === 'ACCOUNT_DELETED' || err.code === 'ACCOUNT_SUSPENDED')
          ) {
            if (supabase) {
              await supabase.auth.signOut();
            }
            syncedUserIdRef.current = null;
            setSession(null);
            setBackendProfile(null);
            setBackendWallet(null);
            setSyncStatus('idle');
            setSyncError('');
            setErrorMessage(err.message);
            return;
          }

          const missingProfile =
            err instanceof ApiClientError &&
            err.status === 403 &&
            err.code === 'PROFILE_NOT_FOUND';

          if (!missingProfile) {
            throw err;
          }

          const payload = explicitPayload ?? buildBootstrapPayloadFromSession(activeSession);
          if (!payload) {
            setSyncStatus('error');
            setSyncError(
              'Your login works, but your Senddly profile is incomplete. Sign into the mobile app to finish setup.'
            );
            return;
          }

          const created = await bootstrapBackendProfile(token, payload);
          setBackendProfile(created);
          setBackendWallet(null);
          syncedUserIdRef.current = userId;
          setSyncStatus('synced');
        }
      } catch (err) {
        setSyncStatus('error');
        setSyncError(friendlySyncError(err));
      } finally {
        syncInFlightRef.current = null;
      }
    },
    []
  );

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        if (data.session && readRecoveryPendingFlag()) {
          recoveryModeRef.current = true;
          setRecoveryVerified(true);
          setEmail((prev) => prev || data.session?.user.email || '');
          setSession(null);
          setView('reset-password');
          setCheckingSession(false);
          return;
        }
        if (!data.session && readRecoveryPendingFlag()) {
          writeRecoveryPendingFlag(false);
        }
        setSession(data.session);
        setCheckingSession(false);
        if (
          data.session &&
          !explicitAuthRef.current &&
          !recoveryModeRef.current &&
          syncedUserIdRef.current !== data.session.user.id
        ) {
          void syncBackendSession(data.session, undefined, false);
        }
      })
      .catch(() => {
        if (!mounted) return;
        setCheckingSession(false);
      });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, nextSession) => {
        if (event === 'SIGNED_OUT' || !nextSession) {
          recoveryModeRef.current = false;
          writeRecoveryPendingFlag(false);
          setSession(null);
          syncedUserIdRef.current = null;
          syncInFlightRef.current = null;
          setBackendProfile(null);
          setBackendWallet(null);
          setSyncStatus('idle');
          setSyncError('');
          return;
        }

        if (
          event === 'PASSWORD_RECOVERY' ||
          recoveryModeRef.current ||
          readRecoveryPendingFlag()
        ) {
          recoveryModeRef.current = true;
          writeRecoveryPendingFlag(true);
          setRecoveryVerified(true);
          setEmail((prev) => prev || nextSession.user.email || '');
          setSession(null);
          setView('reset-password');
          return;
        }

        setSession(nextSession);
        if (
          !explicitAuthRef.current &&
          syncedUserIdRef.current !== nextSession.user.id
        ) {
          void syncBackendSession(nextSession, undefined, false);
        }
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [syncBackendSession]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (recoveryCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setRecoveryCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [recoveryCooldown]);

  const switchMode = (nextView: 'login' | 'signup' | 'forgot') => {
    setErrorMessage('');
    setInfoMessage('');
    setView(nextView);
    const params = new URLSearchParams(searchParams);
    params.set('mode', nextView);
    setSearchParams(params, { replace: true });
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) {
      setErrorMessage(
        'Connect VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env to enable live sign in.'
      );
      return;
    }

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMessage('Enter both your email address and password.');
      return;
    }

    setLoading(true);
    explicitAuthRef.current = true;
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) {
        setErrorMessage(error.message);
        return;
      }
      if (data.session) {
        setSession(data.session);
        await syncBackendSession(data.session, undefined, false);
      }
    } finally {
      explicitAuthRef.current = false;
      setLoading(false);
    }
  };

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) {
      setErrorMessage(
        'Connect VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env to enable live registration.'
      );
      return;
    }

    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    const cleanEmail = email.trim();

    if (cleanFirstName.length < 2 || cleanLastName.length < 2) {
      setErrorMessage('First name and last name must each be at least 2 characters.');
      return;
    }
    if (cleanFirstName.length > 80 || cleanLastName.length > 80) {
      setErrorMessage('Names must be 80 characters or fewer.');
      return;
    }
    if (!/^[1-9]\d{9}$/.test(phoneDigits)) {
      setErrorMessage('Enter 10 digits after +234, starting with a non-zero digit.');
      return;
    }
    if (!cleanEmail) {
      setErrorMessage('Enter a valid email address.');
      return;
    }
    if (role === 'fleet' && !companyName.trim()) {
      setErrorMessage('Enter your fleet or business name.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Use a password with at least 8 characters.');
      return;
    }
    if (!acceptedTerms) {
      setErrorMessage('Confirm that you accept the Terms of Service and Privacy Policy.');
      return;
    }

    const fullPhone = `+234${phoneDigits}`;
    const fullName = `${cleanFirstName} ${cleanLastName}`;
    const backendRole = roleToBackendEnum(role);

    setLoading(true);
    explicitAuthRef.current = true;
    try {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            first_name: cleanFirstName,
            last_name: cleanLastName,
            full_name: fullName,
            phone: fullPhone,
            account_type: backendRole,
            hub_city: city,
            company_name: role === 'fleet' ? companyName.trim() : null,
          },
        },
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.session) {
        setSession(data.session);
        await syncBackendSession(
          data.session,
          {
            phoneNumber: fullPhone,
            firstName: cleanFirstName,
            lastName: cleanLastName,
            fullName,
            email: cleanEmail,
            role: backendRole,
          },
          true
        );
        return;
      }

      setOtpToken('');
      setResendCooldown(60);
      setInfoMessage(
        `We sent a 6-digit verification code to ${cleanEmail}. Enter it below to confirm your account.`
      );
      setView('verify');
    } finally {
      explicitAuthRef.current = false;
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) return;

    const cleanToken = otpToken.replace(/\D/g, '').trim();
    if (cleanToken.length !== 6) {
      setErrorMessage('Enter the 6-digit verification code from your email.');
      return;
    }

    setLoading(true);
    explicitAuthRef.current = true;
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: cleanToken,
        type: 'signup',
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.session) {
        const cleanFirstName = firstName.trim();
        const cleanLastName = lastName.trim();
        const hasLocalFields =
          cleanFirstName.length >= 2 &&
          cleanLastName.length >= 2 &&
          /^[1-9]\d{9}$/.test(phoneDigits);

        const explicitPayload: BootstrapPayload | undefined = hasLocalFields
          ? {
              phoneNumber: `+234${phoneDigits}`,
              firstName: cleanFirstName,
              lastName: cleanLastName,
              fullName: `${cleanFirstName} ${cleanLastName}`,
              email: email.trim(),
              role: roleToBackendEnum(role),
            }
          : undefined;

        setSession(data.session);
        await syncBackendSession(data.session, explicitPayload, true);
      } else {
        setInfoMessage('Email confirmed. You can now sign in with your password.');
        switchMode('login');
      }
    } finally {
      explicitAuthRef.current = false;
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!supabase || resendCooldown > 0 || !email.trim()) return;
    setErrorMessage('');
    setLoading(true);
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }
    setResendCooldown(60);
    setInfoMessage('A fresh 6-digit verification code has been sent.');
  };

  const handleForgot = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) {
      setErrorMessage(
        'Connect VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env to enable password reset.'
      );
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Enter the valid email address linked to your account.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
      if (error) {
        const status = (error as { status?: number }).status;
        const msg = error.message.toLowerCase();
        if (status === 429 || msg.includes('rate limit') || msg.includes('seconds')) {
          setErrorMessage(error.message);
          return;
        }
        if (msg.includes('network') || msg.includes('fetch')) {
          throw error;
        }
      }

      setEmail(cleanEmail);
      setRecoveryOtp('');
      setRecoveryVerified(false);
      setRecoveryCooldown(RECOVERY_RESEND_COOLDOWN_SECONDS);
      setInfoMessage(
        `If an account exists for ${cleanEmail}, check your inbox for a ${RECOVERY_OTP_LENGTH}-digit reset code.`
      );
      setView('forgot-otp');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not send a password reset code right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyRecoveryOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) return;

    const cleanEmail = email.trim().toLowerCase();
    const cleanToken = recoveryOtp.replace(/\D/g, '').trim();
    if (cleanToken.length !== RECOVERY_OTP_LENGTH) {
      setErrorMessage(
        `Enter the ${RECOVERY_OTP_LENGTH}-digit reset code from your email.`
      );
      return;
    }

    setLoading(true);
    explicitAuthRef.current = true;
    recoveryModeRef.current = true;
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type: 'recovery',
      });

      if (error) {
        recoveryModeRef.current = false;
        writeRecoveryPendingFlag(false);
        setErrorMessage(error.message);
        return;
      }

      if (!data.session) {
        recoveryModeRef.current = false;
        writeRecoveryPendingFlag(false);
        setErrorMessage('Could not start recovery session. Please request a new code.');
        return;
      }

      writeRecoveryPendingFlag(true);
      setRecoveryVerified(true);
      setRecoveryOtp('');
      setNewPassword('');
      setConfirmNewPassword('');
      setShowNewPassword(false);
      setShowConfirmNewPassword(false);
      setSession(null);
      setInfoMessage('Code verified. Choose a new password for your account.');
      setView('reset-password');
    } finally {
      explicitAuthRef.current = false;
      setLoading(false);
    }
  };

  const handleResendRecoveryOtp = async () => {
    if (!supabase || recoveryCooldown > 0 || loading) return;
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;

    setErrorMessage('');
    setInfoMessage('');
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
      if (error) {
        const status = (error as { status?: number }).status;
        const msg = error.message.toLowerCase();
        if (status === 429 || msg.includes('rate limit') || msg.includes('seconds')) {
          setErrorMessage(error.message);
          return;
        }
        if (msg.includes('network') || msg.includes('fetch')) {
          throw error;
        }
      }

      setRecoveryOtp('');
      setRecoveryCooldown(RECOVERY_RESEND_COOLDOWN_SECONDS);
      setInfoMessage(
        `If an account exists for ${cleanEmail}, a fresh ${RECOVERY_OTP_LENGTH}-digit code is on its way.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not resend reset code right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInfoMessage('');

    if (!supabase) return;
    if (!recoveryVerified && !readRecoveryPendingFlag()) {
      setView('forgot');
      return;
    }
    if (newPassword.length < RECOVERY_MIN_PASSWORD_LENGTH) {
      setErrorMessage(
        `Use at least ${RECOVERY_MIN_PASSWORD_LENGTH} characters for your new password.`
      );
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Make sure both new password fields match.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      await supabase.auth.signOut({ scope: 'others' }).catch(() => {});

      recoveryModeRef.current = false;
      writeRecoveryPendingFlag(false);
      setRecoveryVerified(false);
      setRecoveryOtp('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPassword('');

      const { data: sessionData } = await supabase.auth.getSession();
      const params = new URLSearchParams(searchParams);
      params.set('mode', 'login');
      setSearchParams(params, { replace: true });

      if (sessionData.session) {
        setSession(sessionData.session);
        setInfoMessage(
          'Your password has been updated and other sessions were signed out.'
        );
        await syncBackendSession(sessionData.session, undefined, false);
      } else {
        setSession(null);
        setInfoMessage('Password updated. Sign in with your new password.');
        setView('login');
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not update your password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRecovery = async () => {
    setErrorMessage('');
    setInfoMessage('');
    setRecoveryOtp('');
    setNewPassword('');
    setConfirmNewPassword('');
    setRecoveryVerified(false);
    const hadRecoverySession = recoveryModeRef.current || readRecoveryPendingFlag();
    recoveryModeRef.current = false;
    writeRecoveryPendingFlag(false);
    if (hadRecoverySession && supabase) {
      await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
    }
    setSession(null);
    switchMode('login');
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    syncedUserIdRef.current = null;
    syncInFlightRef.current = null;
    setSession(null);
    setBackendProfile(null);
    setBackendWallet(null);
    setSyncStatus('idle');
    setSyncError('');
    setPassword('');
    setOtpToken('');
    setInfoMessage('');
    setErrorMessage('');
  };

  const activeMeta = AUTH_ROLE_META[role];
  const resolvedBackendRole = normalizeBackendRole(
    backendProfile?.role ??
      session?.user.user_metadata?.account_type ??
      session?.user.user_metadata?.role ??
      'SENDER'
  );
  const sessionRole = backendRoleToActionMode(resolvedBackendRole);
  const sessionCity = parseCity(
    String(session?.user.user_metadata?.hub_city || 'LOS')
  );
  const displayName = String(
    backendProfile?.first_name ||
      backendProfile?.firstName ||
      backendProfile?.full_name ||
      backendProfile?.fullName ||
      session?.user.user_metadata?.first_name ||
      session?.user.user_metadata?.full_name ||
      'Senddly member'
  );

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-12">
      <aside className="flex flex-col justify-between bg-[#0B0F19] px-6 py-7 text-white sm:px-10 lg:col-span-5 lg:px-12 lg:py-10">
        <div className="flex items-center justify-between">
          <Link to="/">
            <BrandMark tone="light" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#94A3B8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>

        <div className="my-10 lg:my-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
            Senddly Account / {activeMeta.label}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
            {activeMeta.headline}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#94A3B8]">
            {activeMeta.subcopy}
          </p>

          <ul className="mt-8 hidden space-y-3 border-t border-[#1F2937] pt-6 lg:block">
            {activeMeta.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[#E2E8F0]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={2.2} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center justify-between border-t border-[#1F2937] pt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#64748B] lg:flex">
          <span>LOS / ABV / PHC</span>
          <span>Verified riders / Safe handover</span>
        </div>
      </aside>

      <main className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          {!isSupabaseConfigured && (
            <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-4 text-xs leading-relaxed text-[#92400E]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Supabase env variables required</p>
                <p className="mt-1">
                  Copy <code className="font-mono font-semibold">.env.example</code> to{' '}
                  <code className="font-mono font-semibold">.env</code> and set{' '}
                  <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                  <code className="font-mono">VITE_SUPABASE_PUBLISHABLE_KEY</code> to
                  activate live sign in and email OTP verification.
                </p>
              </div>
            </div>
          )}

          {checkingSession ? (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-8 text-center text-sm text-[#4B5563]">
              Checking session...
            </div>
          ) : session ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                {syncStatus === 'synced' && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#047857]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                    Profile synced
                  </span>
                )}
                {syncStatus === 'syncing' && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#4B5563]">
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    Syncing...
                  </span>
                )}
                {syncStatus === 'error' && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#92400E]">
                    <AlertCircle className="h-3 w-3" />
                    Sync needed
                  </span>
                )}
              </div>

              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857]">
                Signed in
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                Welcome, {displayName}
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">{session.user.email}</p>

              {infoMessage && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] p-3 text-xs font-medium text-[#047857]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{infoMessage}</span>
                </div>
              )}

              {syncStatus === 'error' && syncError && (
                <div className="mt-4 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#92400E]">
                  <p>{syncError}</p>
                  <button
                    type="button"
                    onClick={() => void syncBackendSession(session, undefined, false)}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#78350F] underline"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry profile sync
                  </button>
                </div>
              )}

              <dl className="mt-6 grid grid-cols-2 gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                    Account role
                  </dt>
                  <dd className="mt-1 font-bold text-[#0B0F19]">
                    {formatBackendRoleLabel(resolvedBackendRole)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                    Primary hub
                  </dt>
                  <dd className="mt-1 font-bold text-[#0B0F19]">{cityName(sessionCity)}</dd>
                </div>
                {backendProfile?.rider_kyc_status && (
                  <div className="col-span-2 border-t border-[#E5E7EB] pt-3">
                    <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                      Courier verification
                    </dt>
                    <dd className="mt-1 font-bold text-[#0B0F19]">
                      {backendProfile.rider_kyc_status.replace(/_/g, ' ')}
                    </dd>
                  </div>
                )}
                {backendWallet && (
                  <div className="col-span-2 border-t border-[#E5E7EB] pt-3">
                    <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                      Mobile app status
                    </dt>
                    <dd className="mt-1 font-bold text-[#047857]">
                      Wallet ready ({backendWallet.currency || 'NGN'}) - sign in on Android or iOS with these same details
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Next steps
                </p>
                <ol className="mt-3 space-y-2.5 text-sm text-[#374151]">
                  {AUTH_ROLE_META[sessionRole].nextSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#0B0F19] font-mono text-[10px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  to={
                    sessionRole === 'fleet'
                      ? '/fleet'
                      : sessionRole === 'deliver'
                        ? '/riders'
                        : '/cities'
                  }
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-4 text-sm font-semibold text-white"
                >
                  Open overview
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] px-4 text-sm font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <div>
              {(view === 'login' || view === 'signup') && (
                <div
                  className="mb-7 grid grid-cols-2 rounded-lg border border-[#D1D5DB] bg-[#F8F9FA] p-1"
                  role="tablist"
                  aria-label="Authentication mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'login'}
                    onClick={() => switchMode('login')}
                    className={`min-h-[40px] rounded-md text-sm font-semibold transition-colors ${
                      view === 'login'
                        ? 'bg-[#0B0F19] text-white'
                        : 'text-[#4B5563] hover:text-[#0B0F19]'
                    }`}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'signup'}
                    onClick={() => switchMode('signup')}
                    className={`min-h-[40px] rounded-md text-sm font-semibold transition-colors ${
                      view === 'signup'
                        ? 'bg-[#0B0F19] text-white'
                        : 'text-[#4B5563] hover:text-[#0B0F19]'
                    }`}
                  >
                    Create account
                  </button>
                </div>
              )}

              {errorMessage && (
                <div className="mb-5 flex items-start gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs font-medium text-[#991B1B]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {infoMessage && (
                <div className="mb-5 flex items-start gap-2 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] p-3.5 text-xs font-medium text-[#047857]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{infoMessage}</span>
                </div>
              )}

              {view === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4" noValidate>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Sign in to Senddly
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Use your verified email and password.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="login-email"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="login-password"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="text-xs font-semibold text-[#059669] hover:text-[#047857]"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative mt-1.5">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 pr-11 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-0 top-0 flex h-[44px] w-11 items-center justify-center text-[#64748B] hover:text-[#0B0F19]"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? 'Signing in...' : 'Sign in'}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}

              {view === 'signup' && (
                <form onSubmit={handleSignup} className="space-y-4" noValidate>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Create your account
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Choose how you will use Senddly.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'send', label: 'Send', icon: Package },
                      { id: 'deliver', label: 'Deliver', icon: Bike },
                      { id: 'fleet', label: 'Fleet', icon: Building2 },
                    ] as const).map((item) => {
                      const Icon = item.icon;
                      const active = role === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRole(item.id)}
                          className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#0B0F19] bg-[#0B0F19] text-white'
                              : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#374151] hover:border-[#94A3B8]'
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.85} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="signup-first-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        First name
                      </label>
                      <input
                        id="signup-first-name"
                        type="text"
                        autoComplete="given-name"
                        minLength={2}
                        maxLength={80}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Adeyemi"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="signup-last-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Last name
                      </label>
                      <input
                        id="signup-last-name"
                        type="text"
                        autoComplete="family-name"
                        minLength={2}
                        maxLength={80}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Okafor"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                    </div>
                    </div>
                    <p className="mt-1.5 text-[10px] text-[#64748B]">
                      Use your legal name matching your government ID.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="signup-city"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Hub city
                      </label>
                      <select
                        id="signup-city"
                        value={city}
                        onChange={(e) => setCity(parseCity(e.target.value))}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      >
                        <option value="LOS">Lagos (LOS)</option>
                        <option value="ABV">Abuja (ABV)</option>
                        <option value="PHC">Port Harcourt (PHC)</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="signup-phone"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Phone number
                      </label>
                      <div className="mt-1.5 flex min-h-[44px] items-stretch overflow-hidden rounded-lg border border-[#D1D5DB] bg-white focus-within:border-[#0B0F19]">
                        <span className="flex select-none items-center border-r border-[#E5E7EB] bg-[#F8F9FA] px-3 font-mono text-xs font-semibold text-[#0B0F19]">
                          +234
                        </span>
                        <input
                          id="signup-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          maxLength={10}
                          value={phoneDigits}
                          onChange={(e) =>
                            setPhoneDigits(sanitizeNigerianPhoneDigits(e.target.value))
                          }
                          placeholder="8012345678"
                          className="w-full min-w-0 bg-white px-3 font-mono text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:outline-none"
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-[#64748B]">
                        10 digits, no leading 0
                      </p>
                    </div>
                  </div>

                  {role === 'fleet' && (
                    <div>
                      <label
                        htmlFor="signup-company"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Fleet / Company name
                      </label>
                      <input
                        id="signup-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Registered business name"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      Email address
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      Password
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 pr-11 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-0 top-0 flex h-[44px] w-11 items-center justify-center text-[#64748B] hover:text-[#0B0F19]"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#4B5563]">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#D1D5DB] accent-[#0B0F19]"
                    />
                    <span>
                      I agree to Senddly&apos;s{' '}
                      <Link to="/terms" className="font-semibold text-[#0B0F19] underline">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="font-semibold text-[#0B0F19] underline">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? 'Creating account...' : `Create ${activeMeta.label.toLowerCase()} account`}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}

              {view === 'verify' && (
                <form onSubmit={handleVerifyOtp} className="space-y-4" noValidate>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Verify your email
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Enter the 6-digit code sent to <span className="font-semibold">{email}</span>.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="otp-code"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      6-digit code
                    </label>
                    <input
                      id="otp-code"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otpToken}
                      onChange={(e) => setOtpToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="000000"
                      className="mt-1.5 min-h-[52px] w-full rounded-lg border border-[#0B0F19] bg-[#F8F9FA] px-4 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#0B0F19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {loading ? 'Verifying...' : 'Confirm email code'}
                  </button>

                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-semibold text-[#4B5563] hover:text-[#0B0F19]"
                    >
                      &lt;- Edit email
                    </button>
                    <button
                      type="button"
                      disabled={resendCooldown > 0 || loading}
                      onClick={handleResendOtp}
                      className="font-semibold text-[#059669] disabled:text-[#94A3B8]"
                    >
                      {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend code'}
                    </button>
                  </div>
                </form>
              )}

              {view === 'forgot' && (
                <form onSubmit={handleForgot} className="space-y-4" noValidate>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Reset your password
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Enter your account email and we will send a {RECOVERY_OTP_LENGTH}-digit verification code.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      Email address
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Send 6-digit code'}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="text-xs font-semibold text-[#4B5563] hover:text-[#0B0F19]"
                  >
                    &lt;- Back to sign in
                  </button>
                </form>
              )}

              {view === 'forgot-otp' && (
                <form onSubmit={handleVerifyRecoveryOtp} className="space-y-4" noValidate>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Enter reset code
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Type the {RECOVERY_OTP_LENGTH}-digit code sent to <span className="font-semibold">{email}</span>.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="recovery-otp-code"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      6-digit reset code
                    </label>
                    <input
                      id="recovery-otp-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={RECOVERY_OTP_LENGTH}
                      value={recoveryOtp}
                      onChange={(e) =>
                        setRecoveryOtp(e.target.value.replace(/\D/g, '').slice(0, RECOVERY_OTP_LENGTH))
                      }
                      placeholder="000000"
                      className="mt-1.5 min-h-[52px] w-full rounded-lg border border-[#0B0F19] bg-[#F8F9FA] px-4 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#0B0F19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? 'Verifying...' : 'Verify reset code'}
                  </button>

                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage('');
                        setInfoMessage('');
                        setRecoveryOtp('');
                        setView('forgot');
                      }}
                      className="font-semibold text-[#4B5563] hover:text-[#0B0F19]"
                    >
                      &lt;- Change email
                    </button>
                    <button
                      type="button"
                      disabled={recoveryCooldown > 0 || loading}
                      onClick={() => void handleResendRecoveryOtp()}
                      className="font-semibold text-[#059669] disabled:text-[#94A3B8]"
                    >
                      {recoveryCooldown > 0 ? `Resend in ${recoveryCooldown}s` : 'Resend code'}
                    </button>
                  </div>
                </form>
              )}

              {view === 'reset-password' && (
                <form onSubmit={handleUpdatePassword} className="space-y-4" noValidate>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                      Set new password
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Create a new password with at least {RECOVERY_MIN_PASSWORD_LENGTH} characters.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="reset-new-password"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      New password
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="reset-new-password"
                        type={showNewPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 pr-11 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        className="absolute right-0 top-0 flex h-[44px] w-11 items-center justify-center text-[#64748B] hover:text-[#0B0F19]"
                        aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reset-confirm-password"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                    >
                      Confirm new password
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="reset-confirm-password"
                        type={showConfirmNewPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 pr-11 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmNewPassword((prev) => !prev)}
                        className="absolute right-0 top-0 flex h-[44px] w-11 items-center justify-center text-[#64748B] hover:text-[#0B0F19]"
                        aria-label={showConfirmNewPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {confirmNewPassword.length > 0 && confirmNewPassword !== newPassword && (
                      <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        Passwords do not match
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? 'Updating...' : 'Update password'}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCancelRecovery()}
                    className="text-xs font-semibold text-[#4B5563] hover:text-[#0B0F19]"
                  >
                    Cancel and return to sign in
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
