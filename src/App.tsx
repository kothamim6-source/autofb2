import { useCallback, useEffect, useState } from 'react';
import { Check, Play } from 'lucide-react';
import { AutoFbWorkspace } from './components/AutoFbWorkspace';
import {
  AccountVaultSection,
  SavedAccount,
} from './components/AccountVaultSection';
import { AndroidSourceViewer } from './components/AndroidSourceViewer';
import { DiffInspector } from './components/DiffInspector';
import { FullCodeViewer } from './components/FullCodeViewer';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { XmlAuditSection } from './components/XmlAuditSection';
import { BUG_FIXES } from './data/bugFixes';
import { SfxKind, playSfx } from './utils/sound';

const VAULT_STORAGE_KEY = 'autofb_saved_accounts_v1';
const SFX_STORAGE_KEY = 'autofb_sfx_enabled_v1';

type DevPanelTab = 'android-source' | 'full-code' | 'diffs' | 'xml-audit';

export default function App() {
  const [smaliCode, setSmaliCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedFixId, setSelectedFixId] = useState(BUG_FIXES[0].id);
  const [devTab, setDevTab] = useState<DevPanelTab>('android-source');
  const [jumpTarget, setJumpTarget] = useState<{
    methodName: string;
    nonce: number;
  } | null>(null);

  const [accounts, setAccounts] = useState<SavedAccount[]>(() => {
    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedAccount[]) : [];
    } catch {
      return [];
    }
  });
  const [selectedLoadedAccount, setSelectedLoadedAccount] =
    useState<SavedAccount | null>(null);
  const [autoCreateTriggerNonce, setAutoCreateTriggerNonce] = useState(0);

  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => {
    const raw = localStorage.getItem(SFX_STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  });

  const [toast, setToast] = useState<{ message: string; nonce: number } | null>(
    null
  );

  useEffect(() => {
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem(SFX_STORAGE_KEY, String(sfxEnabled));
  }, [sfxEnabled]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const handleNotify = useCallback(
    (message: string, kind: SfxKind = 'click') => {
      playSfx(kind, sfxEnabled);
      setToast({ message, nonce: Date.now() });
    },
    [sfxEnabled]
  );

  const loadFixedSmali = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/MainActivity_fixed.smali');
      if (!response.ok) {
        throw new Error(`ফাইল লোড ব্যর্থ হয়েছে (HTTP ${response.status})`);
      }
      const text = await response.text();
      setSmaliCode(text);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'MainActivity_fixed.smali লোড করা যায়নি।'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFixedSmali();
  }, [loadFixedSmali]);

  const handleJumpToMethod = (methodName: string) => {
    setDevTab('full-code');
    setJumpTarget({ methodName, nonce: Date.now() });
    window.setTimeout(() => {
      const el = document.getElementById('developer-code');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const openDevSection = (tab: DevPanelTab) => {
    setDevTab(tab);
    window.setTimeout(() => {
      const el = document.getElementById('developer-code');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900">
      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#workspace"
            className="font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            Auto Fb
          </a>

          <nav
            aria-label="প্রাথমিক নেভিগেশন"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#workspace"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              ওয়ার্কস্পেস
            </a>
            <a
              href="#account-vault"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              অ্যাকাউন্ট ভল্ট
            </a>
            <button
              type="button"
              onClick={() => openDevSection('android-source')}
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Android APK প্রজেক্ট
            </button>
            <button
              type="button"
              onClick={() => openDevSection('full-code')}
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Smali ও XML কোড
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton onNotify={handleNotify} />
            <button
              type="button"
              onClick={() => {
                setAutoCreateTriggerNonce((n) => n + 1);
                const el = document.getElementById('workspace');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Auto Cret চালান</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Live Interactive Auto Fb App */}
        <AutoFbWorkspace
          accounts={accounts}
          onSaveAccount={(acc) => setAccounts((prev) => [acc, ...prev])}
          selectedLoadedAccount={selectedLoadedAccount}
          autoCreateTriggerNonce={autoCreateTriggerNonce}
          onNotify={handleNotify}
          sfxEnabled={sfxEnabled}
          onToggleSfx={() => {
            setSfxEnabled((prev) => {
              const next = !prev;
              setToast({
                message: next ? 'সাউন্ড এফেক্ট চালু হয়েছে' : 'সাউন্ড এফেক্ট মিউট হয়েছে',
                nonce: Date.now(),
              });
              return next;
            });
          }}
        />

        {/* Saved Accounts Vault */}
        <AccountVaultSection
          accounts={accounts}
          onLoadAccountToWebView={(acc) => {
            setSelectedLoadedAccount({ ...acc });
            const el = document.getElementById('workspace');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onDeleteAccount={(id) => {
            setAccounts((prev) => prev.filter((a) => a.id !== id));
            handleNotify('অ্যাকাউন্ট ভল্ট থেকে মুছে ফেলা হয়েছে', 'click');
          }}
          onClearVault={() => {
            setAccounts([]);
            handleNotify('অ্যাকাউন্ট ভল্ট খালি করা হয়েছে', 'alert');
          }}
          onCopySuccess={(msg) => handleNotify(msg, 'success')}
        />

        {/* Developer Source Code & XML Audit Switcher */}
        <section
          id="developer-code"
          className="border-t border-slate-200 bg-[#FAFAFA]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-700 mb-1">
                নেটিভ Android সোর্স, Smali ও XML ভেরিফিকেশন
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                Android (Java + XML) প্রজেক্ট ও MainActivity.smali কোড
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="ডেভেলপার ট্যাব"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={devTab === 'android-source'}
                onClick={() => setDevTab('android-source')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  devTab === 'android-source'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Android (Java + XML)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={devTab === 'full-code'}
                onClick={() => setDevTab('full-code')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  devTab === 'full-code'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                সম্পূর্ণ Smali কোড
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={devTab === 'diffs'}
                onClick={() => setDevTab('diffs')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  devTab === 'diffs'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                ১০টি বাগ ও ডিফ
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={devTab === 'xml-audit'}
                onClick={() => setDevTab('xml-audit')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  devTab === 'xml-audit'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                ১৫৮টি XML অডিট
              </button>
            </div>
          </div>

          {devTab === 'android-source' && (
            <AndroidSourceViewer onNotify={handleNotify} />
          )}

          {devTab === 'full-code' && (
            <FullCodeViewer
              smaliCode={smaliCode}
              isLoading={isLoading}
              loadError={loadError}
              onRetryLoad={loadFixedSmali}
              jumpTarget={jumpTarget}
            />
          )}

          {devTab === 'diffs' && (
            <DiffInspector
              selectedFixId={selectedFixId}
              onSelectFixId={setSelectedFixId}
              onJumpToMethod={handleJumpToMethod}
            />
          )}

          {devTab === 'xml-audit' && <XmlAuditSection />}
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-900">Auto Fb</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">com.fast.create.tool</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#workspace" className="hover:text-slate-900 transition-colors">
              ওয়ার্কস্পেস
            </a>
            <a href="#account-vault" className="hover:text-slate-900 transition-colors">
              অ্যাকাউন্ট ভল্ট
            </a>
            <button
              type="button"
              onClick={() => openDevSection('full-code')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Smali ও XML কোড
            </button>
          </div>
        </div>
      </footer>

      {/* Offline Status Indicator */}
      <OfflineIndicator />

      {/* Premium Toast Feedback (toast_premium) */}
      {toast && (
        <div
          key={toast.nonce}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0B1120] text-white border border-slate-700 px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-medium max-w-[90vw]"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
