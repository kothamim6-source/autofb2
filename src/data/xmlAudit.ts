export interface ResourceTypeAudit {
  typeId: string;
  typeName: string;
  fileCount: number;
  entryCount: number;
  idRange: string;
  defaultPublic: string;
  statusLabel: string;
  note: string;
}

export interface SmaliResourceRef {
  hexId: string;
  resType: 'layout' | 'drawable' | 'id';
  resName: string;
  usage: string;
}

export interface XmlObservation {
  id: string;
  title: string;
  severity: string;
  detail: string;
  copyLabel?: string;
  copySnippet?: string;
}

export const XML_AUDIT_SUMMARY = {
  totalXmlFiles: 158,
  typeInfoCount: 14,
  resourceFileCount: 143,
  packageInfoFile: 'package-info.xml (0x7f · com.fast.create.tool)',
  totalResourceEntries: 1890,
  xmlSyntaxErrors: 0,
  idSequenceErrors: 0,
  brokenCrossRefs: 0,
  smaliIdCount: 20,
  smaliIdMatched: 20,
};

export const RESOURCE_TYPE_AUDIT: ResourceTypeAudit[] = [
  {
    typeId: '0x01',
    typeName: 'attr',
    fileCount: 2,
    entryCount: 477,
    idRange: '0x7f010000 – 0x7f0101dc',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'সব ৪৭৭টি attribute-এর format ও enum/flags ভ্যালিড',
  },
  {
    typeId: '0x02',
    typeName: 'drawable',
    fileCount: 16,
    entryCount: 173,
    idRange: '0x7f020000 – 0x7f0200ac',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'MainActivity-এর ৭টি ও ১৮টি নতুন মড drawable (public="false") যুক্ত আছে',
  },
  {
    typeId: '0x03',
    typeName: 'mipmap',
    fileCount: 7,
    entryCount: 3,
    idRange: '0x7f030000 – 0x7f030002',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'anydpi-v26 ও mdpi–xxxhdpi আইকন ডিক্লেয়ার করা আছে',
  },
  {
    typeId: '0x04',
    typeName: 'layout',
    fileCount: 6,
    entryCount: 59,
    idRange: '0x7f040000 – 0x7f04003a',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'activity_main (0x7f04001c) ও সব ডায়ালগ লেআউট বিদ্যমান',
  },
  {
    typeId: '0x05',
    typeName: 'anim',
    fileCount: 2,
    entryCount: 16,
    idRange: '0x7f050000 – 0x7f05000f',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '১৬টি অ্যানিমেশন পাথ সম্পূর্ণ ম্যাচ করেছে',
  },
  {
    typeId: '0x06',
    typeName: 'animator',
    fileCount: 2,
    entryCount: 10,
    idRange: '0x7f060000 – 0x7f060009',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '১০টি Material অ্যানিমেটর এন্ট্রি সঠিক রয়েছে',
  },
  {
    typeId: '0x08',
    typeName: 'dimen',
    fileCount: 7,
    entryCount: 215,
    idRange: '0x7f080000 – 0x7f0800d6',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '৭টি কোয়ালিফায়ার ফাইলে সব dp/sp/px ভ্যালু নির্ভুল',
  },
  {
    typeId: '0x09',
    typeName: 'id',
    fileCount: 2,
    entryCount: 233,
    idRange: '0x7f090000 – 0x7f0900e8',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'MainActivity-এর ১২টি ও ২৪টি নতুন FloatingMenu/Proxy ID সঠিক',
  },
  {
    typeId: '0x0a',
    typeName: 'style',
    fileCount: 15,
    entryCount: 496,
    idRange: '0x7f0a0000 – 0x7f0a01ef',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'কোনো parent সাইকেল বা অনুপস্থিত attr রেফারেন্স নেই',
  },
  {
    typeId: '0x0b',
    typeName: 'color',
    fileCount: 3,
    entryCount: 130,
    idRange: '0x7f0b0000 – 0x7f0b0081',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: 'সব হেক্স কালার, @color রেফারেন্স ও color-v23 সিলেক্টর ঠিক আছে',
  },
  {
    typeId: '0x0c',
    typeName: 'integer',
    fileCount: 3,
    entryCount: 15,
    idRange: '0x7f0c0000 – 0x7f0c000e',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '১৫টি ইন্টিজার কনস্ট্যান্ট ও sw600dp ওভাররাইড সঠিক',
  },
  {
    typeId: '0x0d',
    typeName: 'bool',
    fileCount: 3,
    entryCount: 4,
    idRange: '0x7f0d0000 – 0x7f0d0003',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '৪টি boolean ভ্যালু ও port কোয়ালিফায়ার সঠিক',
  },
  {
    typeId: '0x0e',
    typeName: 'string',
    fileCount: 87,
    entryCount: 55,
    idRange: '0x7f0e0000 – 0x7f0e0036',
    defaultPublic: 'true',
    statusLabel: 'সঠিক (০ ত্রুটি)',
    note: '৮৬টি লোকেল ফাইলে সব ফরম্যাট স্পেসিফায়ার (%s/%d) সঠিক',
  },
  {
    typeId: '0x0f',
    typeName: 'raw',
    fileCount: 2,
    entryCount: 4,
    idRange: '0x7f0f0000 – 0x7f0f0003',
    defaultPublic: 'unset',
    statusLabel: 'সঠিক (ঐচ্ছিক নোট)',
    note: 'sfx_click, sfx_start, sfx_success, suspend_alert যুক্ত আছে',
  },
];

export const SMALI_RESOURCE_REFS: SmaliResourceRef[] = [
  { hexId: '0x7f04001c', resType: 'layout', resName: 'activity_main', usage: 'setContentView()' },
  { hexId: '0x7f02006f', resType: 'drawable', resName: 'ic_auto', usage: 'Auto Create বাটন আইকন' },
  { hexId: '0x7f020070', resType: 'drawable', resName: 'ic_close', usage: 'ক্লোজ বাটন আইকন' },
  { hexId: '0x7f020071', resType: 'drawable', resName: 'ic_copy', usage: 'কপি বাটন আইকন' },
  { hexId: '0x7f020072', resType: 'drawable', resName: 'ic_delete', usage: 'ডিলিট / ক্লিয়ার আইকন' },
  { hexId: '0x7f020074', resType: 'drawable', resName: 'ic_key', usage: 'পাসওয়ার্ড / 2FA কী আইকন' },
  { hexId: '0x7f02007d', resType: 'drawable', resName: 'ic_refresh', usage: 'রিলোড বাটন আইকন' },
  { hexId: '0x7f02007e', resType: 'drawable', resName: 'ic_set', usage: 'সেটিংস বাটন আইকন' },
  { hexId: '0x7f09009d', resType: 'id', resName: 'btn_uid', usage: 'UID কপি বাটন' },
  { hexId: '0x7f09009e', resType: 'id', resName: 'btn_cookies', usage: 'Cookies কপি বাটন' },
  { hexId: '0x7f09009f', resType: 'id', resName: 'btn_2fa', usage: '2FA সেট বাটন' },
  { hexId: '0x7f0900a0', resType: 'id', resName: 'btn_otp', usage: 'OTP ডায়ালগ বাটন' },
  { hexId: '0x7f0900a1', resType: 'id', resName: 'webview', usage: 'মূল WebView কন্টেইনার' },
  { hexId: '0x7f0900a2', resType: 'id', resName: 'btn_autocret', usage: 'Auto Create টগল বাটন' },
  { hexId: '0x7f0900a3', resType: 'id', resName: 'btn_number', usage: 'নাম্বার ইনপুট/কপি বাটন' },
  { hexId: '0x7f0900a4', resType: 'id', resName: 'btn_pw', usage: 'পাসওয়ার্ড সেট বাটন' },
  { hexId: '0x7f0900a5', resType: 'id', resName: 'btn_desktop', usage: 'ডেস্কটপ মোড বাটন' },
  { hexId: '0x7f0900a6', resType: 'id', resName: 'btn_agent', usage: 'User-Agent ডায়ালগ বাটন' },
  { hexId: '0x7f0900a7', resType: 'id', resName: 'btn_reload', usage: 'WebView রিলোড বাটন' },
  { hexId: '0x7f0900a8', resType: 'id', resName: 'btn_clear', usage: 'ডাটা/কুকিজ ক্লিয়ার বাটন' },
];

export const XML_OBSERVATIONS: XmlObservation[] = [
  {
    id: 'package-namespace',
    title: 'package-info.xml ও MainActivity প্যাকেজ ভিন্ন (স্বাভাবিক মড বিন্যাস)',
    severity: 'তথ্যমূলক নোট',
    detail:
      'package-info.xml-এ অ্যাপ প্যাকেজ id="0x7f" name="com.fast.create.tool" দেওয়া আছে, আর MainActivity.smali আছে com.cookies.tool.fb প্যাকেজে। MainActivity সরাসরি হেক্স ID ব্যবহার করে (কোনো R$ ক্লাস রেফারেন্স নেই), তাই AndroidManifest.xml-এ package="com.fast.create.tool" ও Activity-তে পুরো নাম থাকলে কোনো সমস্যা হবে না।',
  },
  {
    id: 'raw-default-public',
    title: 'res/raw/type-info.xml-এ defaultPublic="true" অনুপস্থিত (ঐচ্ছিক)',
    severity: 'ঐচ্ছিক সামঞ্জস্য',
    detail:
      'বাকি ১৩টি type-info.xml ফাইলে defaultPublic="true" থাকলেও raw-এর type-info.xml (id="0x0f")-এ অ্যাট্রিবিউটটি নেই। REAndroid সাধারণত এটি নিজেই হ্যান্ডেল করে, তবে চাইলে নিচের ক্লিন ভার্সনটি কপি করে ব্যবহার করতে পারেন।',
    copyLabel: 'raw type-info.xml কপি',
    copySnippet: `<?xml version='1.0' encoding='utf-8' ?>
<type id="0x0f" defaultPublic="true">
    <entry id="0x7f0f0000" name="sfx_click" />
    <entry id="0x7f0f0001" name="sfx_start" />
    <entry id="0x7f0f0002" name="sfx_success" />
    <entry id="0x7f0f0003" name="suspend_alert" />
</type>`,
  },
  {
    id: 'res-binary-assets',
    title: 'নতুন মড অ্যাসেট ফাইলগুলো res/ ফোল্ডারে থাকা আবশ্যক',
    severity: 'বিল্ড চেকলিস্ট',
    detail:
      'drawable.xml (১৮টি নতুন XML/PNG যেমন badge_pro_bg, btn_primary_pill, ic_fab_logo.png), raw.xml (৪টি .mp3 অডিও ফাইল), ও activity_main.xml-এ ২৪টি নতুন ID (যেমন fab_menu_btn, proxy_hud_bar) APK বিল্ডের সময় res/ ডিরেক্টরিতে উপস্থিত থাকতে হবে।',
  },
];

export const FULL_AUDIT_REPORT_TEXT = `=== APK Resource & XML Audit Report ===
Total XML Files Checked: 158 (1 package-info + 14 type-info + 143 resource XMLs)
Total Resource Entries: 1,890 (0x01 attr .. 0x0f raw)
XML Well-Formedness Errors: 0
type-info ID Sequence / Duplicate Errors: 0
Broken @type/name or ?attr Cross-References: 0
MainActivity.smali Hex Resource IDs Matched: 20 / 20 (100%)

Notes:
1. package-info.xml specifies package="com.fast.create.tool" (0x7f), while MainActivity.smali is in Lcom/cookies/tool/fb/MainActivity; (valid when AndroidManifest declares full activity class name).
2. 42 new mod entries (18 drawable public="false", 24 id public="false") + 4 raw audio entries (0x7f0f0000-0x7f0f0003) are properly indexed in type-info.
3. Optional: type-info for raw (0x0f) omits defaultPublic="true" (works in REAndroid, optional to add).
`;
