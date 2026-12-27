import { useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { BUG_FIXES, FIX_CATEGORIES, FixCategory } from '../data/bugFixes';
import { copyTextToClipboard } from '../utils/clipboard';

interface DiffInspectorProps {
  selectedFixId: string;
  onSelectFixId: (id: string) => void;
  onJumpToMethod: (methodName: string) => void;
}

export function DiffInspector({
  selectedFixId,
  onSelectFixId,
  onJumpToMethod,
}: DiffInspectorProps) {
  const [activeCategory, setActiveCategory] = useState<FixCategory>('all');
  const [copiedPatchId, setCopiedPatchId] = useState<string | null>(null);

  const filteredFixes =
    activeCategory === 'all'
      ? BUG_FIXES
      : BUG_FIXES.filter((item) => item.category === activeCategory);

  const activeFix =
    filteredFixes.find((item) => item.id === selectedFixId) ||
    filteredFixes[0] ||
    BUG_FIXES[0];

  const handleCopySnippet = async (id: string, code: string) => {
    const ok = await copyTextToClipboard(code);
    if (ok) {
      setCopiedPatchId(id);
      window.setTimeout(() => setCopiedPatchId(null), 2000);
    }
  };

  return (
    <section id="issues" className="py-16 md:py-20 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">
              01. বাগ বিশ্লেষণ ও সংশোধন
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              প্রতিটি সমস্যার আগে ও পরের কোড তুলনা
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="বাগ ক্যাটাগরি ফিল্টার"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {FIX_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    const nextList =
                      cat.id === 'all'
                        ? BUG_FIXES
                        : BUG_FIXES.filter((f) => f.category === cat.id);
                    if (nextList.length > 0) {
                      onSelectFixId(nextList[0].id);
                    }
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id="diffs" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
            {filteredFixes.map((fix) => {
              const isSelected = fix.id === activeFix.id;
              return (
                <button
                  key={fix.id}
                  type="button"
                  onClick={() => onSelectFixId(fix.id)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono tabular-nums font-semibold text-blue-700">
                      {fix.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{fix.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fix.severityLabel}</span>
                  </div>
                  <p
                    className={`text-sm font-semibold leading-snug ${
                      isSelected ? 'text-blue-950' : 'text-slate-900'
                    }`}
                  >
                    {fix.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                  <span className="font-mono tabular-nums font-semibold text-blue-700">
                    ফিক্স {activeFix.indexLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-700">
                    {activeFix.methodName}()
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFix.severityLabel}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  {activeFix.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopySnippet(activeFix.id, activeFix.afterCode)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedPatchId === activeFix.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>স্ন্যাপ কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>ফিক্স কপি</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToMethod(activeFix.methodName)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>ফুল ফাইলে দেখুন</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-5 border-b border-slate-200 text-sm">
              <div>
                <p className="text-xs font-semibold text-rose-700 mb-1">
                  আগের ত্রুটি (Before)
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {activeFix.problemSummary}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700 mb-1">
                  নতুন সমাধান (After)
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {activeFix.solutionSummary}
                </p>
              </div>
            </div>

            <div className="pt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-medium text-rose-700">আগের কোড</span>
                  <span className="font-mono">MainActivity.smali (Original)</span>
                </div>
                <pre className="code-scroll bg-[#0B1120] text-rose-200 font-mono text-xs leading-relaxed p-4 rounded-lg overflow-x-auto">
                  <code>{activeFix.beforeCode}</code>
                </pre>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-medium text-emerald-700">সংশোধিত কোড</span>
                  <span className="font-mono">MainActivity.smali (Fixed)</span>
                </div>
                <pre className="code-scroll bg-[#0B1120] text-emerald-200 font-mono text-xs leading-relaxed p-4 rounded-lg overflow-x-auto">
                  <code>{activeFix.afterCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
