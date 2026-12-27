import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { copyTextToClipboard } from '../utils/clipboard';

const APP_SHARE_URL =
  typeof window !== 'undefined'
    ? window.location.origin
    : 'https://ais-pre-alpeky74uvfqltn4k3jvbw-599166212358.europe-west2.run.app';

interface PWAInstallButtonProps {
  onNotify?: (msg: string, kind?: 'click' | 'success' | 'alert') => void;
}

export function PWAInstallButton({ onNotify }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Already running in standalone installed mode -> hide install CTA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) {
        onNotify?.('অ্যাপটি ফোনে ইনস্টল হচ্ছে!', 'success');
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
        <span>ফোনে ইনস্টল করুন</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#111827] text-white border border-slate-700 rounded-2xl shadow-2xl p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Auto Fb PRO"
                  className="w-11 h-11 rounded-xl border border-white/15 shrink-0"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    ফোনে Auto Fb PRO ইনস্টল করুন
                  </h3>
                  <p className="text-xs text-slate-400">
                    হোমস্ক্রিনে আসল অ্যাপ আইকন ও অফলাইন সাপোর্টসহ
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="বন্ধ করুন"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 space-y-2 leading-relaxed">
                <p className="font-semibold text-sky-300">iPhone / iPad (Safari) নির্দেশিকা:</p>
                <p>১. Safari-র নিচে <strong>Share (↑)</strong> বাটনে ট্যাপ করুন।</p>
                <p>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> সিলেক্ট করুন।</p>
              </div>
            ) : (
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 space-y-2 leading-relaxed">
                <p className="font-semibold text-emerald-300">Android (Chrome) নির্দেশিকা:</p>
                <p>
                  ১. প্রিভিউ আইফ্রেমের ভেতরে ব্রাউজার ডাইরেক্ট ইনস্টল ব্লক করতে পারে—তাই নিচের লিংক কপি করে ফোনের{' '}
                  <strong>Chrome</strong>-এ খুলুন।
                </p>
                <p>
                  ২. Chrome-এর ডানদিকের <strong>⋮ (Menu)</strong> →{' '}
                  <strong>Install app / Add to Home screen</strong> ট্যাপ করুন।
                </p>
              </div>
            )}

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
              <p className="text-[11px] text-slate-400">সরাসরি ফোনে খোলার অ্যাপ লিংক:</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={APP_SHARE_URL}
                  className="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-sky-300"
                />
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyTextToClipboard(APP_SHARE_URL);
                    if (ok) {
                      setCopiedUrl(true);
                      onNotify?.('অ্যাপ লিংক কপি হয়েছে — ফোনের Chrome-এ পেস্ট করুন', 'success');
                      window.setTimeout(() => setCopiedUrl(false), 2000);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? 'কপি' : 'লিংক কপি'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href="/AutoFbPro-Android-Source.zip"
                download="AutoFbPro-Android-Source.zip"
                onClick={() =>
                  onNotify?.('Android APK সোর্স ZIP ডাউনলোড হচ্ছে', 'success')
                }
                className="flex-1 min-h-[40px] px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Android APK প্রজেক্ট (.zip)</span>
              </a>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="min-h-[40px] px-4 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow-lg border border-amber-400/50"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>অফলাইন মোড — ক্যাশড ডেটা চালু আছে</span>
    </div>
  );
}
