import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Cookie,
  Copy,
  Download,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  Mail,
  Monitor,
  Phone,
  RefreshCw,
  Send,
  Settings,
  Shield,
  Smartphone,
  Terminal,
  Trash2,
  UserCheck,
  Volume2,
  VolumeX,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import {
  DEFAULT_USER_AGENTS,
  UserAgentProfile,
  extractCookieField,
  generateRandomBdNumber,
  generateRandomName,
  generateStrongPassword,
} from '../data/appDefaults';
import { copyTextToClipboard } from '../utils/clipboard';
import { SfxKind, playSfx } from '../utils/sound';
import {
  generateRandomBase32Secret,
  generateTOTP,
  sanitizeBase32Secret,
} from '../utils/totp';
import { SavedAccount } from './AccountVaultSection';
import { AutoFbLogo } from './AutoFbLogo';
import { ActiveModalType, AutoFbModals, ProxyConfig } from './AutoFbModals';

interface AutoFbWorkspaceProps {
  accounts: SavedAccount[];
  onSaveAccount: (acc: SavedAccount) => void;
  selectedLoadedAccount: SavedAccount | null;
  autoCreateTriggerNonce: number;
  onNotify: (msg: string, kind?: SfxKind) => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

interface WebViewSession {
  mode: 'login' | 'signup' | 'logged_in';
  firstName: string;
  lastName: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  gender: 'male' | 'female';
  contact: string;
  password: string;
  uid: string;
  cookies: string;
  twoFactorSecret: string;
}

const STORAGE_KEYS = {
  customAgents: 'autofb_custom_agents_v1',
  selectedAgentId: 'autofb_selected_agent_v1',
  savedNumber: 'autofb_saved_number_v1',
  savedPassword: 'autofb_saved_password_v1',
  totpSecret: 'autofb_totp_secret_v1',
  proxy: 'autofb_proxy_v1',
  genderMode: 'autofb_gender_mode_v1',
  namePrefix: 'autofb_name_prefix_v1',
};

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildTempEmail(): string {
  const words = ['oliverwilson', 'tanvirrahman', 'sadiaislam', 'karimahmed', 'nusratjahan'];
  const domains = ['ruutukf.com', '1secmail.org', 'tempmail.plus', 'maildrop.cc'];
  const num = Math.floor(100 + Math.random() * 899);
  return `${randomChoice(words)}${num}@${randomChoice(domains)}`;
}

function buildFakeCookies(uid: string): string {
  const randHex = (len: number) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let s = '';
    for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  };
  return `c_user=${uid}; xs=42%3A${randHex(12)}%3A2%3A${Math.floor(Date.now() / 1000)}%3A-1%3A6289; datr=${randHex(24)}; sb=${randHex(22)}; fr=0${randHex(18)}`;
}

export function AutoFbWorkspace({
  onSaveAccount,
  selectedLoadedAccount,
  autoCreateTriggerNonce,
  onNotify,
  sfxEnabled,
  onToggleSfx,
}: AutoFbWorkspaceProps) {
  const [customAgents, setCustomAgents] = useState<UserAgentProfile[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customAgents);
      return raw ? (JSON.parse(raw) as UserAgentProfile[]) : [];
    } catch {
      return [];
    }
  });

  const allAgents = useMemo(
    () => [...DEFAULT_USER_AGENTS, ...customAgents],
    [customAgents]
  );

  const [selectedAgentId, setSelectedAgentId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.selectedAgentId) || DEFAULT_USER_AGENTS[0].id;
  });

  const activeAgent =
    allAgents.find((a) => a.id === selectedAgentId) || DEFAULT_USER_AGENTS[0];

  const [isDesktopMode, setIsDesktopMode] = useState(false);
  const [savedNumber, setSavedNumber] = useState(
    () => localStorage.getItem(STORAGE_KEYS.savedNumber) || ''
  );
  const [savedPassword, setSavedPassword] = useState(
    () => localStorage.getItem(STORAGE_KEYS.savedPassword) || 'FbTool@2026#Safe'
  );
  const [totpSecret, setTotpSecret] = useState(
    () =>
      localStorage.getItem(STORAGE_KEYS.totpSecret) ||
      'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP'
  );
  const [genderMode, setGenderMode] = useState<'mixed' | 'male' | 'female'>(
    () =>
      (localStorage.getItem(STORAGE_KEYS.genderMode) as
        | 'mixed'
        | 'male'
        | 'female') || 'mixed'
  );
  const [namePrefix, setNamePrefix] = useState(
    () => localStorage.getItem(STORAGE_KEYS.namePrefix) || ''
  );
  const [proxyConfig, setProxyConfig] = useState<ProxyConfig>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.proxy);
      return raw
        ? (JSON.parse(raw) as ProxyConfig)
        : {
            enabled: false,
            protocol: 'HTTP',
            host: '',
            port: '',
            username: '',
            rawInput: '',
          };
    } catch {
      return {
        enabled: false,
        protocol: 'HTTP',
        host: '',
        port: '',
        username: '',
        rawInput: '',
      };
    }
  });

  const [tempMailAddress, setTempMailAddress] = useState(() => buildTempEmail());
  const [contactSource, setContactSource] = useState<'number' | 'tempmail'>('number');
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);

  // Floating overlay card state matching screenshots (open by default on desktop/initial view)
  const [menuOpen, setMenuOpen] = useState(true);
  const [menuPanel, setMenuPanel] = useState<'main' | 'settings'>('main');

  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [autoStepText, setAutoStepText] = useState<string>('');
  const [isReloading, setIsReloading] = useState(false);
  const [liveOtp, setLiveOtp] = useState('--- ---');
  const [liveOtpRemaining, setLiveOtpRemaining] = useState(30);
  const [copiedLiveOtp, setCopiedLiveOtp] = useState(false);

  const [loginEmailInput, setLoginEmailInput] = useState('');
  const [loginPassInput, setLoginPassInput] = useState('');

  const [session, setSession] = useState<WebViewSession>(() => {
    const initialUid = '100089420173452';
    return {
      mode: 'login',
      firstName: 'Tanvir',
      lastName: 'Rahman',
      birthDay: '14',
      birthMonth: 'Aug',
      birthYear: '2001',
      gender: 'male',
      contact: '+8801742819304',
      password: 'FbTool@2026#Safe',
      uid: initialUid,
      cookies: buildFakeCookies(initialUid),
      twoFactorSecret: 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP',
    };
  });

  const timersRef = useRef<number[]>([]);
  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customAgents, JSON.stringify(customAgents));
  }, [customAgents]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selectedAgentId, selectedAgentId);
  }, [selectedAgentId]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.savedNumber, savedNumber);
  }, [savedNumber]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.savedPassword, savedPassword);
  }, [savedPassword]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.totpSecret, totpSecret);
  }, [totpSecret]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.proxy, JSON.stringify(proxyConfig));
  }, [proxyConfig]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.genderMode, genderMode);
  }, [genderMode]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.namePrefix, namePrefix);
  }, [namePrefix]);

  useEffect(() => {
    if (!selectedLoadedAccount) return;
    const parts = selectedLoadedAccount.fullName.split(' ');
    setSession({
      mode: 'logged_in',
      firstName: parts[0] || 'User',
      lastName: parts.slice(1).join(' ') || 'FB',
      birthDay: '12',
      birthMonth: 'May',
      birthYear: '2000',
      gender: 'male',
      contact: selectedLoadedAccount.contact,
      password: selectedLoadedAccount.password,
      uid: selectedLoadedAccount.uid,
      cookies: selectedLoadedAccount.cookies,
      twoFactorSecret: selectedLoadedAccount.twoFactorSecret,
    });
    if (selectedLoadedAccount.twoFactorSecret) {
      setTotpSecret(selectedLoadedAccount.twoFactorSecret);
    }
    setMenuOpen(false);
    onNotify(`অ্যাকাউন্ট ${selectedLoadedAccount.uid} WebView-তে লোড হয়েছে`, 'success');
  }, [selectedLoadedAccount, onNotify]);

  useEffect(() => {
    let cancelled = false;
    const updateOtp = async () => {
      const cleaned = sanitizeBase32Secret(totpSecret);
      if (cleaned.length < 16) {
        if (!cancelled) setLiveOtp('--- ---');
        return;
      }
      try {
        const res = await generateTOTP(cleaned);
        if (!cancelled) {
          setLiveOtp(res.formatted);
          setLiveOtpRemaining(res.remainingSeconds);
        }
      } catch {
        if (!cancelled) setLiveOtp('--- ---');
      }
    };
    updateOtp();
    const id = window.setInterval(updateOtp, 1000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [totpSecret]);

  const executeAutoCreateFlow = useCallback(
    (overrideContact?: string) => {
      if (isAutoRunning) return;
      clearAllTimers();
      playSfx('start', sfxEnabled);
      setMenuOpen(false);
      setIsAutoRunning(true);
      setAutoStepText('১/৪ · র‍্যান্ডম নাম ও জন্মতারিখ পূরণ হচ্ছে...');

      const generated = generateRandomName(genderMode, namePrefix);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const day = String(Math.floor(1 + Math.random() * 28));
      const month = randomChoice(months);
      const year = String(Math.floor(1996 + Math.random() * 9));
      const contactValue =
        overrideContact ||
        (contactSource === 'tempmail'
          ? tempMailAddress
          : savedNumber.trim() || generateRandomBdNumber());
      const pwValue = savedPassword.trim() || generateStrongPassword(12);
      const newUid = `1000${Math.floor(10000000000 + Math.random() * 89999999999)}`;
      const newCookies = buildFakeCookies(newUid);
      const newSecret = generateRandomBase32Secret(32);

      setSession((prev) => ({
        ...prev,
        mode: 'signup',
        firstName: generated.firstName,
        lastName: generated.lastName,
        gender: generated.gender,
      }));

      const t1 = window.setTimeout(() => {
        setAutoStepText('২/৪ · জন্মতারিখ ও জেন্ডার সেট হচ্ছে...');
        setSession((prev) => ({
          ...prev,
          birthDay: day,
          birthMonth: month,
          birthYear: year,
        }));
      }, 450);

      const t2 = window.setTimeout(() => {
        setAutoStepText('৩/৪ · মোবাইল/ইমেইল ও পাসওয়ার্ড ইনজেক্ট হচ্ছে...');
        setSession((prev) => ({
          ...prev,
          contact: contactValue,
          password: pwValue,
        }));
      }, 950);

      const t3 = window.setTimeout(() => {
        setAutoStepText('৪/৪ · Sign Up সম্পন্ন — Cookies ও 2FA সেভ হয়েছে!');
        setSession((prev) => ({
          ...prev,
          mode: 'logged_in',
          uid: newUid,
          cookies: newCookies,
          twoFactorSecret: newSecret,
        }));
        setTotpSecret(newSecret);
        onSaveAccount({
          id: `${Date.now()}-${newUid}`,
          uid: newUid,
          fullName: `${generated.firstName} ${generated.lastName}`,
          contact: contactValue,
          password: pwValue,
          twoFactorSecret: newSecret,
          cookies: newCookies,
          userAgentName: isDesktopMode ? 'Default Desktop' : activeAgent.name,
          createdAt: new Date().toLocaleTimeString('bn-BD', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
        setIsAutoRunning(false);
        playSfx('success', sfxEnabled);
        onNotify(`নতুন অ্যাকাউন্ট তৈরি হয়েছে (UID: ${newUid})`, 'success');
      }, 1600);

      timersRef.current.push(t1, t2, t3);
    },
    [
      isAutoRunning,
      clearAllTimers,
      sfxEnabled,
      genderMode,
      namePrefix,
      contactSource,
      tempMailAddress,
      savedNumber,
      savedPassword,
      isDesktopMode,
      activeAgent.name,
      onSaveAccount,
      onNotify,
    ]
  );

  // Triggered when user clicks "START AUTO CREATE"
  const handleStartAutoClick = useCallback(() => {
    if (!savedNumber.trim() && contactSource === 'number') {
      // Matches Screenshot 11: asks user to Add Number or Gmail first, and auto-starts upon save!
      setMenuOpen(false);
      setActiveModal('add-contact-chooser');
      return;
    }
    executeAutoCreateFlow();
  }, [savedNumber, contactSource, executeAutoCreateFlow]);

  const lastTriggerRef = useRef(0);
  useEffect(() => {
    if (
      autoCreateTriggerNonce > 0 &&
      autoCreateTriggerNonce !== lastTriggerRef.current
    ) {
      lastTriggerRef.current = autoCreateTriggerNonce;
      executeAutoCreateFlow();
    }
  }, [autoCreateTriggerNonce, executeAutoCreateFlow]);

  const handleCopyUid = async () => {
    const uid = extractCookieField(session.cookies, 'c_user');
    if (uid === 'Not Found') {
      onNotify('UID পাওয়া যায়নি (আগে লগইন বা Auto Create করুন)', 'alert');
      return;
    }
    await copyTextToClipboard(uid);
    onNotify(`UID কপি হয়েছে: ${uid}`, 'success');
  };

  const handleCopyCookies = async () => {
    if (!session.cookies) {
      onNotify('কোনো সক্রিয় কুকি নেই', 'alert');
      return;
    }
    await copyTextToClipboard(session.cookies);
    onNotify('Cookies কপি হয়েছে', 'success');
  };

  const handleCopy2faKey = async () => {
    const cleaned = sanitizeBase32Secret(totpSecret);
    if (!cleaned) {
      onNotify('কোনো 2FA Secret Key সেট নেই', 'alert');
      return;
    }
    await copyTextToClipboard(cleaned);
    onNotify('2FA Key কপি হয়েছে', 'success');
  };

  const handleReload = () => {
    setIsReloading(true);
    playSfx('click', sfxEnabled);
    window.setTimeout(() => {
      setIsReloading(false);
      onNotify('WebView রিলোড সম্পন্ন', 'click');
    }, 350);
  };

  return (
    <section id="workspace" className="py-4 sm:py-8">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT / MAIN: Exact 1:1 Android App Viewport (Screenshots 1-14) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[430px] h-[740px] sm:h-[780px] bg-white rounded-[28px] border border-slate-300 shadow-2xl overflow-hidden flex flex-col">
              {/* Top "Get Facebook for Android" Banner */}
              <div className="bg-[#EEF2F6] border-b border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1877F2] min-w-0">
                  <Download className="w-4 h-4 shrink-0" />
                  <span className="truncate">Get Facebook for Android and browse faster.</span>
                </div>
              </div>

              {/* Proxy HUD Bar (only shown when Proxy is active) */}
              {proxyConfig.enabled && (
                <div className="bg-[#0F172A] text-white px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] shrink-0">
                  <span className="font-mono truncate flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    Proxy: {proxyConfig.host}:{proxyConfig.port}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setProxyConfig((p) => ({ ...p, enabled: false }));
                      onNotify('প্রক্সি বন্ধ করা হয়েছে', 'click');
                    }}
                    className="px-2 py-0.5 rounded bg-rose-600 text-white font-semibold cursor-pointer"
                  >
                    OFF
                  </button>
                </div>
              )}

              {/* Facebook Mobile WebView Canvas */}
              <div className="relative flex-1 bg-white overflow-y-auto px-5 pt-4 pb-24 flex flex-col justify-between">
                {isReloading ? (
                  <div className="flex-1 flex items-center justify-center text-sm text-slate-500">
                    Loading Facebook...
                  </div>
                ) : session.mode === 'login' ? (
                  <>
                    <div className="text-center">
                      <p className="text-xs text-slate-500 mb-8">
                        {isDesktopMode ? 'Desktop Mode · www.facebook.com' : 'English (US)'}
                      </p>

                      {/* Facebook Blue Circle Logo */}
                      <div className="w-14 h-14 rounded-full bg-[#1877F2] text-white flex items-center justify-center mx-auto mb-10 shadow-sm">
                        <span className="font-display text-4xl font-bold leading-none mt-1">
                          f
                        </span>
                      </div>

                      {/* Login Form */}
                      <div className="space-y-3 text-left">
                        <input
                          type="text"
                          value={loginEmailInput}
                          onChange={(e) => setLoginEmailInput(e.target.value)}
                          placeholder="Mobile number or email"
                          className="w-full px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-500 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#1877F2]"
                        />
                        <input
                          type="password"
                          value={loginPassInput}
                          onChange={(e) => setLoginPassInput(e.target.value)}
                          placeholder="Password"
                          className="w-full px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-500 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#1877F2]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!loginEmailInput.trim()) {
                              onNotify('Mobile number বা email লিখুন', 'alert');
                              return;
                            }
                            const uid = `1000${Math.floor(10000000000 + Math.random() * 89999999999)}`;
                            const cookies = buildFakeCookies(uid);
                            setSession((s) => ({
                              ...s,
                              mode: 'logged_in',
                              firstName: loginEmailInput.split('@')[0] || 'Facebook',
                              lastName: 'User',
                              contact: loginEmailInput.trim(),
                              password: loginPassInput || savedPassword,
                              uid,
                              cookies,
                            }));
                            onNotify(`লগইন সম্পন্ন (UID: ${uid})`, 'success');
                          }}
                          className="w-full py-3 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          Log in
                        </button>
                        <div className="text-center pt-1">
                          <button
                            type="button"
                            onClick={() => setActiveModal('otp')}
                            className="text-xs font-medium text-slate-700 hover:underline cursor-pointer"
                          >
                            Forgot password?
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Create New Account + Meta Footer */}
                    <div className="pt-8 space-y-4">
                      <button
                        type="button"
                        onClick={() => setSession((s) => ({ ...s, mode: 'signup' }))}
                        className="w-full py-2.5 rounded-full border border-[#1877F2] text-[#1877F2] text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        Create new account
                      </button>

                      <div className="grid grid-cols-2 text-center text-[11px] text-slate-500 gap-y-1 pt-2">
                        <span className="font-semibold text-slate-700">English (US)</span>
                        <span>العربية</span>
                        <span>Filipino</span>
                        <span>اردو</span>
                        <span>Bahasa Indonesia</span>
                        <span>हिन्दी</span>
                      </div>

                      <p className="text-center text-[11px] text-slate-400">
                        Meta © 2026
                      </p>
                    </div>
                  </>
                ) : session.mode === 'signup' ? (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div>
                        <p className="font-display text-base font-bold text-slate-900">
                          Create a Facebook account
                        </p>
                        {autoStepText && (
                          <p className="text-[11px] font-medium text-blue-700 mt-0.5">
                            {autoStepText}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSession((s) => ({ ...s, mode: 'login' }))}
                        className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Login Page
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={session.firstName}
                        onChange={(e) =>
                          setSession((s) => ({ ...s, firstName: e.target.value }))
                        }
                        placeholder="First name"
                        className="px-3 py-2.5 text-xs border border-slate-300 rounded-xl"
                      />
                      <input
                        type="text"
                        value={session.lastName}
                        onChange={(e) =>
                          setSession((s) => ({ ...s, lastName: e.target.value }))
                        }
                        placeholder="Surname"
                        className="px-3 py-2.5 text-xs border border-slate-300 rounded-xl"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={session.birthDay}
                        onChange={(e) =>
                          setSession((s) => ({ ...s, birthDay: e.target.value }))
                        }
                        className="px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
                      />
                      <input
                        type="text"
                        value={session.birthMonth}
                        onChange={(e) =>
                          setSession((s) => ({ ...s, birthMonth: e.target.value }))
                        }
                        className="px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
                      />
                      <input
                        type="text"
                        value={session.birthYear}
                        onChange={(e) =>
                          setSession((s) => ({ ...s, birthYear: e.target.value }))
                        }
                        className="px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl"
                      />
                    </div>

                    <input
                      type="text"
                      value={session.contact}
                      onChange={(e) =>
                        setSession((s) => ({ ...s, contact: e.target.value }))
                      }
                      placeholder="Mobile number or email"
                      className="w-full px-3 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
                    />
                    <input
                      type="text"
                      value={session.password}
                      onChange={(e) =>
                        setSession((s) => ({ ...s, password: e.target.value }))
                      }
                      placeholder="Password"
                      className="w-full px-3 py-2.5 text-xs font-mono border border-slate-300 rounded-xl"
                    />

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-slate-600">
                        Gender: <strong className="capitalize">{session.gender}</strong>
                      </span>
                      <button
                        type="button"
                        disabled={isAutoRunning}
                        onClick={() => executeAutoCreateFlow()}
                        className="px-4 py-2 rounded-full bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
                      >
                        {isAutoRunning ? 'Running...' : 'Sign Up'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-[11px] font-semibold text-emerald-700">
                          ACTIVE FACEBOOK SESSION
                        </p>
                        <p className="font-display text-lg font-bold text-slate-900">
                          {session.firstName} {session.lastName}
                        </p>
                        <p className="font-mono text-xs text-slate-500 tabular-nums">
                          UID: {session.uid}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSession((s) => ({ ...s, mode: 'login' }))}
                        className="px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg cursor-pointer"
                      >
                        Logout
                      </button>
                    </div>

                    <div className="bg-slate-900 text-emerald-300 p-3 rounded-xl font-mono text-[11px] break-all">
                      {session.cookies}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleCopyUid}
                        className="py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold cursor-pointer"
                      >
                        Copy UID
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyCookies}
                        className="py-2 rounded-xl bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
                      >
                        Copy Cookies
                      </button>
                    </div>
                  </div>
                )}

                {/* TOP-RIGHT FLOATING ORB + TELEGRAM FAB (Matches all screenshots!) */}
                <div className="absolute top-3 right-3 z-20 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((o) => !o)}
                    aria-label="Auto Fb Floating Menu"
                    className="w-11 h-11 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    <AutoFbLogo className="w-11 h-11" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onNotify('Telegram Support (@AutoFbTool) ওপেন করার জন্য প্রস্তুত', 'click')
                    }
                    aria-label="Telegram Support"
                    className="w-10 h-10 rounded-full bg-[#24A1DE] hover:bg-[#1D8EC6] text-white shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Send className="w-4 h-4 -ml-0.5" />
                  </button>
                </div>

                {/* FLOATING GLASS MENU CARD (Screenshots 1, 7, 10, 14!) */}
                {menuOpen && (
                  <div className="absolute top-3 right-16 z-30 w-[258px] sm:w-[272px] bg-[#434B56]/88 backdrop-blur-xl text-white border border-white/20 rounded-[22px] shadow-2xl p-3.5 max-h-[520px] overflow-y-auto">
                    {menuPanel === 'main' ? (
                      <div className="space-y-2.5">
                        {/* Menu Header */}
                        <div className="flex items-center justify-between gap-2 pb-1">
                          <div className="flex items-center gap-2">
                            <AutoFbLogo className="w-7 h-7" />
                            <span className="font-display text-sm font-bold text-white">
                              Auto Fb
                            </span>
                            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded-full border border-amber-400/60 bg-amber-500/20 text-amber-300">
                              PRO
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            aria-label="মেনু বন্ধ করুন"
                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Red Gradient Auto Create CTA */}
                        <button
                          type="button"
                          disabled={isAutoRunning}
                          onClick={handleStartAutoClick}
                          className="w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#FF3B5C] to-[#E11D48] hover:brightness-110 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-300" />
                          <span>{isAutoRunning ? 'Running...' : 'Auto Create'}</span>
                        </button>

                        {/* 2x3 Dark Tile Grid */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={handleCopyUid}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <KeyRound className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">UID Copy</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCopyCookies}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">Cookies</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCopy2faKey}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <Shield className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">2FA Key</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveModal('number')}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <Phone className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">Contact Set</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveModal('pw')}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">Password</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleReload}
                            className="py-2.5 px-2.5 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            <span className="truncate">Reload</span>
                          </button>
                        </div>

                        {/* Gold Settings Button */}
                        <button
                          type="button"
                          onClick={() => setMenuPanel('settings')}
                          className="w-full py-2.5 px-3 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 border border-amber-400/50 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Settings className="w-3.5 h-3.5" />
                          <span>Settings</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {/* Settings Header */}
                        <div className="flex items-center justify-between gap-2 pb-1">
                          <div className="flex items-center gap-2">
                            <AutoFbLogo className="w-7 h-7" />
                            <span className="font-display text-sm font-bold text-white">
                              Settings
                            </span>
                            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded-full border border-amber-400/60 bg-amber-500/20 text-amber-300">
                              PRO
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            aria-label="সেটিংস বন্ধ করুন"
                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setMenuPanel('main')}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300 hover:text-sky-200 pb-1 cursor-pointer"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          <span>Back to Menu</span>
                        </button>

                        {/* Vertical Settings List matching Screenshots 7 & 10 */}
                        <div className="space-y-1.5">
                          {[
                            {
                              label: '2FA OTP',
                              color: 'text-slate-200',
                              icon: <KeyRound className="w-3.5 h-3.5 text-slate-200" />,
                              onClick: () => setActiveModal('otp'),
                            },
                            {
                              label: 'Temp Mail Generate',
                              color: 'text-sky-300',
                              icon: <Mail className="w-3.5 h-3.5 text-sky-300" />,
                              onClick: () => setActiveModal('temp-mail'),
                            },
                            {
                              label: 'Name Set',
                              color: 'text-fuchsia-300',
                              icon: <UserCheck className="w-3.5 h-3.5 text-fuchsia-300" />,
                              onClick: () => setActiveModal('name-set'),
                            },
                            {
                              label: 'Login Cookies',
                              color: 'text-emerald-300',
                              icon: <Cookie className="w-3.5 h-3.5 text-emerald-300" />,
                              onClick: () => setActiveModal('login-cookies'),
                            },
                            {
                              label: 'Outlook Code',
                              color: 'text-sky-300',
                              icon: <Mail className="w-3.5 h-3.5 text-sky-300" />,
                              onClick: () => setActiveModal('outlook'),
                            },
                            {
                              label: 'Proxy',
                              color: 'text-emerald-300',
                              icon: <Globe className="w-3.5 h-3.5 text-sky-400" />,
                              onClick: () => setActiveModal('proxy'),
                            },
                            {
                              label: 'Password Change',
                              color: 'text-amber-300',
                              icon: <KeyRound className="w-3.5 h-3.5 text-amber-400" />,
                              onClick: () => setActiveModal('pw'),
                            },
                            {
                              label: 'Contact Change',
                              color: 'text-purple-300',
                              icon: <Phone className="w-3.5 h-3.5 text-purple-300" />,
                              onClick: () => setActiveModal('number'),
                            },
                            {
                              label: 'User Agent Profile',
                              color: 'text-white',
                              icon: <Smartphone className="w-3.5 h-3.5 text-slate-300" />,
                              onClick: () => setActiveModal('agent'),
                            },
                            {
                              label: `Desktop Mode (${isDesktopMode ? 'ON' : 'OFF'})`,
                              color: 'text-white',
                              icon: <Monitor className="w-3.5 h-3.5 text-slate-300" />,
                              onClick: () => {
                                const next = !isDesktopMode;
                                setIsDesktopMode(next);
                                onNotify(
                                  next ? 'Desktop Mode চালু' : 'Mobile Mode চালু',
                                  'click'
                                );
                              },
                            },
                            {
                              label: 'GitHub APK Build Fix',
                              color: 'text-emerald-300',
                              icon: <Terminal className="w-3.5 h-3.5 text-emerald-400" />,
                              onClick: () => setActiveModal('apk-fix'),
                            },
                            {
                              label: 'Help & Support',
                              color: 'text-white',
                              icon: <HelpCircle className="w-3.5 h-3.5 text-rose-400" />,
                              onClick: () => setActiveModal('help'),
                            },
                          ].map((row) => (
                            <button
                              key={row.label}
                              type="button"
                              onClick={row.onClick}
                              className="w-full py-2 px-3 rounded-xl bg-[#1A2130]/90 hover:bg-[#111722] border border-white/10 text-[11px] font-semibold flex items-center gap-2.5 text-left cursor-pointer"
                            >
                              {row.icon}
                              <span className={`truncate ${row.color}`}>{row.label}</span>
                            </button>
                          ))}

                          <button
                            type="button"
                            onClick={() => setActiveModal('clear')}
                            className="w-full py-2 px-3 rounded-xl bg-rose-500/25 hover:bg-rose-500/35 border border-rose-400/40 text-rose-200 text-[11px] font-semibold flex items-center gap-2.5 text-left cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-300" />
                            <span>All Clear &amp; Reset</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* BOTTOM-CENTER RED CTA PILL (⚡ START AUTO CREATE) */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                  <button
                    type="button"
                    disabled={isAutoRunning}
                    onClick={handleStartAutoClick}
                    className="px-5 py-3 rounded-full bg-gradient-to-r from-[#FF3B5C] to-[#E11D48] hover:brightness-110 disabled:opacity-70 text-white text-xs font-bold tracking-wide shadow-xl inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isAutoRunning ? 'CREATING...' : 'START AUTO CREATE'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (Desktop Studio Companion): Live 2FA, Session State, Quick Tools & APK Build Fix */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-blue-700 mb-1">
                    Auto Fb Pro · লাইভ অ্যাপ প্রিভিউ
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                    বাম পাশের অ্যাপ স্ক্রিনে সরাসরি সব বাটন ও ডায়ালগ ব্যবহার করুন
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={onToggleSfx}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sfxEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>{sfxEnabled ? 'SFX চালু' : 'SFX মিউট'}</span>
                </button>
              </div>

              {/* Quick Launch Cards Matching Every Screenshot Feature */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-5 border-b border-slate-200">
                {[
                  { label: 'Login Cookies', modal: 'login-cookies' as const, icon: <Cookie className="w-4 h-4 text-emerald-700" /> },
                  { label: 'Temp Mail', modal: 'temp-mail' as const, icon: <Mail className="w-4 h-4 text-sky-600" /> },
                  { label: '2FA OTP', modal: 'otp' as const, icon: <Shield className="w-4 h-4 text-amber-600" /> },
                  { label: 'Outlook Code', modal: 'outlook' as const, icon: <Mail className="w-4 h-4 text-blue-700" /> },
                  { label: 'App Proxy', modal: 'proxy' as const, icon: <Wifi className="w-4 h-4 text-emerald-700" /> },
                  { label: 'Device Profiles', modal: 'agent' as const, icon: <Smartphone className="w-4 h-4 text-slate-700" /> },
                  { label: 'Number / Gmail', modal: 'add-contact-chooser' as const, icon: <Phone className="w-4 h-4 text-rose-600" /> },
                  { label: 'APK Build Fix', modal: 'apk-fix' as const, icon: <Terminal className="w-4 h-4 text-emerald-700" /> },
                ].map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={() => setActiveModal(tool.modal)}
                    className="min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {tool.icon}
                    <span className="truncate">{tool.label}</span>
                  </button>
                ))}
              </div>

              {/* Active Session + Live TOTP Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5">
                <div className="bg-[#0B1120] text-slate-100 rounded-xl p-4 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>লাইভ 2FA TOTP</span>
                    <button
                      type="button"
                      onClick={() => setActiveModal('otp')}
                      className="text-sky-400 hover:underline cursor-pointer"
                    >
                      ওপেন করুন
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-2xl font-bold tracking-widest text-amber-400 tabular-nums">
                        {liveOtp}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400 tabular-nums mt-0.5">
                        {liveOtpRemaining}s বাকি
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={liveOtp.includes('-')}
                      onClick={async () => {
                        const clean = liveOtp.replace(/\s+/g, '');
                        const ok = await copyTextToClipboard(clean);
                        if (ok) {
                          setCopiedLiveOtp(true);
                          onNotify(`OTP কপি হয়েছে: ${clean}`, 'success');
                          window.setTimeout(() => setCopiedLiveOtp(false), 1800);
                        }
                      }}
                      className="px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-600 text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedLiveOtp ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>কপি</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Active Agent:</span>
                    <span className="font-mono font-semibold text-slate-900 truncate max-w-[170px]">
                      {isDesktopMode ? 'Default Desktop' : activeAgent.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Contact:</span>
                    <span className="font-mono font-semibold text-slate-900 truncate max-w-[170px]">
                      {contactSource === 'tempmail'
                        ? tempMailAddress
                        : savedNumber || 'Not Set'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Proxy:</span>
                    <span
                      className={`font-mono font-semibold ${
                        proxyConfig.enabled ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {proxyConfig.enabled
                        ? `${proxyConfig.host}:${proxyConfig.port}`
                        : 'Direct'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Native Android Project ZIP + GitHub Actions APK Build Fix Callout Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-700 mb-1">
                  নেটিভ Android প্রজেক্ট (.zip) ও GitHub APK বিল্ডার
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  ১৮টি Java + XML ফাইলসহ রেডি Android Studio প্রজেক্ট ডাউনলোড করুন
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  ওয়েব কন্টেইনারে Android SDK না থাকায় সরাসরি এখানে <code className="font-mono">.apk</code> তৈরি হয় না—এই ZIP GitHub-এ পুশ করলে ফিক্সড <code className="font-mono">build-apk.yml</code> (অটো <code className="font-mono">sdkmanager --licenses</code>) সরাসরি APK বিল্ড করে দেবে।
                </p>
              </div>
              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                <a
                  href="/AutoFbPro-Android-Source.zip"
                  download="AutoFbPro-Android-Source.zip"
                  onClick={() =>
                    onNotify('AutoFbPro-Android-Source.zip ডাউনলোড শুরু হয়েছে', 'success')
                  }
                  className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Android ZIP ডাউনলোড</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveModal('apk-fix')}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  APK Build নির্দেশিকা
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Dark Frosted Modals */}
      <AutoFbModals
        activeModal={activeModal}
        setActiveModal={setActiveModal}
        agents={allAgents}
        selectedAgentId={selectedAgentId}
        onSelectAgent={(id) => {
          setSelectedAgentId(id);
          const found = allAgents.find((a) => a.id === id);
          onNotify(`Device Profile Applied: ${found ? found.name : 'Default'}`, 'success');
        }}
        onAddCustomAgent={(name, ua) => {
          const item: UserAgentProfile = {
            id: `custom-${Date.now()}`,
            name,
            userAgent: ua,
            isDefault: false,
          };
          setCustomAgents((prev) => [...prev, item]);
          setSelectedAgentId(item.id);
          onNotify(`Custom Agent সেভ হয়েছে: ${name}`, 'success');
        }}
        onDeleteCustomAgent={(id) => {
          setCustomAgents((prev) => prev.filter((a) => a.id !== id));
          if (selectedAgentId === id) {
            setSelectedAgentId(DEFAULT_USER_AGENTS[0].id);
          }
          onNotify('Custom Agent মুছে ফেলা হয়েছে', 'click');
        }}
        savedNumber={savedNumber}
        onSaveNumber={(val, startAutoAfter) => {
          setSavedNumber(val);
          setContactSource('number');
          onNotify(val ? `Contact সেভ হয়েছে: ${val}` : 'Contact খালি', 'success');
          if (startAutoAfter) {
            executeAutoCreateFlow(val);
          }
        }}
        savedPassword={savedPassword}
        onSavePassword={(val) => {
          setSavedPassword(val);
          onNotify('Password সেভ হয়েছে', 'success');
        }}
        totpSecret={totpSecret}
        onSaveTotpSecret={setTotpSecret}
        onConfirmClear={() => {
          setSavedNumber('');
          setSavedPassword('');
          setSession((s) => ({
            ...s,
            mode: 'login',
            contact: '',
            password: '',
            uid: '',
            cookies: '',
          }));
          onNotify('সব কুকিজ, ক্যাশে, নম্বর ও পাসওয়ার্ড মুছে ফেলা হয়েছে', 'alert');
        }}
        onInjectCookies={(raw) => {
          const uid = extractCookieField(raw, 'c_user');
          const resolvedUid =
            uid !== 'Not Found'
              ? uid
              : `1000${Math.floor(10000000000 + Math.random() * 89999999999)}`;
          const generated = generateRandomName(genderMode, namePrefix);
          setSession((s) => ({
            ...s,
            mode: 'logged_in',
            firstName: generated.firstName,
            lastName: generated.lastName,
            uid: resolvedUid,
            cookies: raw,
          }));
          onSaveAccount({
            id: `cookie-${Date.now()}`,
            uid: resolvedUid,
            fullName: `${generated.firstName} ${generated.lastName}`,
            contact: 'Cookie Login',
            password: savedPassword || '—',
            twoFactorSecret: totpSecret,
            cookies: raw,
            userAgentName: activeAgent.name,
            createdAt: new Date().toLocaleTimeString('bn-BD', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          });
          setMenuOpen(false);
          onNotify(`Cookies ইনজেক্ট ও লগইন সম্পন্ন (UID: ${resolvedUid})`, 'success');
        }}
        tempMailAddress={tempMailAddress}
        onRegenerateTempMail={() => {
          const next = buildTempEmail();
          setTempMailAddress(next);
          onNotify(`নতুন Temp Mail: ${next}`, 'click');
        }}
        onUseTempMailAsContact={(email, startAutoAfter) => {
          setContactSource('tempmail');
          setSession((s) => ({ ...s, contact: email }));
          onNotify(`কন্টাক্ট সেট হয়েছে: ${email}`, 'success');
          if (startAutoAfter) {
            executeAutoCreateFlow(email);
          }
        }}
        genderMode={genderMode}
        namePrefix={namePrefix}
        onSaveNameSettings={(mode, prefix) => {
          setGenderMode(mode);
          setNamePrefix(prefix);
          onNotify('Name Set আপডেট হয়েছে', 'success');
        }}
        proxyConfig={proxyConfig}
        onSaveProxy={(cfg) => {
          setProxyConfig(cfg);
          onNotify(
            cfg.enabled
              ? `Proxy Connected: ${cfg.host}:${cfg.port}`
              : 'Proxy সেভ হয়েছে',
            'success'
          );
        }}
        onNotify={onNotify}
      />
    </section>
  );
}
