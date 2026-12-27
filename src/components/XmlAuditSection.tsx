import { useMemo, useState } from 'react';
import { Check, Copy, Search, ShieldCheck, X } from 'lucide-react';
import {
  FULL_AUDIT_REPORT_TEXT,
  RESOURCE_TYPE_AUDIT,
  SMALI_RESOURCE_REFS,
  XML_AUDIT_SUMMARY,
  XML_OBSERVATIONS,
} from '../data/xmlAudit';
import { copyTextToClipboard } from '../utils/clipboard';

type AuditTab = 'types' | 'smali-ids' | 'notes';

export function XmlAuditSection() {
  const [activeTab, setActiveTab] = useState<AuditTab>('types');
  const [filterText, setFilterText] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    }
  };

  const filteredTypes = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return RESOURCE_TYPE_AUDIT;
    return RESOURCE_TYPE_AUDIT.filter(
      (item) =>
        item.typeName.toLowerCase().includes(q) ||
        item.typeId.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
    );
  }, [filterText]);

  const filteredSmaliIds = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return SMALI_RESOURCE_REFS;
    return SMALI_RESOURCE_REFS.filter(
      (item) =>
        item.hexId.toLowerCase().includes(q) ||
        item.resName.toLowerCase().includes(q) ||
        item.resType.toLowerCase().includes(q) ||
        item.usage.toLowerCase().includes(q)
    );
  }, [filterText]);

  return (
    <section id="xml-audit" className="py-16 md:py-20 border-t border-slate-200 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">
              03. XML ও Resource অডিট ({XML_AUDIT_SUMMARY.totalXmlFiles}টি ফাইল যাচাইকৃত)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              সব ১৫৮টি XML ও ১,৮৯০টি Resource এন্ট্রি সঠিক পাওয়া গেছে
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              প্রতিটি <span className="font-mono text-slate-900">type-info.xml</span>, রিসোর্স কোয়ালিফায়ার,{' '}
              <span className="font-mono text-slate-900">@type/name</span> ক্রস-রেফারেন্স এবং{' '}
              <span className="font-mono text-slate-900">MainActivity.smali</span>-এর ২০টি হেক্স ID যাচাই করে{' '}
              <span className="font-semibold text-emerald-700">০টি সিনট্যাক্স বা ID ত্রুটি</span> পাওয়া গেছে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleCopy('full-report', FULL_AUDIT_REPORT_TEXT)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedKey === 'full-report' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>অডিট রিপোর্ট কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>XML অডিট রিপোর্ট কপি</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary Metric Strip */}
        <div className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 mb-8">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">XML সিনট্যাক্স চেক</p>
            <p className="font-display text-lg font-bold text-slate-950 tabular-nums">
              {XML_AUDIT_SUMMARY.totalXmlFiles} / {XML_AUDIT_SUMMARY.totalXmlFiles} সঠিক
            </p>
            <p className="text-xs text-emerald-700 mt-1">০টি ট্যাগ বা এনকোডিং এরর</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">Resource এন্ট্রি সিঙ্ক</p>
            <p className="font-display text-lg font-bold text-slate-950 tabular-nums">
              {XML_AUDIT_SUMMARY.totalResourceEntries.toLocaleString()}টি এন্ট্রি
            </p>
            <p className="text-xs text-slate-600 mt-1">১৪টি type-info · ০টি ID গ্যাপ</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">Smali ↔ XML ম্যাচিং</p>
            <p className="font-display text-lg font-bold text-slate-950 tabular-nums">
              {XML_AUDIT_SUMMARY.smaliIdMatched} / {XML_AUDIT_SUMMARY.smaliIdCount} (১০০%)
            </p>
            <p className="text-xs text-slate-600 mt-1">সব 0x7f...... ID বিদ্যমান</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500 mb-1">প্যাকেজ ও @ রেফারেন্স</p>
            <p className="font-display text-lg font-bold text-slate-950">
              ০টি ভাঙা রেফারেন্স
            </p>
            <p className="text-xs font-mono text-slate-600 mt-1 truncate">
              com.fast.create.tool (0x7f)
            </p>
          </div>
        </div>

        {/* Interactive Tab Bar + Filter */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 bg-slate-50/60">
            <div
              role="tablist"
              aria-label="XML অডিট ভিউ"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'types'}
                onClick={() => {
                  setActiveTab('types');
                  setFilterText('');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'types'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                ১৪টি Resource টাইপ
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'smali-ids'}
                onClick={() => {
                  setActiveTab('smali-ids');
                  setFilterText('');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'smali-ids'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Smali-এর ২০টি ID ম্যাপিং
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'notes'}
                onClick={() => {
                  setActiveTab('notes');
                  setFilterText('');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'notes'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                বিল্ড নোট ও স্নিপেট
              </button>
            </div>

            {activeTab !== 'notes' && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={
                    activeTab === 'types'
                      ? 'টাইপ বা ID খুঁজুন...'
                      : 'হেক্স ID বা রিসোর্স নাম খুঁজুন...'
                  }
                  aria-label="রিসোর্স তালিকা ফিল্টার করুন"
                  className="bg-white text-slate-800 placeholder:text-slate-400 text-xs font-mono border border-slate-300 rounded-lg pl-8 pr-8 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {filterText && (
                  <button
                    type="button"
                    aria-label="ফিল্টার মুছুন"
                    onClick={() => setFilterText('')}
                    className="text-slate-400 hover:text-slate-700 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {activeTab === 'types' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-500">
                    <th className="py-3 px-4">Type ID</th>
                    <th className="py-3 px-4">রিসোর্স টাইপ</th>
                    <th className="py-3 px-4">XML ফাইল</th>
                    <th className="py-3 px-4">এন্ট্রি</th>
                    <th className="py-3 px-4">ID রেঞ্জ</th>
                    <th className="py-3 px-4">ফলাফল ও বিবরণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTypes.map((row) => (
                    <tr key={row.typeId} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono text-xs text-blue-700 font-semibold tabular-nums whitespace-nowrap">
                        {row.typeId}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                        {row.typeName}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {row.fileCount}টি
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums whitespace-nowrap">
                        {row.entryCount}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {row.idRange}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700">
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 mr-2 whitespace-nowrap">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {row.statusLabel}
                        </span>
                        <span className="text-slate-600">{row.note}</span>
                      </td>
                    </tr>
                  ))}
                  {filteredTypes.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-xs text-slate-500">
                        কোনো মিল পাওয়া যায়নি।
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'smali-ids' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-500">
                    <th className="py-3 px-4">Hex ID (Smali)</th>
                    <th className="py-3 px-4">XML Resource</th>
                    <th className="py-3 px-4">MainActivity-তে ব্যবহার</th>
                    <th className="py-3 px-4 text-right">কপি</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredSmaliIds.map((item) => {
                    const refLabel = `@${item.resType}/${item.resName}`;
                    return (
                      <tr key={item.hexId} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-700 tabular-nums whitespace-nowrap">
                          {item.hexId}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-900 whitespace-nowrap">
                          {refLabel}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {item.usage}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.hexId, `${item.hexId} -> ${refLabel}`)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedKey === item.hexId ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-700" />
                                <span>কপি হয়েছে</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>কপি</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredSmaliIds.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-xs text-slate-500">
                        কোনো মিল পাওয়া যায়নি।
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="divide-y divide-slate-200">
              {XML_OBSERVATIONS.map((obs) => (
                <div key={obs.id} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <div>
                      <p className="text-xs font-medium text-blue-700 mb-1">
                        {obs.severity}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {obs.title}
                      </h3>
                    </div>
                    {obs.copySnippet && obs.copyLabel && (
                      <button
                        type="button"
                        onClick={() => handleCopy(obs.id, obs.copySnippet!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedKey === obs.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{obs.copyLabel}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {obs.detail}
                  </p>
                  {obs.copySnippet && (
                    <pre className="code-scroll mt-4 bg-[#0B1120] text-emerald-200 font-mono text-xs leading-relaxed p-4 rounded-lg overflow-x-auto">
                      <code>{obs.copySnippet}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
