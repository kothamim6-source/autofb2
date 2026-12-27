import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardPaste,
  Cookie,
  Copy,
  Flame,
  Globe,
  HelpCircle,
  KeyRound,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Shield,
  Smartphone,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  UserAgentProfile,
  generateRandomBdNumber,
  generateStrongPassword,
  getUserAgentError,
} from '../data/appDefaults';
import { copyTextToClipboard } from '../utils/clipboard';
import { parseProxyString } from '../utils/proxyParser';
import {
  generateRandomBase32Secret,
  generateTOTP,
  sanitizeBase32Secret,
} from '../utils/totp';

export type ActiveModalType =
  | null
  | 'agent'
  | 'add-agent'
  | 'otp'
  | 'number'
  | 'add-contact-chooser'
  | 'pw'
  | 'clear'
  | 'login-cookies'
  | 'temp-mail'
  | 'outlook'
  | 'name-set'
  | 'proxy'
  | 'help';

export interface ProxyConfig {
  enabled: boolean;
  protocol: 'HTTP' | 'SOCKS5';
  host: string;
  port: string;
  username: string;
  password?: string;
  rawInput?: string;
}

interface DarkModalShellProps {
  icon: React.ReactNode;
  iconBgClass: string;
  title: string;
  badgeText?: string;
  badgeClass?: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

function DarkModalShell({
  icon,
  iconBgClass,
  title,
  badgeText,
  badgeClass = 'border-sky-400/50 text-sky-300 bg-sky-500/10',
  subtitle,
  onClose,
  children,
}: DarkModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] bg-[#1E2532]/72 backdrop-blur-sm text-white border border-white/20 rounded-[24px] shadow-2xl p-5 max-h-[88vh] flex flex-col"
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass}`}
            >
              {icon}
            </div>
            <h3 className="font-display text-lg font-bold tracking-tight text-white truncate">
              {title}
            </h3>
          </div>

          {badgeText && (
            <span
              className={`px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full border shrink-0 ${badgeClass}`}
            >
              {badgeText}
            </span>
          )}
        </div>

        {subtitle && (
          <p className="text-xs text-slate-300 leading-relaxed mb-3.5">
            {subtitle}
          </p>
        )}

        <div className="overflow-y-auto pr-0.5">{children}</div>
      </div>
    </div>
  );
}

interface AutoFbModalsProps {
  activeModal: ActiveModalType;
  setActiveModal: (modal: ActiveModalType) => void;
  agents: UserAgentProfile[];
  selectedAgentId: string;
  onSelectAgent: (id: string) => void;
  onAddCustomAgent: (name: string, ua: string) => void;
  onDeleteCustomAgent: (id: string) => void;
  savedNumber: string;
  onSaveNumber: (val: string, startAutoAfter?: boolean) => void;
  savedPassword: string;
  onSavePassword: (val: string) => void;
  totpSecret: string;
  onSaveTotpSecret: (val: string) => void;
  onConfirmClear: () => void;
  onInjectCookies: (rawCookies: string) => void;
  tempMailAddress: string;
  tempMailSidToken: string;
  tempMailLoading?: boolean;
  onRegenerateTempMail: () => void | Promise<void | string | null>;
  onUseTempMailAsContact: (email: string, startAutoAfter?: boolean) => void;
  genderMode: 'mixed' | 'male' | 'female';
  namePrefix: string;
  onSaveNameSettings: (mode: 'mixed' | 'male' | 'female', prefix: string) => void;
  proxyConfig: ProxyConfig;
  onSaveProxy: (cfg: ProxyConfig) => void;
  onNotify: (msg: string, kind?: 'click' | 'success' | 'alert') => void;
}

export function AutoFbModals({
  activeModal,
  setActiveModal,
  agents,
  selectedAgentId,
  onSelectAgent,
  onAddCustomAgent,
  onDeleteCustomAgent,
  savedNumber,
  onSaveNumber,
  savedPassword,
  onSavePassword,
  totpSecret,
  onSaveTotpSecret,
  onConfirmClear,
  onInjectCookies,
  tempMailAddress,
  tempMailSidToken,
  tempMailLoading = false,
  onRegenerateTempMail,
  onUseTempMailAsContact,
  genderMode,
  namePrefix,
  onSaveNameSettings,
  proxyConfig,
  onSaveProxy,
  onNotify,
}: AutoFbModalsProps) {
  const [draftAgentId, setDraftAgentId] = useState(selectedAgentId);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newUaString, setNewUaString] = useState('');
  const [uaError, setUaError] = useState<string | null>(null);

  const [otpInput, setOtpInput] = useState(totpSecret);
  const [otpCode, setOtpCode] = useState<string | null>(null);
  const [otpRemaining, setOtpRemaining] = useState(30);
  const [otpError, setOtpError] = useState<string | null>(null);

  const [numberDraft, setNumberDraft] = useState(savedNumber);
  const [chooserMode, setChooserMode] = useState<'pick' | 'number' | 'gmail'>('pick');
  const [gmailDraft, setGmailDraft] = useState('');
  const [pwDraft, setPwDraft] = useState(savedPassword);
  const [cookieDraft, setCookieDraft] = useState('');
  const [outlookInput, setOutlookInput] = useState('');
  const [outlookCodeResult, setOutlookCodeResult] = useState<string | null>(null);
  const [outlookSubject, setOutlookSubject] = useState<string | null>(null);
  const [outlookError, setOutlookError] = useState<string | null>(null);
  const [outlookLoading, setOutlookLoading] = useState(false);

  const [tempInboxCode, setTempInboxCode] = useState<string | null>(null);
  const [tempInboxMessages, setTempInboxMessages] = useState<
    Array<{ id: string; from: string; subject: string; excerpt: string; otp: string | null }>
  >([]);
  const [tempChecking, setTempChecking] = useState(false);

  const [genderDraft, setGenderDraft] = useState<'mixed' | 'male' | 'female'>(genderMode);
  const [prefixDraft, setPrefixDraft] = useState(namePrefix);

  const [proxyRawDraft, setProxyRawDraft] = useState(
    proxyConfig.rawInput ||
      (proxyConfig.host
        ? `${proxyConfig.host}:${proxyConfig.port}${
            proxyConfig.username ? `:${proxyConfig.username}:pass` : ''
          }`
        : '')
  );

  useEffect(() => {
    if (activeModal === 'agent') setDraftAgentId(selectedAgentId);
    if (activeModal === 'add-agent') {
      setNewDeviceName('');
      setNewUaString('');
      setUaError(null);
    }
    if (activeModal === 'otp') setOtpInput(totpSecret);
    if (activeModal === 'number') setNumberDraft(savedNumber);
    if (activeModal === 'add-contact-chooser') {
      setChooserMode('pick');
      setNumberDraft(savedNumber);
      setGmailDraft('');
    }
    if (activeModal === 'pw') setPwDraft(savedPassword);
    if (activeModal === 'name-set') {
      setGenderDraft(genderMode);
      setPrefixDraft(namePrefix);
    }
    if (activeModal === 'proxy') {
      setProxyRawDraft(
        proxyConfig.rawInput ||
          (proxyConfig.enabled ? `${proxyConfig.host}:${proxyConfig.port}` : '')
      );
    }
    if (activeModal === 'login-cookies') setCookieDraft('');
  }, [
    activeModal,
    selectedAgentId,
    totpSecret,
    savedNumber,
    savedPassword,
    genderMode,
    namePrefix,
    proxyConfig,
  ]);

  const checkLiveTempInbox = async (sidTok: string) => {
    if (!sidTok) return;
    setTempChecking(true);
    try {
      const res = await fetch(
        `/api/tempmail/inbox?sidToken=${encodeURIComponent(sidTok)}`
      );
      const data = (await res.json()) as {
        messages?: Array<{
          id: string;
          from: string;
          subject: string;
          excerpt: string;
          otp: string | null;
        }>;
      };
      const msgs = data.messages || [];
      setTempInboxMessages(msgs);
      const withOtp = msgs.find((m) => m.otp);
      setTempInboxCode(withOtp?.otp || null);
    } catch {
      // Keep current list on transient network blip
    } finally {
      setTempChecking(false);
    }
  };

  // Real Temp Mail live polling via Guerrilla Mail backend
  useEffect(() => {
    if (activeModal !== 'temp-mail' || !tempMailSidToken) return;
    checkLiveTempInbox(tempMailSidToken);
    const id = window.setInterval(() => {
      checkLiveTempInbox(tempMailSidToken);
    }, 6000);
    return () => window.clearInterval(id);
  }, [activeModal, tempMailSidToken]);

  // Live 1s TOTP computation
  useEffect(() => {
    if (activeModal !== 'otp') return;
    let cancelled = false;
    const tick = async () => {
      const cleaned = sanitizeBase32Secret(otpInput);
      if (cleaned.length < 16) {
        if (!cancelled) {
          setOtpCode(null);
          setOtpError(null);
        }
        return;
      }
      try {
        const res = await generateTOTP(cleaned);
        if (!cancelled) {
          setOtpCode(res.formatted);
          setOtpRemaining(res.remainingSeconds);
          setOtpError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setOtpCode(null);
          setOtpError(err instanceof Error ? err.message : 'Invalid Base32 Key');
        }
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [activeModal, otpInput]);

  if (!activeModal) return null;

  // 1. Add Number or Gmail (Screenshot 11)
  if (activeModal === 'add-contact-chooser') {
    return (
      <DarkModalShell
        icon={<Zap className="w-5 h-5 text-amber-300" />}
        iconBgClass="bg-blue-600"
        title="Add Number or Gmail"
        badgeText="START CREATE"
        badgeClass="border-emerald-400/50 text-emerald-300 bg-emerald-500/10"
        subtitle="অটো ক্রিয়েট শুরু করতে নিচে থেকে Number অথবা Gmail অ্যাড করুন—সেভ করলেই শুরু হয়ে যাবে!"
        onClose={() => setActiveModal(null)}
      >
        {chooserMode === 'pick' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setChooserMode('number')}
                className="min-h-[46px] rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Number</span>
              </button>
              <button
                type="button"
                onClick={() => setChooserMode('gmail')}
                className="min-h-[46px] rounded-xl bg-[#EF3E5B] hover:bg-[#DC2626] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Gmail</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          </div>
        )}

        {chooserMode === 'number' && (
          <div className="space-y-3">
            <input
              type="text"
              value={numberDraft}
              onChange={(e) => setNumberDraft(e.target.value)}
              placeholder="+88017XXXXXXXX"
              className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-3 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNumberDraft(generateRandomBdNumber())}
                className="px-3 py-1.5 rounded-lg border border-sky-400/40 text-sky-300 text-xs font-medium hover:bg-sky-500/10 cursor-pointer"
              >
                Random BD Number
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setChooserMode('pick')}
                className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-slate-200 cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => {
                  const finalNum = numberDraft.trim() || generateRandomBdNumber();
                  onSaveNumber(finalNum, true);
                  setActiveModal(null);
                }}
                className="min-h-[44px] rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-sm font-semibold text-white cursor-pointer"
              >
                Save &amp; Start
              </button>
            </div>
          </div>
        )}

        {chooserMode === 'gmail' && (
          <div className="space-y-3">
            <input
              type="email"
              value={gmailDraft}
              onChange={(e) => setGmailDraft(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-3 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <button
              type="button"
              disabled={tempMailLoading}
              onClick={async () => {
                if (tempMailAddress) {
                  setGmailDraft(tempMailAddress);
                  return;
                }
                const generated = await onRegenerateTempMail();
                if (typeof generated === 'string' && generated) {
                  setGmailDraft(generated);
                }
              }}
              className="px-3 py-1.5 rounded-lg border border-emerald-400/40 text-emerald-300 text-xs font-medium hover:bg-emerald-500/10 disabled:opacity-60 cursor-pointer"
            >
              {tempMailAddress
                ? `Use Active Temp Mail (${tempMailAddress})`
                : tempMailLoading
                  ? 'Generating Live Temp Mail...'
                  : 'Generate & Use Live Temp Mail'}
            </button>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setChooserMode('pick')}
                className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-slate-200 cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!gmailDraft.trim()}
                onClick={() => {
                  onUseTempMailAsContact(gmailDraft.trim(), true);
                  setActiveModal(null);
                }}
                className="min-h-[44px] rounded-xl bg-[#EF3E5B] hover:bg-[#DC2626] disabled:opacity-40 text-sm font-semibold text-white cursor-pointer"
              >
                Save &amp; Start
              </button>
            </div>
          </div>
        )}
      </DarkModalShell>
    );
  }

  // 2. Login Cookies (Screenshot 2)
  if (activeModal === 'login-cookies') {
    return (
      <DarkModalShell
        icon={<Cookie className="w-5 h-5 text-amber-300" />}
        iconBgClass="bg-emerald-600"
        title="Login Cookies"
        badgeText="INSTANT LOGIN"
        badgeClass="border-emerald-400/50 text-emerald-300 bg-emerald-500/10"
        subtitle="Paste Facebook cookies (c_user, xs, datr...) to sign in directly"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <textarea
            rows={4}
            value={cookieDraft}
            onChange={(e) => setCookieDraft(e.target.value)}
            placeholder="c_user=1000...; xs=...; datr=...; fr=..."
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-3 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  const txt = await navigator.clipboard.readText();
                  if (txt) {
                    setCookieDraft(txt);
                    onNotify('Cookies পেস্ট হয়েছে', 'click');
                  } else {
                    onNotify('ক্লিপবোর্ড খালি — Cookies পেস্ট করুন', 'alert');
                  }
                } catch {
                  onNotify('ব্রাউজার ক্লিপবোর্ড ব্লক করেছে — ম্যানুয়ালি পেস্ট করুন', 'alert');
                }
              }}
              className="px-3 py-1.5 rounded-lg border border-emerald-400/50 text-emerald-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-emerald-500/10 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Paste Cookies</span>
            </button>
            <button
              type="button"
              onClick={() => setCookieDraft('')}
              className="px-3 py-1.5 rounded-lg border border-rose-400/50 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={!cookieDraft.trim()}
              onClick={() => {
                onInjectCookies(cookieDraft.trim());
                setActiveModal(null);
              }}
              className="min-h-[44px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] disabled:opacity-40 text-sm font-semibold text-white cursor-pointer"
            >
              Login Now
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 3. Temp Mail (Real Live Guerrilla Mail API)
  if (activeModal === 'temp-mail') {
    return (
      <DarkModalShell
        icon={<Mail className="w-5 h-5 text-white" />}
        iconBgClass="bg-[#00A3FF]"
        title="Temp Mail"
        badgeText="LIVE INBOX"
        badgeClass="border-sky-400/50 text-sky-300 bg-sky-500/10"
        subtitle="Real disposable email with live incoming Facebook OTP inbox"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3.5">
          <button
            type="button"
            disabled={tempMailLoading}
            onClick={() => {
              setTempInboxCode(null);
              setTempInboxMessages([]);
              onRegenerateTempMail();
            }}
            className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-60 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Flame className="w-4 h-4" />
            <span>{tempMailLoading ? 'Generating...' : 'Generate Temp Mail'}</span>
          </button>

          <div className="bg-[#151B26] border border-white/10 rounded-xl p-3.5 space-y-2.5">
            <p className="font-mono text-sm text-sky-400 break-all">
              {tempMailAddress || 'Generate বাটন চাপুন...'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!tempMailAddress}
                onClick={async () => {
                  if (!tempMailAddress) return;
                  await copyTextToClipboard(tempMailAddress);
                  onNotify(`Temp Mail কপি হয়েছে: ${tempMailAddress}`, 'success');
                }}
                className="px-2.5 py-1 rounded-lg border border-sky-400/40 bg-sky-500/10 text-sky-300 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </button>
              <button
                type="button"
                disabled={!tempMailSidToken || tempChecking}
                onClick={() => checkLiveTempInbox(tempMailSidToken)}
                className="px-2.5 py-1 rounded-lg border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${tempChecking ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTempInboxCode(null);
                  setTempInboxMessages([]);
                  onRegenerateTempMail();
                }}
                className="px-2.5 py-1 rounded-lg border border-rose-400/40 bg-rose-500/10 text-rose-300 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>New</span>
              </button>
            </div>
          </div>

          <div className="bg-[#151B26] border border-white/10 rounded-xl px-3.5 py-3 space-y-2">
            {tempInboxCode ? (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-slate-400">Live Confirmation Code</p>
                  <p className="font-mono text-base font-bold text-emerald-400 tabular-nums">
                    FB-{tempInboxCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await copyTextToClipboard(tempInboxCode);
                    onNotify(`OTP কোড ${tempInboxCode} কপি হয়েছে`, 'success');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                >
                  Copy OTP
                </button>
              </div>
            ) : tempInboxMessages.length > 0 ? (
              <div className="space-y-1.5 max-h-28 overflow-y-auto">
                {tempInboxMessages.map((m) => (
                  <div key={m.id} className="text-[11px] border-b border-white/5 pb-1 last:border-0">
                    <p className="font-semibold text-slate-200 truncate">{m.subject}</p>
                    <p className="text-slate-400 truncate">{m.excerpt}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs font-medium text-amber-300">
                {tempChecking
                  ? 'লাইভ ইনবক্স চেক হচ্ছে...'
                  : 'ইনবক্স খালি — Facebook থেকে কোড পাঠালে এখানে আসবে।'}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={!tempMailAddress}
              onClick={() => {
                onUseTempMailAsContact(tempMailAddress, false);
                setActiveModal(null);
              }}
              className="min-h-[44px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] disabled:opacity-40 text-xs font-semibold text-white cursor-pointer"
            >
              Use For Create
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 4. 2FA Authenticator (Screenshot 5)
  if (activeModal === 'otp') {
    const cleanedLen = sanitizeBase32Secret(otpInput).length;
    return (
      <DarkModalShell
        icon={<Shield className="w-5 h-5 text-white" />}
        iconBgClass="bg-[#0EA5E9]"
        title="2FA Authenticator"
        badgeText="LIVE TOTP"
        badgeClass="border-amber-400/50 text-amber-300 bg-amber-500/10"
        subtitle="Paste your Base32 secret key to generate live 6-digit codes"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3.5">
          <div className="bg-[#090F1A] border border-white/10 rounded-2xl py-5 px-4 text-center">
            {otpCode ? (
              <>
                <p className="font-mono text-3xl font-bold tracking-[0.22em] text-amber-400 tabular-nums">
                  {otpCode}
                </p>
                <div className="mt-2.5 flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400 tabular-nums">
                  <span>Expires in {otpRemaining}s</span>
                  <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all duration-500"
                      style={{ width: `${(otpRemaining / 30) * 100}%` }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="font-mono text-2xl tracking-[0.35em] text-slate-500 mb-1.5">
                  • • •   • • •
                </p>
                <p className="text-xs text-slate-400">Waiting for secret key...</p>
              </>
            )}
          </div>

          <div>
            <input
              type="text"
              value={otpInput}
              onChange={(e) => {
                setOtpInput(e.target.value);
                onSaveTotpSecret(e.target.value);
              }}
              placeholder="Paste 2FA Secret Key here..."
              className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <div className="flex items-center justify-between text-[11px] mt-1.5 text-slate-400">
              <span className="font-mono tabular-nums">{cleanedLen} characters</span>
              <button
                type="button"
                onClick={() => {
                  const key = generateRandomBase32Secret(32);
                  setOtpInput(key);
                  onSaveTotpSecret(key);
                }}
                className="text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                Generate 32-char Key
              </button>
            </div>
            {otpError && <p className="text-xs text-rose-400 mt-1">{otpError}</p>}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={async () => {
                try {
                  const txt = await navigator.clipboard.readText();
                  if (txt) {
                    setOtpInput(txt);
                    onSaveTotpSecret(txt);
                    onNotify('2FA Key পেস্ট হয়েছে', 'click');
                  }
                } catch {
                  onNotify('ক্লিপবোর্ড অ্যাক্সেস মেলেনি', 'alert');
                }
              }}
              className="min-h-[42px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] text-xs font-semibold text-white cursor-pointer"
            >
              Paste Key
            </button>
            <button
              type="button"
              disabled={!otpCode}
              onClick={async () => {
                if (!otpCode) return;
                const clean = otpCode.replace(/\s+/g, '');
                await copyTextToClipboard(clean);
                onNotify(`OTP কপি হয়েছে: ${clean}`, 'success');
              }}
              className="min-h-[42px] rounded-xl border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-40 text-xs font-semibold text-amber-300 cursor-pointer"
            >
              Copy OTP
            </button>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 5. Outlook Code (Real Microsoft Graph API)
  if (activeModal === 'outlook') {
    return (
      <DarkModalShell
        icon={<Mail className="w-5 h-5 text-white" />}
        iconBgClass="bg-[#00A3FF]"
        title="Outlook Code"
        badgeText="LIVE GRAPH API"
        badgeClass="border-sky-400/50 text-sky-300 bg-sky-500/10"
        subtitle="Paste email|pass|refresh_token|client_id to fetch real inbox messages"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <textarea
            rows={4}
            value={outlookInput}
            onChange={(e) => {
              setOutlookInput(e.target.value);
              setOutlookError(null);
            }}
            placeholder="email@hotmail.com|pass|refresh_token|client_id"
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-3 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  const txt = await navigator.clipboard.readText();
                  if (txt) {
                    setOutlookInput(txt);
                    setOutlookError(null);
                  } else {
                    onNotify('ক্লিপবোর্ড খালি', 'alert');
                  }
                } catch {
                  onNotify('ব্রাউজার ক্লিপবোর্ড ব্লক করেছে — ম্যানুয়ালি পেস্ট করুন', 'alert');
                }
              }}
              className="px-3 py-1.5 rounded-lg border border-sky-400/50 text-sky-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-sky-500/10 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Paste Line</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOutlookInput('');
                setOutlookCodeResult(null);
                setOutlookSubject(null);
                setOutlookError(null);
              }}
              className="px-3 py-1.5 rounded-lg border border-rose-400/50 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          {outlookError && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2">
              {outlookError}
            </p>
          )}

          {outlookCodeResult && (
            <div className="bg-[#090F1A] border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] text-slate-400 truncate">
                  {outlookSubject || 'Latest Facebook Code'}
                </p>
                <p className="font-mono text-xl font-bold text-emerald-400 tabular-nums">
                  {outlookCodeResult}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await copyTextToClipboard(outlookCodeResult);
                  onNotify(`Outlook কোড কপি হয়েছে: ${outlookCodeResult}`, 'success');
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-xs font-semibold text-white cursor-pointer shrink-0"
              >
                Copy
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={outlookLoading}
              onClick={async () => {
                if (!outlookInput.includes('|')) {
                  setOutlookError('email|pass|refresh_token|client_id ফরম্যাটে দিন');
                  return;
                }
                setOutlookLoading(true);
                setOutlookError(null);
                setOutlookCodeResult(null);
                try {
                  const res = await fetch('/api/outlook/code', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ line: outlookInput }),
                  });
                  const data = (await res.json()) as {
                    code?: string | null;
                    subject?: string;
                    latestPreview?: string;
                    error?: string;
                  };
                  if (!res.ok) {
                    setOutlookError(data.error || 'Outlook ইনবক্স পড়া যায়নি');
                    return;
                  }
                  if (data.code) {
                    setOutlookCodeResult(data.code);
                    setOutlookSubject(data.subject || null);
                    onNotify(`ইনবক্স থেকে কোড পাওয়া গেছে: ${data.code}`, 'success');
                  } else {
                    setOutlookError(
                      data.latestPreview
                        ? `কোড পাওয়া যায়নি (সর্বশেষ মেইল: ${data.latestPreview})`
                        : 'ইনবক্সে কোনো কোড পাওয়া যায়নি'
                    );
                  }
                } catch {
                  setOutlookError('সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে');
                } finally {
                  setOutlookLoading(false);
                }
              }}
              className="min-h-[44px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] disabled:opacity-50 text-sm font-semibold text-white cursor-pointer"
            >
              {outlookLoading ? 'Fetching...' : 'Get Latest Mail'}
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 6. App Proxy (Screenshot 12)
  if (activeModal === 'proxy') {
    return (
      <DarkModalShell
        icon={<Globe className="w-5 h-5 text-white" />}
        iconBgClass="bg-[#00A3FF]"
        title="App Proxy"
        badgeText="APP ONLY"
        badgeClass="border-sky-400/50 text-sky-300 bg-sky-500/10"
        subtitle="Supports any format: host:port:user:pass, host|port|user|pass, user:pass@host:port, host:port"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <textarea
            rows={3}
            value={proxyRawDraft}
            onChange={(e) => setProxyRawDraft(e.target.value)}
            placeholder="proxy.h143.xyz:8080:user:pass"
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-3 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  const txt = await navigator.clipboard.readText();
                  if (txt) setProxyRawDraft(txt);
                  else setProxyRawDraft('proxy.h143.xyz:8080:user:pass');
                } catch {
                  setProxyRawDraft('proxy.h143.xyz:8080:user:pass');
                }
              }}
              className="px-3 py-1.5 rounded-lg border border-sky-400/50 text-sky-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-sky-500/10 cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              <span>Paste Proxy</span>
            </button>
            <button
              type="button"
              onClick={() => setProxyRawDraft('')}
              className="px-3 py-1.5 rounded-lg border border-rose-400/50 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                const parsed = parseProxyString(proxyRawDraft);
                if (!parsed) {
                  onNotify('ভুল প্রক্সি ফরম্যাট! যেমন: host:port বা host:port:user:pass দিন', 'alert');
                  return;
                }
                onSaveProxy({
                  enabled: true,
                  protocol: 'HTTP',
                  host: parsed.host,
                  port: parsed.port,
                  username: parsed.username,
                  password: parsed.password,
                  rawInput: parsed.raw,
                });
                setActiveModal(null);
              }}
              className="min-h-[44px] rounded-xl bg-[#00C86F] hover:bg-[#059669] text-sm font-semibold text-white cursor-pointer"
            >
              Connect
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 7. Device Profiles (Screenshot 13)
  if (activeModal === 'agent') {
    return (
      <DarkModalShell
        icon={<Smartphone className="w-5 h-5 text-sky-300" />}
        iconBgClass="bg-[#163456]"
        title="Device Profiles"
        badgeText={`${agents.length} PROFILES`}
        badgeClass="border-sky-400/50 text-sky-300 bg-sky-500/10"
        subtitle="Select a browser identity or add your own custom User-Agent"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1 mb-4">
          {agents.map((agent) => {
            const selected = draftAgentId === agent.id;
            return (
              <div
                key={agent.id}
                onClick={() => setDraftAgentId(agent.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-colors flex items-start justify-between gap-2 ${
                  selected
                    ? 'bg-sky-500/20 border-sky-400/60'
                    : 'bg-[#171E29] border-white/10 hover:bg-[#1E2735]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{agent.name}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-sky-400" />}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400 truncate mt-0.5">
                    {agent.userAgent}
                  </p>
                </div>
                {!agent.isDefault && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCustomAgent(agent.id);
                    }}
                    className="p-1 text-rose-400 hover:bg-rose-500/15 rounded cursor-pointer shrink-0"
                    aria-label="Delete custom agent"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveModal('add-agent')}
            className="min-h-[42px] rounded-xl border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 text-xs font-semibold text-amber-300 inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Custom</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectAgent(draftAgentId);
              setActiveModal(null);
            }}
            className="min-h-[42px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] text-xs font-semibold text-white cursor-pointer"
          >
            Apply
          </button>
        </div>
      </DarkModalShell>
    );
  }

  // 8. Add Custom User Agent
  if (activeModal === 'add-agent') {
    return (
      <DarkModalShell
        icon={<Plus className="w-5 h-5 text-white" />}
        iconBgClass="bg-amber-600"
        title="Add Custom Agent"
        badgeText="VALIDATED"
        badgeClass="border-amber-400/50 text-amber-300 bg-amber-500/10"
        subtitle="Mozilla/5.0, AppleWebKit, Safari ও প্ল্যাটফর্ম যাচাইকরণসহ"
        onClose={() => setActiveModal('agent')}
      >
        <div className="space-y-3">
          <input
            type="text"
            value={newDeviceName}
            onChange={(e) => setNewDeviceName(e.target.value)}
            placeholder="Device Name (যেমন: Pixel 8 FB)"
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500"
          />
          <textarea
            rows={3}
            value={newUaString}
            onChange={(e) => {
              setNewUaString(e.target.value);
              setUaError(null);
            }}
            placeholder="Mozilla/5.0 (Linux; Android 14; ...) AppleWebKit/537.36 ... Safari/537.36"
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-slate-500"
          />
          {uaError && <p className="text-xs text-rose-400">{uaError}</p>}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal('agent')}
              className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                const err = getUserAgentError(newUaString);
                if (err) {
                  setUaError(err);
                  onNotify(err, 'alert');
                  return;
                }
                onAddCustomAgent(
                  newDeviceName.trim() || `Custom Agent ${agents.length + 1}`,
                  newUaString.trim()
                );
                setActiveModal('agent');
              }}
              className="min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
            >
              Save Agent
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 9. Number Set
  if (activeModal === 'number') {
    return (
      <DarkModalShell
        icon={<Phone className="w-5 h-5 text-white" />}
        iconBgClass="bg-pink-600"
        title="Contact Set"
        badgeText="PHONE / EMAIL"
        subtitle="নম্বর বা ইমেইল সেট করুন — Auto Cret-এ ব্যবহার হবে"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <input
            type="text"
            value={numberDraft}
            onChange={(e) => setNumberDraft(e.target.value)}
            placeholder="নম্বর বা ইমেইল দিন..."
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 font-mono text-sm text-white"
          />
          <button
            type="button"
            onClick={() => setNumberDraft(generateRandomBdNumber())}
            className="px-3 py-1.5 rounded-lg border border-sky-400/40 text-sky-300 text-xs font-medium cursor-pointer"
          >
            Random BD Number
          </button>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                onSaveNumber(numberDraft.trim(), false);
                setActiveModal(null);
              }}
              className="min-h-[42px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] text-xs font-semibold cursor-pointer"
            >
              Save Contact
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 10. Password Set / Change
  if (activeModal === 'pw') {
    return (
      <DarkModalShell
        icon={<KeyRound className="w-5 h-5 text-white" />}
        iconBgClass="bg-amber-600"
        title="Password Set"
        badgeText="AUTO FILL"
        subtitle="নতুন অ্যাকাউন্ট তৈরিতে ব্যবহৃত পাসওয়ার্ড নির্ধারণ করুন"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <input
            type="text"
            value={pwDraft}
            onChange={(e) => setPwDraft(e.target.value)}
            placeholder="পাসওয়ার্ড এখানে দিন..."
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 font-mono text-sm text-white"
          />
          <button
            type="button"
            onClick={() => setPwDraft(generateStrongPassword(12))}
            className="px-3 py-1.5 rounded-lg border border-amber-400/40 text-amber-300 text-xs font-medium cursor-pointer"
          >
            Generate Strong Password
          </button>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                onSavePassword(pwDraft.trim());
                setActiveModal(null);
              }}
              className="min-h-[42px] rounded-xl bg-amber-600 hover:bg-amber-500 text-xs font-semibold cursor-pointer"
            >
              Save Password
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 11. Name Set
  if (activeModal === 'name-set') {
    return (
      <DarkModalShell
        icon={<Shield className="w-5 h-5 text-white" />}
        iconBgClass="bg-indigo-600"
        title="Name Set"
        badgeText="NAME POOL"
        subtitle="Auto Create-এ নামের জেন্ডার ও কাস্টম প্রিফিক্স সেট করুন"
        onClose={() => setActiveModal(null)}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'mixed' as const, label: 'Mixed' },
              { id: 'male' as const, label: 'Male' },
              { id: 'female' as const, label: 'Female' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setGenderDraft(opt.id)}
                className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  genderDraft === opt.id
                    ? 'bg-[#00A3FF] border-sky-400 text-white'
                    : 'bg-[#151B26] border-white/15 text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={prefixDraft}
            onChange={(e) => setPrefixDraft(e.target.value)}
            placeholder="Optional Prefix (যেমন: Md বা খালি)"
            className="w-full bg-[#151B26] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white"
          />
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                onSaveNameSettings(genderDraft, prefixDraft);
                setActiveModal(null);
              }}
              className="min-h-[42px] rounded-xl bg-[#00A3FF] hover:bg-[#0284C7] text-xs font-semibold cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>
      </DarkModalShell>
    );
  }

  // 12. All Clear & Reset
  if (activeModal === 'clear') {
    return (
      <DarkModalShell
        icon={<Trash2 className="w-5 h-5 text-white" />}
        iconBgClass="bg-rose-600"
        title="All Clear & Reset"
        badgeText="CONFIRM"
        badgeClass="border-rose-400/50 text-rose-300 bg-rose-500/10"
        subtitle="আপনি কি নিশ্চিত যে আপনি সমস্ত কুকিজ, ক্যাশে, নম্বর এবং পাসওয়ার্ড মুছে ফেলতে চান?"
        onClose={() => setActiveModal(null)}
      >
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            className="min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmClear();
              setActiveModal(null);
            }}
            className="min-h-[42px] rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold cursor-pointer"
          >
            All Clear
          </button>
        </div>
      </DarkModalShell>
    );
  }

  // 13. Help & Support
  return (
    <DarkModalShell
      icon={<HelpCircle className="w-5 h-5 text-white" />}
      iconBgClass="bg-sky-600"
      title="Help & Support"
      badgeText="PRO GUIDE"
      subtitle="Auto Fb ব্যবহারের সংক্ষিপ্ত নির্দেশিকা"
      onClose={() => setActiveModal(null)}
    >
      <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed mb-4">
        <p>• উপরের ডানদিকে ভাসমান আইকনে ট্যাপ করলে মেইন মেনু ও সেটিংস প্যানেল ওপেন হয়।</p>
        <p>• সরাসরি Facebook-এ লগইন করতে WebView থেকে <strong>সরাসরি Facebook খুলুন</strong> বা <strong>Live Proxy</strong> (Proxy সেট করে) ব্যবহার করুন।</p>
        <p>• নিচের লাল <strong>START AUTO CREATE</strong> বাটন চাপলে নাম, জন্মতারিখ, কন্টাক্ট ও পাসওয়ার্ড দিয়ে নতুন অ্যাকাউন্ট তৈরি হয়ে ভল্টে সেভ হয়।</p>
        <p>• <strong>Login Cookies</strong>, <strong>Temp Mail</strong>, <strong>2FA OTP</strong>, <strong>Outlook Code</strong> ও <strong>Proxy</strong> সরাসরি ডায়ালগ থেকেই কাজ করে।</p>
      </div>
      <button
        type="button"
        onClick={() => setActiveModal(null)}
        className="w-full min-h-[42px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
      >
        ← Back
      </button>
    </DarkModalShell>
  );
}
