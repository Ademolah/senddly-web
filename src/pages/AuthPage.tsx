import { useEffect, useState, type FormEvent } from 'react';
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
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import {
  AUTH_ROLE_META,
  type ActionMode,
  type CityCode,
} from '../data/siteContent';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type AuthView = 'login' | 'signup' | 'verify' | 'forgot';

function parseRole(raw: string | null): ActionMode {
  if (raw === 'rider' || raw === 'deliver') return 'deliver';
  if (raw === 'fleet') return 'fleet';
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

function roleLabel(role: ActionMode): string {
  return AUTH_ROLE_META[role].label;
}

function cityName(code: CityCode): string {
  if (code === 'ABV') return 'Abuja';
  if (code === 'PHC') return 'Port Harcourt';
  return 'Lagos';
}

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [view, setView] = useState<AuthView>(() => parseView(searchParams.get('mode')));
  const [role, setRole] = useState<ActionMode>(() => parseRole(searchParams.get('role')));
  const [city, setCity] = useState<CityCode>(() => parseCity(searchParams.get('city')));

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [otpToken, setOtpToken] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);

  useEffect(() => {
    setView(parseView(searchParams.get('mode')));
    if (searchParams.get('role')) setRole(parseRole(searchParams.get('role')));
    if (searchParams.get('city')) setCity(parseCity(searchParams.get('city')));
  }, [searchParams]);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setSession(data.session);
        setCheckingSession(false);
      })
      .catch(() => {
        if (!mounted) return;
        setCheckingSession(false);
      });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession);
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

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
    const { error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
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

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !cleanEmail || !cleanPhone) {
      setErrorMessage('Complete your full name, phone number, and email address.');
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

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          full_name: cleanName,
          phone: cleanPhone,
          account_type: role === 'deliver' ? 'RIDER' : role === 'fleet' ? 'FLEET' : 'SENDER',
          hub_city: city,
          company_name: role === 'fleet' ? companyName.trim() : null,
        },
      },
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    if (data.session) {
      setSession(data.session);
      return;
    }

    setOtpToken('');
    setResendCooldown(60);
    setInfoMessage(
      `We sent a 6-digit verification code to ${cleanEmail}. Enter it below to confirm your account.`
    );
    setView('verify');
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
    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: cleanToken,
      type: 'signup',
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    if (data.session) {
      setSession(data.session);
    } else {
      setInfoMessage('Email confirmed. You can now sign in with your password.');
      switchMode('login');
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

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage('Enter your account email address.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: `${window.location.origin}/auth?mode=login`,
    });
    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setInfoMessage(
      `If an account exists for ${cleanEmail}, a password reset message is on its way.`
    );
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setPassword('');
    setOtpToken('');
  };

  const activeMeta = AUTH_ROLE_META[role];
  const sessionAccountType = String(
    session?.user.user_metadata?.account_type || 'SENDER'
  ).toUpperCase();
  const sessionRole: ActionMode =
    sessionAccountType === 'RIDER'
      ? 'deliver'
      : sessionAccountType === 'FLEET'
        ? 'fleet'
        : 'send';
  const sessionCity = parseCity(
    String(session?.user.user_metadata?.hub_city || 'LOS')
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
          <span>Tier 2 NIN / 4-digit PIN</span>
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
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857]">
                Signed in
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                Welcome, {String(session.user.user_metadata?.full_name || 'Senddly member')}
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">{session.user.email}</p>

              <dl className="mt-6 grid grid-cols-2 gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                    Account role
                  </dt>
                  <dd className="mt-1 font-bold text-[#0B0F19]">{roleLabel(sessionRole)}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[#64748B]">
                    Primary hub
                  </dt>
                  <dd className="mt-1 font-bold text-[#0B0F19]">{cityName(sessionCity)}</dd>
                </div>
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

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="signup-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Full name
                      </label>
                      <input
                        id="signup-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Adeyemi Okafor"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                    </div>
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

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="signup-phone"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]"
                      >
                        Phone number
                      </label>
                      <input
                        id="signup-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
                      />
                    </div>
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
                      Enter your account email and we will send reset instructions.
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
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Send reset email'}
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
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
