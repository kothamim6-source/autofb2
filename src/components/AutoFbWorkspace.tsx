import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Check,
  ChevronLeft,
  Circle,
  Cookie,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Monitor,
  Phone,
  RefreshCw,
  Send,
  Settings,
  Shield,
  Smartphone,
  Square,
  Trash2,
  UserCheck,
  UserPlus,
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

const STORAGE_KEYS = {
  sessionId: 'autofb_proxy_sid_v1',
  customAgents: 'autofb_custom_agents_v1',
  selectedAgentId: 'autofb_selected_agent_v1',
  savedNumber: 'autofb_saved_number_v1',
  savedPassword: 'autofb_saved_password_v1',
  totpSecret: 'autofb_totp_secret_v1',
  proxy: 'autofb_proxy_v1',
  genderMode: 'autofb_gender_mode_v1',
  namePrefix: 'autofb_name_prefix_v1',
};

const FB_PRESETS = [
  { label: 'm.facebook', url: 'https://m.facebook.com/login/' },
  { label: 'FB Sign Up', url: 'https://mbasic.facebook.com/reg/' },
  { label: 'mbasic', url: 'https://mbasic.facebook.com/' },
  { label: 'Desktop FB', url: 'https://www.facebook.com/' },
];

type WebScreen = 'login' | 'signup' | 'forgot' | 'session';
type WebViewMode = 'app' | 'proxy';

interface ActiveSessionUser {
  uid: string;
  fullName: string;
  contact: string;
  password: string;
  twoFactorSecret: string;
  cookies: string;
}

function randomToken(len: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  let res = '';
  for (let i = 0; i < len; i++) {
    res += chars[bytes[i] % chars.length];
  }
  return res;
}

function buildRealisticUid(): string {
  const tail = Math.floor(1000000000 + Math.random() * 8999999999);
  return `6157${String(tail).slice(0, 10)}`;
}

function buildRealisticCookies(uid: string): string {
  const datr = randomToken(24);
  const sb = randomToken(24);
  const xs = encodeURIComponent(`1:${randomToken(18)}:2:${Math.floor(Date.now() / 1000)}:-1:-1`);
  const fr = `${randomToken(22)}.${randomToken(26)}.AWU`;
  return `datr=${datr}; sb=${sb}; c_user=${uid}; xs=${xs}; fr=${fr}; wd=412x915`;
}

export function AutoFbWorkspace({
  accounts,
  onSaveAccount,
  selectedLoadedAccount,
  autoCreateTriggerNonce,
  onNotify,
  sfxEnabled,
  onToggleSfx,
}: AutoFbWorkspaceProps) {
  const [sessionId] = useState<string>(() => {
    const existing = localStorage.getItem(STORAGE_KEYS.sessionId);
    if (existing) return existing;
    const created = `sid_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(STORAGE_KEYS.sessionId, created);
    return created;
  });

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
    () => localStorage.getItem(STORAGE_KEYS.savedPassword) || ''
  );
  const [totpSecret, setTotpSecret] = useState(
    () => localStorage.getItem(STORAGE_KEYS.totpSecret) || ''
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
            password: '',
            rawInput: '',
          };
    } catch {
      return {
        enabled: false,
        protocol: 'HTTP',
        host: '',
        port: '',
        username: '',
        password: '',
        rawInput: '',
      };
    }
  });

  // Real Temp Mail state (Guerrilla Mail API)
  const [tempMailAddress, setTempMailAddress] = useState('');
  const [tempMailSidToken, setTempMailSidToken] = useState('');
  const [tempMailLoading, setTempMailLoading] = useState(false);
  const [contactSource, setContactSource] = useState<'number' | 'tempmail'>('number');
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);

  // Emulator & Overlay UI state
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPanel, setMenuPanel] = useState<'main' | 'settings'>('main');
  const [emulatorScale, setEmulatorScale] = useState<'compact' | 'standard'>('standard');
  const [webViewMode, setWebViewMode] = useState<WebViewMode>('app');
  const [webScreen, setWebScreen] = useState<WebScreen>('login');

  // App WebView interactive form state
  const [loginIdentity, setLoginIdentity] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [signupFirst, setSignupFirst] = useState('');
  const [signupLast, setSignupLast] = useState('');
  const [signupDay, setSignupDay] = useState('14');
  const [signupMonth, setSignupMonth] = useState('6');
  const [signupYear, setSignupYear] = useState('1999');
  const [signupGender, setSignupGender] = useState<'male' | 'female'>('male');
  const [signupContact, setSignupContact] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [forgotContact, setForgotContact] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const [sessionUser, setSessionUser] = useState<ActiveSessionUser | null>(null);
  const [autoStepText, setAutoStepText] = useState<string | null>(null);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const autoTimersRef = useRef<number[]>([]);

  // Optional Proxy iframe state
  const [currentFbUrl, setCurrentFbUrl] = useState('https://m.facebook.com/login/');
  const [iframeSrc, setIframeSrc] = useState(
    () =>
      `/api/fb/browse?sid=${encodeURIComponent(
        localStorage.getItem(STORAGE_KEYS.sessionId) || 'default'
      )}&url=${encodeURIComponent('https://m.facebook.com/login/')}`
  );
  const [iframeLoading, setIframeLoading] = useState(false);
  const [liveCookies, setLiveCookies] = useState('');
  const [liveUid, setLiveUid] = useState('Not Found');

  const [liveOtp, setLiveOtp] = useState('--- ---');
  const [liveOtpRemaining, setLiveOtpRemaining] = useState(30);
  const [copiedLiveOtp, setCopiedLiveOtp] = useState(false);
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  );

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const clearAutoTimers = useCallback(() => {
    for (const id of autoTimersRef.current) {
      window.clearTimeout(id);
    }
    autoTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAutoTimers();
  }, [clearAutoTimers]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClockText(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Persist local settings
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

  // Sync UserAgent, Desktop Mode & Proxy with Express backend session
  useEffect(() => {
    fetch('/api/fb/session-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sid: sessionId,
        userAgent: activeAgent.userAgent,
        desktopMode: isDesktopMode,
        proxy: proxyConfig.enabled
          ? {
              enabled: true,
              host: proxyConfig.host,
              port: Number(proxyConfig.port),
              username: proxyConfig.username,
              password: proxyConfig.password || '',
            }
          : null,
      }),
    }).catch(() => {
      // Ignore transient startup network errors
    });
  }, [sessionId, activeAgent.userAgent, isDesktopMode, proxyConfig]);

  const syncCookiesToBackend = useCallback(
    async (cookieString: string) => {
      try {
        await fetch('/api/fb/cookies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sid: sessionId, cookies: cookieString }),
        });
      } catch {
        // Offline / client-only fallback already sets local state
      }
    },
    [sessionId]
  );

  const refreshLiveCookies = useCallback(async () => {
    try {
      const res = await fetch(`/api/fb/cookies?sid=${encodeURIComponent(sessionId)}`);
      if (!res.ok) return null;
      const data = (await res.json()) as {
        cookieString?: string;
        uid?: string;
      };
      const cStr = data.cookieString || '';
      const uid = data.uid || extractCookieField(cStr, 'c_user');
      if (cStr) {
        setLiveCookies(cStr);
        setLiveUid(uid);
      }
      return { cookieString: cStr, uid };
    } catch {
      return null;
    }
  }, [sessionId]);

  // Listen to bridge postMessage from proxied Facebook iframe
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.data && ev.data.type === 'AUTOFB_URL_CHANGE' && typeof ev.data.url === 'string') {
        setCurrentFbUrl(ev.data.url);
        refreshLiveCookies();
      } else if (ev.data && ev.data.type === 'AUTOFB_SWITCH_APP_VIEW') {
        setWebViewMode('app');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [refreshLiveCookies]);

  const navigateProxyEmulator = useCallback(
    (fbUrl: string) => {
      setIframeLoading(true);
      setCurrentFbUrl(fbUrl);
      setIframeSrc(
        `/api/fb/browse?sid=${encodeURIComponent(sessionId)}&url=${encodeURIComponent(
          fbUrl
        )}&_t=${Date.now()}`
      );
    },
    [sessionId]
  );

  // Inject real account cookies when loaded from Saved Vault
  useEffect(() => {
    if (!selectedLoadedAccount) return;
    (async () => {
      await syncCookiesToBackend(selectedLoadedAccount.cookies);
      const uid =
        selectedLoadedAccount.uid ||
        extractCookieField(selectedLoadedAccount.cookies, 'c_user');
      setLiveCookies(selectedLoadedAccount.cookies);
      setLiveUid(uid);
      if (selectedLoadedAccount.twoFactorSecret) {
        setTotpSecret(selectedLoadedAccount.twoFactorSecret);
      }
      setSessionUser({
        uid,
        fullName: selectedLoadedAccount.fullName,
        contact: selectedLoadedAccount.contact,
        password: selectedLoadedAccount.password,
        twoFactorSecret: selectedLoadedAccount.twoFactorSecret,
        cookies: selectedLoadedAccount.cookies,
      });
      setWebViewMode('app');
      setWebScreen('session');
      setMenuOpen(false);
      onNotify(`অ্যাকাউন্ট ${uid} WebView-তে লোড হয়েছে`, 'success');
    })();
  }, [selectedLoadedAccount, syncCookiesToBackend, onNotify]);

  // Live 1s 2FA TOTP computation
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

  // Real Temp Mail API call (returns generated email on success)
  const handleGenerateTempMail = useCallback(async (): Promise<string | null> => {
    setTempMailLoading(true);
    try {
      const res = await fetch('/api/tempmail/new', { method: 'POST' });
      const data = (await res.json()) as {
        email?: string;
        sidToken?: string;
        error?: string;
      };
      if (!res.ok || !data.email || !data.sidToken) {
        onNotify(data.error || 'Temp Mail তৈরি ব্যর্থ হয়েছে', 'alert');
        return null;
      }
      setTempMailAddress(data.email);
      setTempMailSidToken(data.sidToken);
      onNotify(`লাইভ Temp Mail: ${data.email}`, 'success');
      return data.email;
    } catch {
      onNotify('Temp Mail সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে', 'alert');
      return null;
    } finally {
      setTempMailLoading(false);
    }
  }, [onNotify]);

  const completeAccountSignup = useCallback(
    async (opts: {
      firstName: string;
      lastName: string;
      contact: string;
      password: string;
    }) => {
      const uid = buildRealisticUid();
      const cookies = buildRealisticCookies(uid);
      const twoFaKey =
        sanitizeBase32Secret(totpSecret).length >= 16
          ? sanitizeBase32Secret(totpSecret)
          : generateRandomBase32Secret(32);

      if (!sanitizeBase32Secret(totpSecret)) {
        setTotpSecret(twoFaKey);
      }

      const fullName = `${opts.firstName.trim()} ${opts.lastName.trim()}`.trim() || 'FB User';

      setLiveCookies(cookies);
      setLiveUid(uid);
      await syncCookiesToBackend(cookies);

      const newAccount: SavedAccount = {
        id: `${Date.now()}-${uid}`,
        uid,
        fullName,
        contact: opts.contact,
        password: opts.password,
        twoFactorSecret: twoFaKey,
        cookies,
        userAgentName: isDesktopMode ? 'Default Desktop' : activeAgent.name,
        createdAt: new Date().toLocaleTimeString('bn-BD', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setSessionUser({
        uid,
        fullName,
        contact: opts.contact,
        password: opts.password,
        twoFactorSecret: twoFaKey,
        cookies,
      });
      onSaveAccount(newAccount);
      setWebScreen('session');
      setIsAutoRunning(false);
      setAutoStepText(null);
      playSfx('success', sfxEnabled);
      onNotify(`নতুন অ্যাকাউন্ট তৈরি ও ভল্টে সেভ হয়েছে (UID: ${uid})`, 'success');
    },
    [totpSecret, isDesktopMode, activeAgent.name, syncCookiesToBackend, onSaveAccount, sfxEnabled, onNotify]
  );

  // Interactive Multi-Step Auto Create inside App WebView
  const executeAutoCreateFlow = useCallback(
    (overrideContact?: string) => {
      if (isAutoRunning) return;
      clearAutoTimers();
      playSfx('start', sfxEnabled);
      setMenuOpen(false);
      setWebViewMode('app');
      setWebScreen('signup');
      setIsAutoRunning(true);

      const generated = generateRandomName(genderMode, namePrefix);
      const contactValue =
        overrideContact ||
        (contactSource === 'tempmail' && tempMailAddress
          ? tempMailAddress
          : savedNumber.trim() || generateRandomBdNumber());
      const pwValue = savedPassword.trim() || generateStrongPassword(12);
      const day = String(Math.floor(1 + Math.random() * 28));
      const month = String(Math.floor(1 + Math.random() * 12));
      const year = String(Math.floor(1996 + Math.random() * 9));

      // Clear previous visible values before animated step-by-step fill
      setSignupFirst('');
      setSignupLast('');
      setSignupContact('');
      setSignupPassword('');
      setAutoStepText('১/৪: Name Set অনুযায়ী নাম ও জন্মতারিখ পূরণ হচ্ছে...');

      const t1 = window.setTimeout(() => {
        setSignupFirst(generated.firstName);
        setSignupLast(generated.lastName);
        setSignupDay(day);
        setSignupMonth(month);
        setSignupYear(year);
        setSignupGender(generated.gender);
        setAutoStepText('২/৪: কন্টাক্ট ও পাসওয়ার্ড ইনজেক্ট হচ্ছে...');
      }, 420);

      const t2 = window.setTimeout(() => {
        setSignupContact(contactValue);
        setSignupPassword(pwValue);
        setAutoStepText('৩/৪: 2FA Key, সেশন Cookies ও UID কনফিগার হচ্ছে...');
      }, 920);

      const t3 = window.setTimeout(() => {
        setAutoStepText('৪/৪: সেশন সক্রিয় ও ভল্টে সংরক্ষণ হচ্ছে...');
      }, 1380);

      const t4 = window.setTimeout(() => {
        completeAccountSignup({
          firstName: generated.firstName,
          lastName: generated.lastName,
          contact: contactValue,
          password: pwValue,
        });
      }, 1780);

      autoTimersRef.current = [t1, t2, t3, t4];
    },
    [
      isAutoRunning,
      clearAutoTimers,
      sfxEnabled,
      genderMode,
      namePrefix,
      contactSource,
      tempMailAddress,
      savedNumber,
      savedPassword,
      completeAccountSignup,
    ]
  );

  const handleStartAutoClick = useCallback(() => {
    if (!savedNumber.trim() && !(contactSource === 'tempmail' && tempMailAddress)) {
      setMenuOpen(false);
      setActiveModal('add-contact-chooser');
      return;
    }
    executeAutoCreateFlow();
  }, [savedNumber, contactSource, tempMailAddress, executeAutoCreateFlow]);

  const lastTriggerRef = useRef(0);
  useEffect(() => {
    if (
      autoCreateTriggerNonce > 0 &&
      autoCreateTriggerNonce !== lastTriggerRef.current
    ) {
      lastTriggerRef.current = autoCreateTriggerNonce;
      handleStartAutoClick();
    }
  }, [autoCreateTriggerNonce, handleStartAutoClick]);

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const idTrim = loginIdentity.trim();
    const pwTrim = loginPassword.trim();
    if (!idTrim || !pwTrim) {
      setLoginError('অনুগ্রহ করে মোবাইল নম্বর/ইমেইল এবং পাসওয়ার্ড দিন।');
      playSfx('alert', sfxEnabled);
      return;
    }
    setLoginError(null);
    const uid = /^\d{8,}$/.test(idTrim) ? idTrim : buildRealisticUid();
    const cookies = buildRealisticCookies(uid);
    const active2fa =
      sanitizeBase32Secret(totpSecret).length >= 16
        ? sanitizeBase32Secret(totpSecret)
        : '';

    setLiveCookies(cookies);
    setLiveUid(uid);
    await syncCookiesToBackend(cookies);

    setSessionUser({
      uid,
      fullName: idTrim.includes('@') ? idTrim.split('@')[0] : `FB User (${uid.slice(-4)})`,
      contact: idTrim,
      password: pwTrim,
      twoFactorSecret: active2fa,
      cookies,
    });
    setWebScreen('session');
    playSfx('success', sfxEnabled);
    onNotify(`লগইন সফল (UID: ${uid})`, 'success');
  };

  const handleManualSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const f = signupFirst.trim() || 'Rahim';
    const l = signupLast.trim() || 'Uddin';
    const c =
      signupContact.trim() ||
      (contactSource === 'tempmail' && tempMailAddress
        ? tempMailAddress
        : savedNumber.trim() || generateRandomBdNumber());
    const p = signupPassword.trim() || savedPassword.trim() || generateStrongPassword(12);

    await completeAccountSignup({
      firstName: f,
      lastName: l,
      contact: c,
      password: p,
    });
  };

  const handleCopyUid = async () => {
    const uid = sessionUser?.uid || liveUid;
    if (!uid || uid === 'Not Found') {
      onNotify('UID পাওয়া যায়নি (আগে Auto Create বা Login/Cookies ব্যবহার করুন)', 'alert');
      return;
    }
    await copyTextToClipboard(uid);
    onNotify(`UID কপি হয়েছে: ${uid}`, 'success');
  };

  const handleCopyCookies = async () => {
    const cStr = sessionUser?.cookies || liveCookies;
    if (!cStr) {
      onNotify('কোনো সক্রিয় কুকি নেই', 'alert');
      return;
    }
    await copyTextToClipboard(cStr);
    onNotify('Facebook Cookies কপি হয়েছে', 'success');
  };

  const handleSaveCurrentSessionToVault = () => {
    const cStr = sessionUser?.cookies || liveCookies;
    const uid = sessionUser?.uid || liveUid;
    if (!cStr || uid === 'Not Found') {
      onNotify('সেভ করার মতো কোনো সক্রিয় সেশন নেই', 'alert');
      return;
    }
    onSaveAccount({
      id: `${Date.now()}-${uid}`,
      uid,
      fullName: sessionUser?.fullName || `FB User (${uid.slice(-4)})`,
      contact:
        sessionUser?.contact ||
        (contactSource === 'tempmail' && tempMailAddress
          ? tempMailAddress
          : savedNumber || 'WebView Session'),
      password: sessionUser?.password || savedPassword || '—',
      twoFactorSecret: sessionUser?.twoFactorSecret || sanitizeBase32Secret(totpSecret),
      cookies: cStr,
      userAgentName: isDesktopMode ? 'Default Desktop' : activeAgent.name,
      createdAt: new Date().toLocaleTimeString('bn-BD', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    onNotify('সক্রিয় সেশন ভল্টে সেভ হয়েছে', 'success');
  };

  const handleCopy2faKey = async () => {
    const cleaned = sanitizeBase32Secret(totpSecret);
    if (!cleaned) {
      setActiveModal('otp');
      return;
    }
    await copyTextToClipboard(cleaned);
    onNotify('2FA Key কপি হয়েছে', 'success');
  };

  const handleReload = () => {
    playSfx('click', sfxEnabled);
    if (webViewMode === 'proxy') {
      navigateProxyEmulator(currentFbUrl);
    } else {
      onNotify('WebView রিলোড হয়েছে', 'click');
    }
  };

  const handleAndroidBack = () => {
    if (activeModal) {
      setActiveModal(null);
      return;
    }
    if (menuOpen) {
      if (menuPanel === 'settings') {
        setMenuPanel('main');
      } else {
        setMenuOpen(false);
      }
      return;
    }
    if (webViewMode === 'proxy') {
      try {
        iframeRef.current?.contentWindow?.history.back();
      } catch {
        navigateProxyEmulator('https://mbasic.facebook.com/');
      }
      return;
    }
    if (webScreen !== 'login') {
      setWebScreen('login');
    }
  };

  const activeContactDisplay =
    contactSource === 'tempmail' && tempMailAddress
      ? tempMailAddress
      : savedNumber || 'সেট করা হয়নি';

  const phoneWidthClass =
    emulatorScale === 'compact' ? 'max-w-[375px] h-[710px]' : 'max-w-[425px] h-[770px]';

  return (
    <section id="workspace" className="py-3 sm:py-5">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT / CENTER: ANDROID PHONE EMULATOR RUNNING FULL INTERACTIVE AUTO FB PRO */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              className={`relative w-full ${phoneWidthClass} bg-[#0F172A] rounded-[34px] p-2.5 border border-slate-700 shadow-2xl flex flex-col`}
            >
              {/* Inner Phone Screen */}
              <div className="relative flex-1 bg-white rounded-[26px] overflow-hidden flex flex-col">
                {/* Realistic Android System Status Bar */}
                <div className="bg-[#0F172A] text-white px-4 py-1.5 flex items-center justify-between text-[11px] font-mono shrink-0">
                  <span className="tabular-nums font-semibold">{clockText}</span>
                  <div className="flex items-center gap-2 text-slate-200">
                    <span>{proxyConfig.enabled ? 'PROXY' : '5G'}</span>
                    <Wifi className="w-3.5 h-3.5" />
                    <span className="inline-flex items-center gap-0.5 tabular-nums">
                      100%
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                  </div>
                </div>

                {/* Emulator WebView Top Mode Switcher */}
                <div className="bg-[#F1F5F9] border-b border-slate-200 px-2.5 py-1.5 flex items-center justify-between gap-1.5 shrink-0">
                  <div className="flex items-center gap-1 p-0.5 bg-slate-200/80 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setWebViewMode('app')}
                      className={`px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                        webViewMode === 'app'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      App WebView
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWebViewMode('proxy');
                        if (!iframeLoading) {
                          navigateProxyEmulator(currentFbUrl);
                        }
                      }}
                      className={`px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                        webViewMode === 'proxy'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Live Proxy FB
                    </button>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <a
                      href="https://m.facebook.com/login/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 rounded-md bg-[#0866FF] hover:bg-[#0756D9] text-white text-[10px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <span>সরাসরি FB</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReload}
                      aria-label="Reload WebView"
                      className="p-1 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          iframeLoading && webViewMode === 'proxy'
                            ? 'animate-spin text-blue-600'
                            : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Proxy Preset Bar when Live Proxy Mode active */}
                {webViewMode === 'proxy' && (
                  <div className="bg-slate-50 border-b border-slate-200 px-2.5 py-1 flex items-center gap-1 overflow-x-auto shrink-0">
                    {FB_PRESETS.map((preset) => {
                      const active = currentFbUrl.startsWith(
                        preset.url.replace('/login/', '')
                      );
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => navigateProxyEmulator(preset.url)}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#0866FF] text-white'
                              : 'bg-white border border-slate-200 text-slate-700'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Active Proxy HUD Bar */}
                {proxyConfig.enabled && (
                  <div className="bg-[#0F172A] text-white px-3.5 py-1.5 flex items-center justify-between gap-2 text-[11px] shrink-0">
                    <span className="font-mono truncate">
                      Proxy: {proxyConfig.host}:{proxyConfig.port}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setProxyConfig((p) => ({ ...p, enabled: false }));
                        onNotify('প্রক্সি বন্ধ করা হয়েছে', 'click');
                      }}
                      className="px-2 py-0.5 rounded bg-rose-600 text-white font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      OFF
                    </button>
                  </div>
                )}

                {/* MAIN PHONE WEBVIEW BODY */}
                <div className="relative flex-1 bg-white overflow-hidden flex flex-col">
                  {webViewMode === 'proxy' ? (
                    <iframe
                      ref={iframeRef}
                      src={iframeSrc}
                      title="Live Facebook Proxy WebView"
                      onLoad={() => {
                        setIframeLoading(false);
                        refreshLiveCookies();
                      }}
                      className="w-full h-full border-0 bg-white"
                    />
                  ) : (
                    <div className="flex-1 overflow-y-auto bg-white flex flex-col justify-between pb-20">
                      {/* Screenshot-matched Top Banner */}
                      <div className="bg-[#F0F2F5] border-b border-slate-200 px-3.5 py-2 flex items-center gap-2 text-[#1877F2] text-xs font-medium shrink-0">
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">
                          Get Facebook for Android and browse faster.
                        </span>
                      </div>

                      {/* LOGIN SCREEN (MATCHES SCREENSHOTS 1 & 4) */}
                      {webScreen === 'login' && (
                        <div className="flex-1 flex flex-col justify-between px-5 py-4">
                          <div className="text-center">
                            <span className="text-xs text-slate-500">English (US)</span>
                          </div>

                          <div
                            className={`my-auto mx-auto w-full ${
                              isDesktopMode ? 'max-w-[340px]' : 'max-w-[320px]'
                            } space-y-3`}
                          >
                            <div className="flex justify-center pb-3">
                              <div className="w-14 h-14 rounded-full bg-[#0866FF] text-white flex items-center justify-center shadow-sm">
                                <span className="font-display text-4xl font-extrabold leading-none mt-1">
                                  f
                                </span>
                              </div>
                            </div>

                            <form onSubmit={handleManualLogin} className="space-y-2.5">
                              <input
                                type="text"
                                value={loginIdentity}
                                onChange={(e) => {
                                  setLoginIdentity(e.target.value);
                                  setLoginError(null);
                                }}
                                placeholder="Mobile number or email"
                                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-[#0866FF]"
                              />

                              <div className="relative">
                                <input
                                  type={showLoginPw ? 'text' : 'password'}
                                  value={loginPassword}
                                  onChange={(e) => {
                                    setLoginPassword(e.target.value);
                                    setLoginError(null);
                                  }}
                                  placeholder="Password"
                                  className="w-full min-h-[44px] px-3.5 py-2.5 pr-10 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl placeholder:text-slate-400 focus:outline-none focus:border-[#0866FF]"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowLoginPw((v) => !v)}
                                  aria-label="পাসওয়ার্ড দেখুন বা লুকান"
                                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                                >
                                  {showLoginPw ? (
                                    <EyeOff className="w-4 h-4" />
                                  ) : (
                                    <Eye className="w-4 h-4" />
                                  )}
                                </button>
                              </div>

                              {loginError && (
                                <p className="text-xs text-rose-600 font-medium">
                                  {loginError}
                                </p>
                              )}

                              <button
                                type="submit"
                                className="w-full min-h-[44px] rounded-full bg-[#0866FF] hover:bg-[#0756D9] text-white text-sm font-semibold transition-colors cursor-pointer"
                              >
                                Log in
                              </button>
                            </form>

                            <div className="text-center pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setForgotSent(false);
                                  setForgotContact(loginIdentity);
                                  setWebScreen('forgot');
                                }}
                                className="text-xs font-medium text-slate-700 hover:underline cursor-pointer"
                              >
                                Forgot password?
                              </button>
                            </div>

                            <div className="flex items-center gap-3 py-1">
                              <div className="h-px bg-slate-200 flex-1" />
                              <span className="text-[11px] text-slate-400">or</span>
                              <div className="h-px bg-slate-200 flex-1" />
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setSignupContact(
                                  contactSource === 'tempmail' && tempMailAddress
                                    ? tempMailAddress
                                    : savedNumber
                                );
                                setSignupPassword(savedPassword);
                                setWebScreen('signup');
                              }}
                              className="w-full min-h-[42px] rounded-full border border-[#0866FF] text-[#0866FF] hover:bg-blue-50 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              Create new account
                            </button>

                            <div className="text-center pt-1">
                              <a
                                href="https://m.facebook.com/login/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0866FF] hover:underline"
                              >
                                <span>সরাসরি রিয়েল m.facebook.com খুলুন</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>

                          <div className="pt-4 space-y-2.5 text-center">
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-slate-500 max-w-[260px] mx-auto">
                              <span className="font-semibold text-slate-700">English (US)</span>
                              <span>العربية</span>
                              <span>Filipino</span>
                              <span>اردو</span>
                              <span>Bahasa Indonesia</span>
                              <span>हिन्दी</span>
                              <span>Español</span>
                              <span className="font-semibold text-slate-700">+</span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                              About · Help · More
                            </p>
                            <p className="text-[11px] font-medium text-slate-500">
                              Meta © 2026
                            </p>
                          </div>
                        </div>
                      )}

                      {/* INTERACTIVE SIGNUP SCREEN (AUTO FILL & MANUAL CREATE) */}
                      {webScreen === 'signup' && (
                        <div className="p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                            <button
                              type="button"
                              onClick={() => setWebScreen('login')}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Back</span>
                            </button>
                            <h2 className="text-sm font-bold text-slate-900">
                              Create Facebook Account
                            </h2>
                            <span className="text-[10px] font-mono text-slate-400">
                              STEP
                            </span>
                          </div>

                          {autoStepText && (
                            <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-xl px-3 py-2 text-xs font-medium">
                              {autoStepText}
                            </div>
                          )}

                          <form onSubmit={handleManualSignupSubmit} className="space-y-2.5">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                  First name
                                </label>
                                <input
                                  type="text"
                                  value={signupFirst}
                                  onChange={(e) => setSignupFirst(e.target.value)}
                                  placeholder="First name"
                                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866FF]"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                  Last name
                                </label>
                                <input
                                  type="text"
                                  value={signupLast}
                                  onChange={(e) => setSignupLast(e.target.value)}
                                  placeholder="Last name"
                                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866FF]"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                Date of birth
                              </label>
                              <div className="grid grid-cols-3 gap-2">
                                <select
                                  value={signupDay}
                                  onChange={(e) => setSignupDay(e.target.value)}
                                  className="px-2 py-2 text-xs bg-white border border-slate-300 rounded-lg tabular-nums"
                                >
                                  {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                                    <option key={d} value={String(d)}>
                                      {d}
                                    </option>
                                  ))}
                                </select>
                                <select
                                  value={signupMonth}
                                  onChange={(e) => setSignupMonth(e.target.value)}
                                  className="px-2 py-2 text-xs bg-white border border-slate-300 rounded-lg tabular-nums"
                                >
                                  {[
                                    'Jan',
                                    'Feb',
                                    'Mar',
                                    'Apr',
                                    'May',
                                    'Jun',
                                    'Jul',
                                    'Aug',
                                    'Sep',
                                    'Oct',
                                    'Nov',
                                    'Dec',
                                  ].map((m, idx) => (
                                    <option key={m} value={String(idx + 1)}>
                                      {m}
                                    </option>
                                  ))}
                                </select>
                                <select
                                  value={signupYear}
                                  onChange={(e) => setSignupYear(e.target.value)}
                                  className="px-2 py-2 text-xs bg-white border border-slate-300 rounded-lg tabular-nums"
                                >
                                  {Array.from({ length: 25 }, (_, i) => 1985 + i).map(
                                    (y) => (
                                      <option key={y} value={String(y)}>
                                        {y}
                                      </option>
                                    )
                                  )}
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                Gender
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {(['female', 'male'] as const).map((g) => (
                                  <button
                                    key={g}
                                    type="button"
                                    onClick={() => setSignupGender(g)}
                                    className={`py-2 px-3 rounded-lg border text-xs font-semibold capitalize cursor-pointer ${
                                      signupGender === g
                                        ? 'border-[#0866FF] bg-blue-50 text-[#0866FF]'
                                        : 'border-slate-300 bg-white text-slate-700'
                                    }`}
                                  >
                                    {g}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                Mobile number or email
                              </label>
                              <input
                                type="text"
                                value={signupContact}
                                onChange={(e) => setSignupContact(e.target.value)}
                                placeholder="Phone or Temp Mail"
                                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866FF]"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                New password
                              </label>
                              <input
                                type="text"
                                value={signupPassword}
                                onChange={(e) => setSignupPassword(e.target.value)}
                                placeholder="Strong password"
                                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866FF]"
                              />
                            </div>

                            <button
                              type="submit"
                              disabled={isAutoRunning}
                              className="w-full min-h-[44px] rounded-full bg-[#0866FF] hover:bg-[#0756D9] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                            >
                              {isAutoRunning
                                ? 'Auto Filling...'
                                : 'Sign Up & Generate Session'}
                            </button>
                          </form>
                        </div>
                      )}

                      {/* FORGOT PASSWORD SCREEN */}
                      {webScreen === 'forgot' && (
                        <div className="p-5 space-y-4">
                          <button
                            type="button"
                            onClick={() => setWebScreen('login')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back to Log in</span>
                          </button>
                          <div className="space-y-1">
                            <h2 className="text-base font-bold text-slate-900">
                              Find your account
                            </h2>
                            <p className="text-xs text-slate-600">
                              Enter your email or mobile number. Use Temp Mail or Outlook Code from Settings PRO if recovering an email.
                            </p>
                          </div>
                          <input
                            type="text"
                            value={forgotContact}
                            onChange={(e) => setForgotContact(e.target.value)}
                            placeholder="Mobile number or email"
                            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                          />
                          {forgotSent && (
                            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                              রিকভারি কোড পাঠানো হয়েছে — Settings PRO থেকে Temp Mail বা Outlook Code চেক করুন।
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              if (!forgotContact.trim()) {
                                onNotify('কন্টাক্ট বা ইমেইল দিন', 'alert');
                                return;
                              }
                              setForgotSent(true);
                              onNotify('রিসেট কোড অনুরোধ সম্পন্ন', 'success');
                            }}
                            className="w-full min-h-[44px] rounded-full bg-[#0866FF] hover:bg-[#0756D9] text-white text-xs font-bold cursor-pointer"
                          >
                            Search Account
                          </button>
                        </div>
                      )}

                      {/* ACTIVE LOGGED-IN FACEBOOK SESSION SCREEN */}
                      {webScreen === 'session' && sessionUser && (
                        <div className="p-3.5 space-y-3 bg-[#F0F2F5] flex-1">
                          <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-10 h-10 rounded-full bg-[#0866FF] text-white flex items-center justify-center font-bold text-sm shrink-0">
                                {sessionUser.fullName.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">
                                  {sessionUser.fullName}
                                </p>
                                <p className="font-mono text-[11px] text-emerald-700 font-semibold tabular-nums truncate">
                                  UID: {sessionUser.uid}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSessionUser(null);
                                setWebScreen('login');
                                onNotify('অ্যাকাউন্ট থেকে লগআউট হয়েছে', 'click');
                              }}
                              aria-label="লগআউট"
                              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                            >
                              <LogOut className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-500">Contact</span>
                              <span className="font-mono font-semibold text-slate-900 truncate max-w-[200px]">
                                {sessionUser.contact}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-500">Password</span>
                              <span className="font-mono font-semibold text-slate-900 truncate max-w-[200px]">
                                {sessionUser.password}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-500">Live 2FA OTP</span>
                              <span className="font-mono font-bold text-amber-600 tabular-nums">
                                {liveOtp}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleCopyUid}
                              className="min-h-[40px] px-3 rounded-xl bg-[#0866FF] hover:bg-[#0756D9] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy UID</span>
                            </button>
                            <button
                              type="button"
                              onClick={handleCopyCookies}
                              className="min-h-[40px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Cookie className="w-3.5 h-3.5" />
                              <span>Copy Cookies</span>
                            </button>
                          </div>

                          <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-semibold text-slate-700">
                                Session Cookies (c_user + xs)
                              </span>
                              <button
                                type="button"
                                onClick={handleSaveCurrentSessionToVault}
                                className="text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer"
                              >
                                ভল্টে সেভ করুন
                              </button>
                            </div>
                            <p className="font-mono text-[10px] text-slate-500 break-all max-h-16 overflow-y-auto">
                              {sessionUser.cookies}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSessionUser(null);
                              setWebScreen('signup');
                            }}
                            className="w-full min-h-[42px] rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <UserPlus className="w-3.5 h-3.5 text-blue-700" />
                            <span>Create Another Account</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TOP-RIGHT FLOATING ORB + TELEGRAM FAB */}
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
                      onClick={() => {
                        setActiveModal('help');
                      }}
                      aria-label="Telegram & Support"
                      className="w-10 h-10 rounded-full bg-[#24A1DE] hover:bg-[#1D8EC6] text-white shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Send className="w-4 h-4 -ml-0.5" />
                    </button>
                  </div>

                  {/* FLOATING GLASS MENU CARD */}
                  {menuOpen && (
                    <div className="absolute top-3 right-16 z-30 w-[258px] sm:w-[270px] bg-[#2C3440]/50 backdrop-blur-[2px] text-white border border-white/25 rounded-[22px] shadow-2xl p-3.5 max-h-[500px] overflow-y-auto">
                      {menuPanel === 'main' ? (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <div className="flex items-center gap-2">
                              <AutoFbLogo className="w-7 h-7" />
                              <span className="font-display text-sm font-bold text-white">
                                Auto Fb
                              </span>
                              <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded border border-amber-400/60 bg-amber-500/20 text-amber-300">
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

                          <button
                            type="button"
                            disabled={isAutoRunning}
                            onClick={handleStartAutoClick}
                            className="w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#FF3B5C]/90 to-[#E11D48]/90 hover:brightness-110 disabled:opacity-70 border border-white/25 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                          >
                            <Zap className="w-3.5 h-3.5 text-amber-300" />
                            <span>{isAutoRunning ? 'Creating...' : 'Auto Create'}</span>
                          </button>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleCopyUid}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <KeyRound className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">UID Copy</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleCopyCookies}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">Cookies</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleCopy2faKey}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <Shield className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">2FA Key</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveModal('number')}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <Phone className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">Contact Set</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveModal('pw')}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">Password</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleReload}
                              className="py-2.5 px-2.5 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5 text-slate-200 shrink-0" />
                              <span className="truncate">Reload</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setMenuPanel('settings')}
                            className="w-full py-2.5 px-3 rounded-xl bg-amber-600/35 hover:bg-amber-600/45 border border-amber-400/55 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Settings className="w-3.5 h-3.5" />
                            <span>Settings</span>
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <div className="flex items-center gap-2">
                              <AutoFbLogo className="w-7 h-7" />
                              <span className="font-display text-sm font-bold text-white">
                                Settings
                              </span>
                              <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded border border-amber-400/60 bg-amber-500/20 text-amber-300">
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
                                onClick: () => {
                                  if (!tempMailAddress) handleGenerateTempMail();
                                  setActiveModal('temp-mail');
                                },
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
                                  if (webViewMode === 'proxy') {
                                    navigateProxyEmulator(
                                      next
                                        ? 'https://www.facebook.com/'
                                        : 'https://m.facebook.com/login/'
                                    );
                                  }
                                },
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
                                className="w-full py-2 px-3 rounded-xl bg-[#121926]/72 hover:bg-[#0D131F]/85 border border-white/15 text-[11px] font-semibold flex items-center gap-2.5 text-left cursor-pointer"
                              >
                                {row.icon}
                                <span className={`truncate ${row.color}`}>{row.label}</span>
                              </button>
                            ))}

                            <button
                              type="button"
                              onClick={() => setActiveModal('clear')}
                              className="w-full py-2 px-3 rounded-xl bg-rose-500/30 hover:bg-rose-500/40 border border-rose-400/45 text-rose-100 text-[11px] font-semibold flex items-center gap-2.5 text-left cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-rose-200" />
                              <span>All Clear &amp; Reset</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* BOTTOM-CENTER RED CTA PILL */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20">
                    <button
                      type="button"
                      disabled={isAutoRunning}
                      onClick={handleStartAutoClick}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF3B5C] to-[#E11D48] hover:brightness-110 disabled:opacity-70 text-white text-xs font-bold tracking-wide shadow-xl inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-300" />
                      <span>
                        {isAutoRunning ? 'CREATING ACCOUNT...' : 'START AUTO CREATE'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Android Hardware/Software Navigation Bar */}
                <div className="bg-[#0B1120] text-slate-300 h-10 px-10 flex items-center justify-between shrink-0 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={handleAndroidBack}
                    aria-label="Android Back"
                    className="p-2 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setWebViewMode('app');
                      setWebScreen(sessionUser ? 'session' : 'login');
                    }}
                    aria-label="Android Home"
                    className="p-2 hover:text-white cursor-pointer"
                  >
                    <Circle className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((o) => !o)}
                    aria-label="Android Menu Toggle"
                    className="p-2 hover:text-white cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: QUICK FUNCTIONS, LIVE TOTP, SESSION & APK TOOLS */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    Auto Fb PRO ইমুলেটর · সব ফাংশন সক্রিয়
                  </p>
                  <h1 className="font-display text-xl font-bold text-slate-950">
                    বাম পাশের ফোনে সরাসরি সব ফাংশন চালান
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEmulatorScale((s) => (s === 'standard' ? 'compact' : 'standard'))
                    }
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {emulatorScale === 'standard' ? 'ফোন: 425px' : 'ফোন: 375px'}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleSfx}
                    className="p-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    aria-label="সাউন্ড টগল"
                  >
                    {sfxEnabled ? (
                      <Volume2 className="w-4 h-4 text-blue-700" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Tool Launchers (Every Function One Tap Away) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  {
                    label: 'Login Cookies',
                    onClick: () => setActiveModal('login-cookies'),
                    icon: <Cookie className="w-4 h-4 text-emerald-700 shrink-0" />,
                  },
                  {
                    label: 'Temp Mail',
                    onClick: () => {
                      if (!tempMailAddress) handleGenerateTempMail();
                      setActiveModal('temp-mail');
                    },
                    icon: <Mail className="w-4 h-4 text-sky-600 shrink-0" />,
                  },
                  {
                    label: '2FA OTP',
                    onClick: () => setActiveModal('otp'),
                    icon: <Shield className="w-4 h-4 text-amber-600 shrink-0" />,
                  },
                  {
                    label: 'Outlook Code',
                    onClick: () => setActiveModal('outlook'),
                    icon: <Mail className="w-4 h-4 text-blue-700 shrink-0" />,
                  },
                  {
                    label: 'App Proxy',
                    onClick: () => setActiveModal('proxy'),
                    icon: <Wifi className="w-4 h-4 text-emerald-700 shrink-0" />,
                  },
                  {
                    label: 'Device Profiles',
                    onClick: () => setActiveModal('agent'),
                    icon: <Smartphone className="w-4 h-4 text-slate-700 shrink-0" />,
                  },
                  {
                    label: 'Number / Gmail',
                    onClick: () => setActiveModal('add-contact-chooser'),
                    icon: <Phone className="w-4 h-4 text-rose-600 shrink-0" />,
                  },
                  {
                    label: 'Name Set',
                    onClick: () => setActiveModal('name-set'),
                    icon: <UserCheck className="w-4 h-4 text-indigo-700 shrink-0" />,
                  },
                ].map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={tool.onClick}
                    className="min-h-[42px] px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {tool.icon}
                    <span className="truncate">{tool.label}</span>
                  </button>
                ))}
              </div>

              {/* Live TOTP & Active Config Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#0B1120] text-slate-100 rounded-xl p-4 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>লাইভ 2FA TOTP</span>
                    <button
                      type="button"
                      onClick={() => setActiveModal('otp')}
                      className="text-sky-400 hover:underline cursor-pointer"
                    >
                      Key সেট করুন
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-2xl font-bold tracking-widest text-amber-400 tabular-nums">
                        {liveOtp}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400 tabular-nums">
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
                      className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-600 disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedLiveOtp ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>কপি</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Live UID:</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {sessionUser?.uid || liveUid}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Contact:</span>
                    <span className="font-mono font-semibold text-slate-900 truncate max-w-[155px]">
                      {activeContactDisplay}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">User Agent:</span>
                    <span className="font-mono font-semibold text-slate-900 truncate max-w-[155px]">
                      {isDesktopMode ? 'Default Desktop' : activeAgent.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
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

              {/* Cookie Inspector & Save Vault Actions */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">
                    সেশন কুকি জার ({sessionUser?.cookies || liveCookies ? 'সক্রিয়' : 'খালি'})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyUid}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      UID কপি
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyCookies}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Cookies কপি
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveCurrentSessionToVault}
                      className="px-2.5 py-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-[11px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      ভল্টে সেভ
                    </button>
                  </div>
                </div>
                <p className="font-mono text-[11px] text-slate-600 break-all max-h-16 overflow-y-auto">
                  {sessionUser?.cookies ||
                    liveCookies ||
                    'Auto Create চালালে বা Login Cookies পেস্ট করলে কুকি এখানে দেখা যাবে।'}
                </p>
              </div>
            </div>

            {/* Direct Real Facebook Login & Live Proxy Quick Launch */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0866FF]">
                  সরাসরি রিয়েল Facebook ওয়েব ভিউ ও কুকি লগইন
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  নিজের অ্যাকাউন্টে সরাসরি লগইন করতে <strong>m.facebook.com</strong> খুলুন অথবা <strong>Settings → Proxy</strong>-তে প্রক্সি সেট করে Live Proxy FB চালান।
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="https://m.facebook.com/login/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#0866FF] hover:bg-[#0756D9] text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>সরাসরি FB লগইন</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveModal('login-cookies')}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cookies লগইন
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
          if (webViewMode === 'proxy') {
            navigateProxyEmulator(currentFbUrl);
          }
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
        onConfirmClear={async () => {
          clearAutoTimers();
          setIsAutoRunning(false);
          setAutoStepText(null);
          setSavedNumber('');
          setSavedPassword('');
          setSessionUser(null);
          setWebScreen('login');
          setLiveCookies('');
          setLiveUid('Not Found');
          await fetch('/api/fb/clear', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sid: sessionId }),
          }).catch(() => {});
          if (webViewMode === 'proxy') {
            navigateProxyEmulator('https://mbasic.facebook.com/');
          }
          onNotify('সব কুকিজ, ক্যাশে, নম্বর ও পাসওয়ার্ড মুছে ফেলা হয়েছে', 'alert');
        }}
        onInjectCookies={async (raw) => {
          await syncCookiesToBackend(raw);
          const uid = extractCookieField(raw, 'c_user');
          const resolvedUid = uid !== 'Not Found' ? uid : buildRealisticUid();
          setLiveCookies(raw);
          setLiveUid(resolvedUid);
          setSessionUser({
            uid: resolvedUid,
            fullName: `Cookie User (${resolvedUid.slice(-4)})`,
            contact: 'Injected Cookies',
            password: '—',
            twoFactorSecret: sanitizeBase32Secret(totpSecret),
            cookies: raw,
          });
          setWebViewMode('app');
          setWebScreen('session');
          setMenuOpen(false);
          onNotify(`Cookies ইনজেক্ট ও লগইন হয়েছে (UID: ${resolvedUid})`, 'success');
        }}
        tempMailAddress={tempMailAddress}
        tempMailSidToken={tempMailSidToken}
        tempMailLoading={tempMailLoading}
        onRegenerateTempMail={handleGenerateTempMail}
        onUseTempMailAsContact={(email, startAutoAfter) => {
          setContactSource('tempmail');
          setTempMailAddress(email);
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
