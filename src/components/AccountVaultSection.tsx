import { useMemo, useState } from 'react';
import { Check, Copy, Download, Search, Trash2, X } from 'lucide-react';
import { copyTextToClipboard, downloadSmaliFile } from '../utils/clipboard';

export interface SavedAccount {
  id: string;
  uid: string;
  fullName: string;
  contact: string;
  password: string;
  twoFactorSecret: string;
  cookies: string;
  userAgentName: string;
  createdAt: string;
}

interface AccountVaultSectionProps {
  accounts: SavedAccount[];
  onLoadAccountToWebView: (acc: SavedAccount) => void;
  onDeleteAccount: (id: string) => void;
  onClearVault: () => void;
  onCopySuccess: (msg: string) => void;
}

export function AccountVaultSection({
  accounts,
  onLoadAccountToWebView,
  onDeleteAccount,
  onClearVault,
  onCopySuccess,
}: AccountVaultSectionProps) {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return accounts;
    return accounts.filter(
      (a) =>
        a.uid.toLowerCase().includes(q) ||
        a.fullName.toLowerCase().includes(q) ||
        a.contact.toLowerCase().includes(q) ||
        a.userAgentName.toLowerCase().includes(q)
    );
  }, [accounts, query]);

  const formatLine = (a: SavedAccount) =>
    `${a.uid}|${a.password}|${a.twoFactorSecret || 'NO_2FA'}|${a.cookies}`;

  const handleCopyRow = async (acc: SavedAccount) => {
    const ok = await copyTextToClipboard(formatLine(acc));
    if (ok) {
      setCopiedId(acc.id);
      onCopySuccess(`${acc.uid} অ্যাকাউন্ট ডাটা কপি হয়েছে`);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyAll = async () => {
    if (accounts.length === 0) return;
    const text = accounts.map(formatLine).join('\n');
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedId('all');
      onCopySuccess(`মোট ${accounts.length}টি অ্যাকাউন্ট কপি হয়েছে`);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleExportTxt = () => {
    if (accounts.length === 0) return;
    const text = accounts.map(formatLine).join('\n');
    downloadSmaliFile('autofb_accounts.txt', text);
    onCopySuccess('autofb_accounts.txt ডাউনলোড শুরু হয়েছে');
  };

  return (
    <section id="account-vault" className="py-12 md:py-16 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1">
              সেভড অ্যাকাউন্ট ভল্ট
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
              তৈরি ও সেভ করা অ্যাকাউন্টসমূহ ({accounts.length})
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Auto Cret বা Cookie Login থেকে প্রাপ্ত সব UID, Password, 2FA Secret ও Cookies এখানে সংরক্ষিত থাকে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="UID বা নাম খুঁজুন..."
                aria-label="অ্যাকাউন্ট ভল্টে খুঁজুন"
                className="bg-white text-slate-800 placeholder:text-slate-400 text-xs font-mono border border-slate-300 rounded-lg pl-8 pr-8 py-2 w-48 sm:w-56 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="সার্চ মুছুন"
                  className="text-slate-400 hover:text-slate-700 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              disabled={accounts.length === 0}
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === 'all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'all' ? 'সব কপি হয়েছে' : 'সব কপি'}</span>
            </button>

            <button
              type="button"
              disabled={accounts.length === 0}
              onClick={handleExportTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.txt এক্সপোর্ট</span>
            </button>

            {accounts.length > 0 && (
              <button
                type="button"
                onClick={onClearVault}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>ভল্ট খালি</span>
              </button>
            )}
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          {filtered.length === 0 ? (
            <div className="py-12 px-4 text-center text-sm text-slate-500">
              {accounts.length === 0
                ? 'এখনো কোনো অ্যাকাউন্ট সেভ নেই। উপরের Auto Cret বা Cookie Login ব্যবহার করে একটি অ্যাকাউন্ট তৈরি করুন।'
                : 'এই সার্চের সাথে কোনো অ্যাকাউন্ট মেলেনি।'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-3 px-4">UID</th>
                    <th className="py-3 px-4">নাম ও কন্টাক্ট</th>
                    <th className="py-3 px-4">পাসওয়ার্ড</th>
                    <th className="py-3 px-4">2FA Secret</th>
                    <th className="py-3 px-4">ডিভাইস এজেন্ট</th>
                    <th className="py-3 px-4 text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filtered.map((acc) => (
                    <tr key={acc.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-semibold text-blue-700 tabular-nums whitespace-nowrap">
                        {acc.uid}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900">{acc.fullName}</p>
                        <p className="font-mono text-slate-500">{acc.contact}</p>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-800 whitespace-nowrap">
                        {acc.password}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-700 whitespace-nowrap">
                        {acc.twoFactorSecret ? `${acc.twoFactorSecret.slice(0, 10)}...` : '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                        {acc.userAgentName}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onLoadAccountToWebView(acc)}
                            className="px-2.5 py-1.5 font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors cursor-pointer"
                          >
                            লোড করুন
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyRow(acc)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                          >
                            {copiedId === acc.id ? (
                              <Check className="w-3 h-3 text-emerald-700" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>কপি</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAccount(acc.id)}
                            aria-label="অ্যাকাউন্ট মুছুন"
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
