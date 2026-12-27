import { useCallback, useEffect, useState } from 'react';
import { Check, Play } from 'lucide-react';
import {
  AccountVaultSection,
  SavedAccount,
} from './components/AccountVaultSection';
import { AutoFbWorkspace } from './components/AutoFbWorkspace';
import { DiffInspector } from './components/DiffInspector';
import { FullCodeViewer } from './components/FullCodeViewer';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { XmlAuditSection } from './components/XmlAuditSection';
import { BUG_FIXES } from './data/bugFixes';
import { SfxKind, playSfx } from './utils/sound';

const VAULT_STORAGE_KEY = 'autofb_saved_accounts_v1';
const SFX_STORAGE_KEY = 'autofb_sfx_enabled_v1';

type MainWorkspaceTab = 'emulator' | 'vault' | 'smali-xml';
type SmaliSubTab = 'full-code' | 'diffs' | 'xml-audit';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainWorkspaceTab>('emulator');
  const [smaliSubTab, setSmaliSubTab] = useState<SmaliSubTab>('full-code');

  const [smaliCode, setSmaliCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedFixId, setSelectedFixId] = useState(BUG_FIXES[0].id);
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
    if (smaliCode) return;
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
  }, [smaliCode]);

  useEffect(() => {
    if (activeTab === 'smali-xml') {
      loadFixedSmali();
    }
  }, [activeTab, loadFixedSmali]);

  const handleJumpToMethod = (methodName: string) => {
    setActiveTab('smali-xml');
    setSmaliSubTab('full-code');
    setJumpTarget({ methodName, nonce: Date.now() });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9] text-slate-900">
      {/* Compact Emulator App Bar (Zero Landing Page) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('emulator')}
            className="font-display text-sm sm:text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Auto Fb PRO
          </button>

          <nav
            aria-label="ইমুলেটর নেভিগেশন"
            className="flex items-center gap-0.5 sm:gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto"
          >
            {[
              { id: 'emulator' as const, label: 'ইমুলেটর' },
              { id: 'vault' as const, label: `ভল্ট (${accounts.length})` },
              { id: 'smali-xml' as const, label: 'Smali' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton onNotify={handleNotify} />
            <button
              type="button"
              onClick={() => {
                setActiveTab('emulator');
                setAutoCreateTriggerNonce((n) => n + 1);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Auto Create</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'emulator' && (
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
        )}

        {activeTab === 'vault' && (
          <AccountVaultSection
            accounts={accounts}
            onLoadAccountToWebView={(acc) => {
              setSelectedLoadedAccount({ ...acc });
              setActiveTab('emulator');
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
        )}

        {activeTab === 'smali-xml' && (
          <section className="pt-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-950">
                MainActivity.smali ও ১৫৮টি XML অডিট
              </h2>
              <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-slate-200">
                {[
                  { id: 'full-code' as const, label: 'সম্পূর্ণ Smali কোড' },
                  { id: 'diffs' as const, label: '১০টি বাগ ও ডিফ' },
                  { id: 'xml-audit' as const, label: '১৫৮টি XML অডিট' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSmaliSubTab(sub.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      smaliSubTab === sub.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {smaliSubTab === 'full-code' && (
              <FullCodeViewer
                smaliCode={smaliCode}
                isLoading={isLoading}
                loadError={loadError}
                onRetryLoad={loadFixedSmali}
                jumpTarget={jumpTarget}
              />
            )}
            {smaliSubTab === 'diffs' && (
              <DiffInspector
                selectedFixId={selectedFixId}
                onSelectFixId={setSelectedFixId}
                onJumpToMethod={handleJumpToMethod}
              />
            )}
            {smaliSubTab === 'xml-audit' && <XmlAuditSection />}
          </section>
        )}
      </main>

      <OfflineIndicator />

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
