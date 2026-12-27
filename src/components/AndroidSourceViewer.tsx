import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Code2,
  Copy,
  Download,
  FileCode2,
  FolderGit2,
  Terminal,
} from 'lucide-react';
import { ANDROID_PROJECT_FILES } from '../data/androidProjectFiles';
import { copyTextToClipboard } from '../utils/clipboard';

interface AndroidSourceViewerProps {
  onNotify?: (msg: string, kind?: 'click' | 'success' | 'alert') => void;
}

function getFileCategory(path: string): 'workflow' | 'java' | 'xml' | 'gradle' {
  if (path.startsWith('.github/')) return 'workflow';
  if (path.endsWith('.java')) return 'java';
  if (path.endsWith('.xml')) return 'xml';
  return 'gradle';
}

export function AndroidSourceViewer({ onNotify }: AndroidSourceViewerProps) {
  const [selectedPath, setSelectedPath] = useState(
    'app/src/main/java/com/fast/create/tool/MainActivity.java'
  );
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const activeFile = useMemo(
    () =>
      ANDROID_PROJECT_FILES.find((f) => f.path === selectedPath) ||
      ANDROID_PROJECT_FILES[0],
    [selectedPath]
  );

  const lineCount = useMemo(
    () => activeFile.content.split('\n').length,
    [activeFile.content]
  );

  const handleCopyFile = async () => {
    const ok = await copyTextToClipboard(activeFile.content);
    if (ok) {
      setCopiedPath(activeFile.path);
      onNotify?.(`কপি হয়েছে: ${activeFile.path}`, 'success');
      window.setTimeout(() => setCopiedPath(null), 1800);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6">
      {/* Honest Environment Notice + 1-Click Downloads */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5 max-w-3xl">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5 text-amber-700" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-base font-bold text-slate-950">
              নেটিভ Android (Java + XML) Gradle প্রজেক্ট ও GitHub APK বিল্ডার
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              এই ওয়েব প্রিভিউ কন্টেইনারে Java JDK বা Android SDK নেই, তাই সরাসরি এই ব্রাউজারে ফাইনাল{' '}
              <code className="font-mono text-slate-900">.apk</code> কম্পাইল করা সম্ভব নয়। তবে ফোনে ইনস্টল করার জন্য সম্পূর্ণ{' '}
              <span className="font-semibold text-slate-900">১৮টি নেটিভ Android ফাইল</span> (
              <code className="font-mono text-slate-800">MainActivity.java</code>,{' '}
              <code className="font-mono text-slate-800">TotpHelper.java</code>, XML লেআউট ও ফিক্সড{' '}
              <code className="font-mono text-slate-800">build-apk.yml</code>) নিচে তৈরি ও ZIP-এ প্যাক করা আছে।
            </p>
            <p className="text-xs text-slate-500">
              ১. ZIP ডাউনলোড করুন → ২. GitHub রিপোজিটরিতে আনজিপ করে আপলোড করুন → ৩. Actions ট্যাব থেকে স্বয়ংক্রিয়ভাবে{' '}
              <code className="font-mono text-emerald-700">AutoFbPro-debug-apk</code> ডাউনলোড করে ফোনে ইনস্টল করুন।
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <a
            href="/AutoFbPro-Android-Source.zip"
            download="AutoFbPro-Android-Source.zip"
            onClick={() =>
              onNotify?.('AutoFbPro-Android-Source.zip ডাউনলোড শুরু হয়েছে', 'success')
            }
            className="min-h-[42px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Android Project (.zip) ডাউনলোড</span>
          </a>

          <a
            href="/MainActivity_fixed.smali"
            download="MainActivity_fixed.smali"
            onClick={() =>
              onNotify?.('MainActivity_fixed.smali ডাউনলোড শুরু হয়েছে', 'success')
            }
            className="min-h-[42px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <FileCode2 className="w-4 h-4 text-blue-700" />
            <span>Fixed Smali ডাউনলোড</span>
          </a>
        </div>
      </div>

      {/* Native Android File Explorer + Code Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left File Tree */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <FolderGit2 className="w-4 h-4 text-blue-700" />
              <span>প্রজেক্ট ফাইলসমূহ ({ANDROID_PROJECT_FILES.length})</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              com.fast.create.tool
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            {ANDROID_PROJECT_FILES.map((file) => {
              const active = file.path === activeFile.path;
              const category = getFileCategory(file.path);
              const fileName = file.path.split('/').pop() || file.path;
              const folder = file.path.includes('/')
                ? file.path.slice(0, file.path.lastIndexOf('/'))
                : 'root';

              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-900'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {category === 'workflow' ? (
                      <Terminal className="w-4 h-4 text-emerald-700 shrink-0" />
                    ) : category === 'java' ? (
                      <Code2 className="w-4 h-4 text-blue-700 shrink-0" />
                    ) : (
                      <FileCode2 className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold truncate">
                        {fileName}
                      </p>
                      <p className="font-mono text-[10px] text-slate-400 truncate">
                        {folder}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums shrink-0">
                    {file.content.split('\n').length}L
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Code Viewer */}
        <div className="lg:col-span-8 bg-[#0B1120] border border-slate-800 rounded-2xl overflow-hidden text-slate-100">
          <div className="px-4 py-3 border-b border-slate-800 bg-[#0F172A] flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-sky-300 truncate">
                {activeFile.path}
              </p>
              <p className="font-mono text-[11px] text-slate-400 tabular-nums">
                {lineCount} লাইন · নেটিভ Android সোর্স কোড
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyFile}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedPath === activeFile.path ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedPath === activeFile.path ? 'কপি হয়েছে' : 'ফাইল কপি করুন'}</span>
            </button>
          </div>

          <pre className="code-scroll p-4 font-mono text-xs leading-relaxed text-slate-200 max-h-[540px] overflow-auto">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
