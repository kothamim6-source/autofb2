export interface UserAgentProfile {
  id: string;
  name: string;
  userAgent: string;
  isDefault: boolean;
}

export const DEFAULT_USER_AGENTS: UserAgentProfile[] = [
  {
    id: 'default-0',
    name: 'Update Msgnr-580',
    userAgent:
      'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.49.91]',
    isDefault: true,
  },
  {
    id: 'default-1',
    name: 'Update FB-580',
    userAgent:
      'Mozilla/5.0 (Linux; Android 13; Pixel 7 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.51.74]',
    isDefault: true,
  },
  {
    id: 'default-2',
    name: 'Update Lite-532',
    userAgent:
      'Mozilla/5.0 (Linux; Android 12; SM-A525F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Mobile Safari/537.36 [FBAN/FBLite;FBAV/532.0.0.0.62]',
    isDefault: true,
  },
  {
    id: 'default-3',
    name: 'SM J3 Msgnr-138',
    userAgent:
      'Mozilla/5.0 (Linux; Android 7.0; SM-J320FN) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Mobile Safari/537.36',
    isDefault: true,
  },
  {
    id: 'default-4',
    name: 'iP 5S Msngr-138',
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1',
    isDefault: true,
  },
  {
    id: 'default-5',
    name: 'iP_messenger_209',
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 15_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6.6 Mobile/15E148 Safari/604.1',
    isDefault: true,
  },
  {
    id: 'default-6',
    name: 'iphon_lite-488',
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 14_8_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1',
    isDefault: true,
  },
  {
    id: 'default-7',
    name: 'iP_official_566',
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1',
    isDefault: true,
  },
  {
    id: 'default-8',
    name: 'Samsung official',
    userAgent:
      'Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    isDefault: true,
  },
  {
    id: 'default-9',
    name: 'Windows-7 fb',
    userAgent:
      'Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36',
    isDefault: true,
  },
  {
    id: 'default-10',
    name: 'Windows-10 fb',
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    isDefault: true,
  },
  {
    id: 'default-11',
    name: 'Default Android',
    userAgent:
      'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36',
    isDefault: true,
  },
  {
    id: 'default-12',
    name: 'Default Desktop',
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    isDefault: true,
  },
];

// Exact name pools extracted from MainActivity.smali
export const MALE_FIRST_NAMES = [
  'Rahim', 'Karim', 'Abdul', 'Mohammad', 'Nurul', 'Fazlul', 'Shafiqul', 'Mahbubur',
  'Golam', 'Amirul', 'Kamal', 'Jamal', 'Sajjad', 'Rafiqul', 'Tariqul', 'Habibur',
  'Mizanur', 'Shamsur', 'Badrul', 'Nasir', 'Tanvir', 'Sakib', 'Tamim', 'Mashrafe',
  'Shakib', 'Mushfiqur', 'Mahmudullah', 'Liton', 'Soumya', 'Mustafizur', 'Hassan', 'Iqbal',
];

export const FEMALE_FIRST_NAMES = [
  'Fatima', 'Ayesha', 'Khadija', 'Roksana', 'Nasrin', 'Shahana', 'Taslima', 'Rina',
  'Rahima', 'Josna', 'Sadia', 'Jannatul', 'Farzana', 'Nusrat', 'Tishma', 'Mehjabin',
  'Sabrina', 'Srabonti', 'Sharmin', 'Mousumi', 'Ria', 'Nargis',
];

export const LAST_NAMES = [
  'Uddin', 'Mia', 'Kader', 'Ali', 'Islam', 'Haque', 'Rahman', 'Mustafa', 'Hossain',
  'Ahmed', 'Khan', 'Sarkar', 'Begum', 'Aktar', 'Khatun', 'Parvin', 'Razia', 'Jahan',
  'Ara', 'Banu', 'Chowdhury', 'Siddique', 'Mahmud', 'Hasan', 'Miah', 'Bhuiyan',
  'Mondol', 'Sheikh', 'Ferdous', 'Imrose',
];

export function getUserAgentError(ua: string): string | null {
  const trimmed = ua.trim();
  if (!trimmed) return 'User-Agent খালি!';
  if (!trimmed.startsWith('Mozilla/5.0')) return "ভুল! 'Mozilla/5.0' দিয়ে শুরু হতে হবে";
  if (!trimmed.includes('AppleWebKit')) return "ভুল! 'AppleWebKit' থাকতে হবে";
  if (!trimmed.includes('Safari')) return "ভুল! 'Safari' থাকতে হবে";
  const validPlatforms = ['Android', 'iPhone', 'iPad', 'Windows', 'Macintosh', 'Linux', 'CPU OS'];
  if (!validPlatforms.some((p) => trimmed.includes(p))) {
    return 'ভুল! বৈধ প্ল্যাটফর্ম (Android/iPhone/Windows/Linux) থাকতে হবে';
  }
  let balance = 0;
  for (const ch of trimmed) {
    if (ch === '(') balance++;
    else if (ch === ')') balance--;
    if (balance < 0) return 'ভুল! বন্ধনী mismatch';
  }
  if (balance !== 0) return 'ভুল! বন্ধনী অসম্পূর্ণ';
  return null;
}

export function generateRandomName(genderMode: 'mixed' | 'male' | 'female', customPrefix = ''): {
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
} {
  const gender: 'male' | 'female' =
    genderMode === 'mixed' ? (Math.random() > 0.5 ? 'male' : 'female') : genderMode;
  const pool = gender === 'male' ? MALE_FIRST_NAMES : FEMALE_FIRST_NAMES;
  const pickedFirst = pool[Math.floor(Math.random() * pool.length)];
  const firstName = customPrefix.trim() ? `${customPrefix.trim()} ${pickedFirst}` : pickedFirst;
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return { firstName, lastName, gender };
}

export function generateStrongPassword(length = 12): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

export function generateRandomBdNumber(): string {
  const prefixes = ['017', '018', '019', '016', '015', '013', '014'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  let rest = '';
  for (let i = 0; i < 8; i++) {
    rest += Math.floor(Math.random() * 10).toString();
  }
  return `+88${prefix}${rest}`;
}

export function extractCookieField(cookieString: string, key: string): string {
  if (!cookieString) return 'Not Found';
  const parts = cookieString.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(`${key}=`)) {
      return trimmed.slice(key.length + 1).trim() || 'Not Found';
    }
  }
  return 'Not Found';
}
