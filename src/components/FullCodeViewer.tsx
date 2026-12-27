import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';
import { copyTextToClipboard, downloadSmaliFile } from '../utils/clipboard';

interface FullCodeViewerProps {
  smaliCode: string;
  isLoading: boolean;
  loadError: string | null;
  onRetryLoad: () => void;
  jumpTarget: { methodName: string; nonce: number } | null;
}

interface MethodIndexEntry {
  label: string;
  searchKey: string;
  lineNumber: number;
  patched: boolean;
}

const PAGE_SIZE = 250;

const KEY_METHODS: { label: string; searchKey: string; patched: boolean }[] = [
  { label: 'Class Header & Fields (defaultAgentCount)', searchKey: '.field private defaultAgentCount:I', patched: true },
  { label: 'MainActivity.<init>()V', searchKey: '.method public constructor <init>()V', patched: true },
  { label: 'escapeJsString(String) [নতুন হেল্পার]', searchKey: '.method private escapeJsString(', patched: true },
  { label: 'base32Decode(String) [স্পেস/হাইফেন ফিক্স]', searchKey: '.method private base32Decode(', patched: true },
  { label: 'copyToClipboard(String, String) [Null চেক]', searchKey: '.method private copyToClipboard(', patched: true },
  { label: 'extractValue(String, String) [NPE ফিক্স]', searchKey: '.method private extractValue(', patched: true },
  { label: 'findCurrentAgentIndex()', searchKey: '.method private findCurrentAgentIndex(', patched: false },
  { label: 'generateTOTP(String) [Locale.US ফিক্স]', searchKey: '.method private generateTOTP(', patched: true },
  { label: 'loadDefaultAgents() [ডায়নামিক কাউন্ট]', searchKey: '.method private loadDefaultAgents(', patched: true },
  { label: 'performAutoCretAutomation() [JS ও টাইমিং ফিক্স]', searchKey: '.method private performAutoCretAutomation(', patched: true },
  { label: 'saveCustomAgents() [ডায়নামিক ও || ফিক্স]', searchKey: '.method private saveCustomAgents(', patched: true },
  { label: 'setButtonAnimation(Button) [Null চেক]', searchKey: '.method private setButtonAnimation(', patched: true },
  { label: 'showAddAgentDialog() [Safe Fallback]', searchKey: '.method private showAddAgentDialog(', patched: true },
  { label: 'showAgentDialog() [Safe Fallback]', searchKey: '.method private showAgentDialog(', patched: true },
  { label: 'showClearDialog() [Safe Fallback]', searchKey: '.method private showClearDialog(', patched: true },
  { label: 'showNumberSetDialog() [Safe Fallback]', searchKey: '.method private showNumberSetDialog(', patched: true },
  { label: 'showOtpDialog() [Safe Fallback]', searchKey: '.method private showOtpDialog(', patched: true },
  { label: 'showPremiumToast() [Safe Fallback]', searchKey: '.method private showPremiumToast(', patched: true },
  { label: 'showPwSetDialog() [Safe Fallback]', searchKey: '.method private showPwSetDialog(', patched: true },
  { label: 'showToastSafe() [Safe Fallback]', searchKey: '.method private showToastSafe(', patched: true },
  { label: 'onBackPressed() [WebView Null চেক]', searchKey: '.method public onBackPressed()', patched: true },
  { label: 'onCreate(Bundle) [Safe FloatingMenu]', searchKey: '.method protected onCreate(', patched: true },
  { label: 'onDestroy() [নতুন মেমোরি লিক ফিক্স]', searchKey: '.method protected onDestroy()', patched: true },
];

export function FullCodeViewer({
  smaliCode,
  isLoading,
  loadError,
  onRetryLoad,
  jumpTarget,
}: FullCodeViewerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showAllLines, setShowAllLines] = useState(false);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [copiedFull, setCopiedFull] = useState(false);
  const [copiedVisible, setCopiedVisible] = useState(false);
  const [selectedMethodKey, setSelectedMethodKey] = useState(KEY_METHODS[0].searchKey);

  const lines = useMemo(() => {
    if (!smaliCode) return [];
    return smaliCode.split(/\r?\n/);
  }, [smaliCode]);

  const methodEntries = useMemo<MethodIndexEntry[]>(() => {
    if (lines.length === 0) return [];
    return KEY_METHODS.map((item) => {
      const idx = lines.findIndex((line) => line.includes(item.searchKey));
      return {
        ...item,
        lineNumber: idx >= 0 ? idx + 1 : 1,
      };
    });
  }, [lines]);

  const matchingLineNumbers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || lines.length === 0) return [];
    const matches: number[] = [];
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].toLowerCase().includes(q)) {
        matches.push(i + 1);
      }
    }
    return matches;
  }, [lines, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(lines.length / PAGE_SIZE));

  const jumpToLine = (lineNum: number) => {
    setShowAllLines(false);
    const targetPage = Math.max(1, Math.ceil(lineNum / PAGE_SIZE));
    setPage(targetPage);
    setHighlightedLine(lineNum);
  };

  useEffect(() => {
    if (!jumpTarget || lines.length === 0) return;
    const match = methodEntries.find(
      (m) =>
        m.searchKey.includes(jumpTarget.methodName) ||
        m.label.toLowerCase().includes(jumpTarget.methodName.toLowerCase())
    );
    const fallbackIdx = lines.findIndex((l) =>
      l.toLowerCase().includes(jumpTarget.methodName.toLowerCase())
    );
    const targetLine = match ? match.lineNumber : fallbackIdx >= 0 ? fallbackIdx + 1 : 1;
    if (match) {
      setSelectedMethodKey(match.searchKey);
    }
    setSearchQuery('');
    jumpToLine(targetLine);
  }, [jumpTarget, lines, methodEntries]);

  const displayedLines = useMemo(() => {
    if (lines.length === 0) return [];

    if (searchQuery.trim()) {
      return matchingLineNumbers.slice(0, 400).map((ln) => ({
        lineNumber: ln,
        text: lines[ln - 1],
      }));
    }

    if (showAllLines) {
      return lines.map((text, idx) => ({
        lineNumber: idx + 1,
        text,
      }));
    }

    const start = (page - 1) * PAGE_SIZE;
    const end = Math.min(lines.length, start + PAGE_SIZE);
    return lines.slice(start, end).map((text, idx) => ({
      lineNumber: start + idx + 1,
      text,
    }));
  }, [lines, searchQuery, matchingLineNumbers, showAllLines, page]);

  const handleCopyFull = async () => {
    const ok = await copyTextToClipboard(smaliCode);
    if (ok) {
      setCopiedFull(true);
      window.setTimeout(() => setCopiedFull(false), 2500);
    }
  };

  const handleCopyVisible = async () => {
    const visibleText = displayedLines.map((item) => item.text).join('\n');
    const ok = await copyTextToClipboard(visibleText);
    if (ok) {
      setCopiedVisible(true);
      window.setTimeout(() => setCopiedVisible(false), 2000);
    }
  };

  return (
    <section id="full-code" className="py-16 md:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">
              02. সম্পূর্ণ সংশোধিত ফাইল
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              MainActivity.smali সম্পূর্ণ কোড কপি ও প্রিভিউ
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              নিচের বাটনে ক্লিক করে সম্পূর্ণ <span className="font-mono tabular-nums font-semibold text-slate-900">{lines.length.toLocaleString()}</span> লাইনের ফিক্সড ফাইল একসাথে কপি বা ডাউনলোড করুন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={!smaliCode}
              onClick={handleCopyFull}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedFull ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>সম্পূর্ণ কোড কপি হয়েছে ({lines.length.toLocaleString()} লাইন)</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>সম্পূর্ণ কোড কপি করুন</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={!smaliCode}
              onClick={() => downloadSmaliFile('MainActivity.smali', smaliCode)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>.smali ডাউনলোড</span>
            </button>
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden bg-[#0B1120] text-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3 bg-[#111827] border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="method-jump" className="sr-only">
                মেথডে যান
              </label>
              <select
                id="method-jump"
                value={selectedMethodKey}
                onChange={(e) => {
                  const key = e.target.value;
                  setSelectedMethodKey(key);
                  setSearchQuery('');
                  const entry = methodEntries.find((m) => m.searchKey === key);
                  if (entry) jumpToLine(entry.lineNumber);
                }}
                className="bg-[#0B1120] text-slate-200 text-xs font-mono border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-full sm:max-w-xs"
              >
                {methodEntries.map((entry) => (
                  <option key={entry.searchKey} value={entry.searchKey}>
                    {entry.patched ? '[FIXED] ' : ''}
                    {entry.label} (L{entry.lineNumber})
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="কোডে সার্চ করুন..."
                  aria-label="কোডে সার্চ করুন"
                  className="bg-[#0B1120] text-slate-200 placeholder:text-slate-500 text-xs font-mono border border-slate-700 rounded-lg pl-8 pr-8 py-2 w-52 sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="সার্চ মুছুন"
                    onClick={() => setSearchQuery('')}
                    className="text-slate-400 hover:text-slate-200 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {!searchQuery && (
                <button
                  type="button"
                  onClick={() => setShowAllLines((prev) => !prev)}
                  className="px-3 py-1.5 font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showAllLines ? 'পেজ মোডে ফিরুন' : 'সব লাইন একসাথে দেখুন'}
                </button>
              )}

              <button
                type="button"
                disabled={displayedLines.length === 0}
                onClick={handleCopyVisible}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedVisible ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>দৃশ্যমান অংশ কপি হয়েছে</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>এই অংশ কপি</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="py-24 text-center text-sm text-slate-400">
              MainActivity.smali লোড হচ্ছে...
            </div>
          ) : loadError ? (
            <div className="py-20 text-center px-4">
              <p className="text-sm text-rose-300 mb-4">{loadError}</p>
              <button
                type="button"
                onClick={onRetryLoad}
                className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                আবার চেষ্টা করুন
              </button>
            </div>
          ) : (
            <>
              {searchQuery && (
                <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                  <span>
                    <span className="font-mono tabular-nums font-semibold text-blue-400">
                      {matchingLineNumbers.length}
                    </span>{' '}
                    টি লাইনে &ldquo;{searchQuery}&rdquo; পাওয়া গেছে
                    {matchingLineNumbers.length > 400 ? ' (প্রথম ৪০০টি দেখানো হচ্ছে)' : ''}
                  </span>
                </div>
              )}

              <div className="code-scroll max-h-[540px] overflow-auto font-mono text-xs leading-6">
                {displayedLines.length === 0 ? (
                  <div className="py-16 text-center text-slate-400">
                    কোনো মিল পাওয়া যায়নি।
                  </div>
                ) : (
                  <table className="w-full border-collapse">
                    <tbody>
                      {displayedLines.map((item) => {
                        const isHighlighted = highlightedLine === item.lineNumber;
                        const isMethodHeader = item.text.startsWith('.method ');
                        return (
                          <tr
                            key={item.lineNumber}
                            className={
                              isHighlighted
                                ? 'bg-blue-900/50'
                                : isMethodHeader
                                ? 'bg-slate-900/70'
                                : 'hover:bg-slate-900/40'
                            }
                          >
                            <td className="select-none text-right pr-4 pl-4 py-0.5 text-slate-500 tabular-nums w-16 align-top border-r border-slate-800/70">
                              {item.lineNumber}
                            </td>
                            <td className="pl-4 pr-6 py-0.5 whitespace-pre text-slate-200">
                              {item.text || ' '}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>

              {!searchQuery && !showAllLines && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#111827] border-t border-slate-800 text-xs text-slate-300">
                  <span className="tabular-nums">
                    পেজ <strong className="text-white">{page}</strong> / {totalPages} · লাইন{' '}
                    {((page - 1) * PAGE_SIZE + 1).toLocaleString()}–
                    {Math.min(page * PAGE_SIZE, lines.length).toLocaleString()} (মোট{' '}
                    {lines.length.toLocaleString()})
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => {
                        setHighlightedLine(null);
                        setPage((p) => Math.max(1, p - 1));
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>আগের পেজ</span>
                    </button>
                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => {
                        setHighlightedLine(null);
                        setPage((p) => Math.min(totalPages, p + 1));
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>পরের পেজ</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
