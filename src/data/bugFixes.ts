export type FixCategory = 'all' | 'crash' | 'js' | 'totp' | 'lifecycle';

export interface BugFixItem {
  id: string;
  indexLabel: string;
  title: string;
  methodName: string;
  category: Exclude<FixCategory, 'all'>;
  categoryLabel: string;
  severityLabel: string;
  problemSummary: string;
  solutionSummary: string;
  beforeCode: string;
  afterCode: string;
}

export const FIX_CATEGORIES: { id: FixCategory; label: string }[] = [
  { id: 'all', label: 'সবগুলো (১০)' },
  { id: 'crash', label: 'ক্র্যাশ সুরক্ষা' },
  { id: 'js', label: 'JS ও অটোমেশন' },
  { id: 'totp', label: '2FA ও সেভিং' },
  { id: 'lifecycle', label: 'লাইফসাইকেল ও UI' },
];

export const BUG_FIXES: BugFixItem[] = [
  {
    id: 'extract-value-npe',
    indexLabel: '01',
    title: 'extractValue()-এ NullPointerException ফিক্স',
    methodName: 'extractValue',
    category: 'crash',
    categoryLabel: 'ক্র্যাশ সুরক্ষা',
    severityLabel: 'Critical Crash',
    problemSummary:
      'CookieManager.getCookie() কোনো কুকি না পেলে null রিটার্ন করে। আগের কোডে সরাসরি p1.split(";") ও p2.length() কল করায় অ্যাপ ক্র্যাশ করত।',
    solutionSummary:
      'শুরুতেই cookieString (p1) ও key (p2) null বা খালি কি না চেক করে নিরাপদে "Not Found" রিটার্ন করা হয়েছে।',
    beforeCode: `.method private extractValue(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .registers 7

    .line 1554
    const-string v0, ";"
    invoke-virtual {p1, v0}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;`,
    afterCode: `.method private extractValue(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .registers 7

    if-eqz p1, :cond_ev_nf
    if-eqz p2, :cond_ev_nf
    invoke-virtual {p2}, Ljava/lang/String;->isEmpty()Z
    move-result v0
    if-eqz v0, :cond_ev_go

    :cond_ev_nf
    const-string p1, "Not Found"
    return-object p1

    :cond_ev_go
    const-string v0, ";"
    invoke-virtual {p1, v0}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;`,
  },
  {
    id: 'back-pressed-npe',
    indexLabel: '02',
    title: 'onBackPressed()-এ WebView Null চেক',
    methodName: 'onBackPressed',
    category: 'crash',
    categoryLabel: 'ক্র্যাশ সুরক্ষা',
    severityLabel: 'Critical Crash',
    problemSummary:
      'onCreate()-এ WebView ইনিশিয়ালাইজ হতে ব্যর্থ হলে webView ফিল্ড null থাকে। তখন Back বাটন চাপলে webView.canGoBack() থেকে NullPointerException হতো।',
    solutionSummary:
      'canGoBack() কল করার আগে if-eqz v0 গার্ড যোগ করা হয়েছে, যাতে webView null থাকলে নিরাপদে super.onBackPressed() চলে।',
    beforeCode: `.method public onBackPressed()V
    .registers 2
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;
    invoke-virtual {v0}, Landroid/webkit/WebView;->canGoBack()Z
    move-result v0
    if-eqz v0, :cond_e`,
    afterCode: `.method public onBackPressed()V
    .registers 2
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;
    if-eqz v0, :cond_e
    invoke-virtual {v0}, Landroid/webkit/WebView;->canGoBack()Z
    move-result v0
    if-eqz v0, :cond_e`,
  },
  {
    id: 'clipboard-npe',
    indexLabel: '03',
    title: 'copyToClipboard() ও setButtonAnimation() Null গার্ড',
    methodName: 'copyToClipboard',
    category: 'crash',
    categoryLabel: 'ক্র্যাশ সুরক্ষা',
    severityLabel: 'Stability',
    problemSummary:
      'getSystemService("clipboard") বা findViewById() থেকে null পেলে setPrimaryClip() এবং setOnTouchListener() ক্র্যাশ করতে পারত।',
    solutionSummary:
      'ClipboardManager এবং Button অবজেক্ট দুটোতেই null চেক (:cond_clip_ret ও :cond_anim_ret) যোগ করা হয়েছে।',
    beforeCode: `    check-cast v0, Landroid/content/ClipboardManager;
    invoke-static {p1, p2}, Landroid/content/ClipData;->newPlainText(...)
    move-result-object p1
    invoke-virtual {v0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V
    return-void`,
    afterCode: `    check-cast v0, Landroid/content/ClipboardManager;
    if-eqz v0, :cond_clip_ret
    invoke-static {p1, p2}, Landroid/content/ClipData;->newPlainText(...)
    move-result-object p1
    invoke-virtual {v0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V
    :cond_clip_ret
    return-void`,
  },
  {
    id: 'js-string-escape',
    indexLabel: '04',
    title: 'escapeJsString() দিয়ে JS SyntaxError সমাধান',
    methodName: 'escapeJsString',
    category: 'js',
    categoryLabel: 'JS ও অটোমেশন',
    severityLabel: 'Critical Logic',
    problemSummary:
      'savedNumber বা savedPassword সরাসরি single-quoted JS স্ট্রিংয়ে বসানো হতো। পাসওয়ার্ডে quote (\'), backslash (\\), বা নতুন লাইন থাকলে পুরো JS স্ক্রিপ্ট ভেঙে যেত।',
    solutionSummary:
      'নতুন escapeJsString(String) হেল্পার মেথড তৈরি করে performAutoCretAutomation()-এ সব savedNumber ও savedPassword ইনপুট এস্কেপ করা হয়েছে।',
    beforeCode: `    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;
    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;`,
    afterCode: `    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;
    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;
    move-result-object v6
    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;`,
  },
  {
    id: 'autocret-timing-submit',
    indexLabel: '05',
    title: 'AutoCret টাইমিং, WebView গার্ড ও Safe Submit',
    methodName: 'performAutoCretAutomation',
    category: 'js',
    categoryLabel: 'JS ও অটোমেশন',
    severityLabel: 'Automation Fix',
    problemSummary:
      'WebView null চেক ছিল না, nativeSetter প্রপার্টি না পেলে JS এরর দিত, 30ms ব্যবধানে সব স্টেপ একসাথে চলত, এবং বাটন না পেলে অন্ধভাবে forms[0].submit() হয়ে পেজ রিলোড হতো।',
    solutionSummary:
      'WebView null গার্ড, safe PropertyDescriptor চেক, ধাপে ধাপে 200ms–2000ms ইন্টারভ্যাল, এবং forms[0].submit()-এর বদলে ফর্ম সাবমিট বাটন ক্লিক যোগ করা হয়েছে।',
    beforeCode: `    var nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    nativeSetter.call(el, value);
    ...
    if(forms.length > 0) { forms[0].submit(); return true; }`,
    afterCode: `    var desc = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
    if(!desc || !desc.set) return false;
    desc.set.call(el, value);
    ...
    if(forms.length > 0) { var btn = forms[0].querySelector('button[type="submit"], input[type="submit"]'); if(btn) { btn.click(); return true; } }`,
  },
  {
    id: 'totp-locale',
    indexLabel: '06',
    title: 'generateTOTP()-এ Locale.US ফিক্স',
    methodName: 'generateTOTP',
    category: 'totp',
    categoryLabel: '2FA ও সেভিং',
    severityLabel: 'Locale Bug',
    problemSummary:
      'String.format("%06d", ...) ডিফল্ট Locale ব্যবহার করায় বাংলা বা আরবি ফোনে ইংরেজি 0-9 এর বদলে বাংলা/আরবি ডিজিট (যেমন ০১২৩৪৫) তৈরি হতো।',
    solutionSummary:
      'String.format(Locale.US, "%06d", ...) ব্যবহার করা হয়েছে যাতে সব ভাষার ডিভাইসেই সঠিক ASCII 6-ডিজিট OTP তৈরি হয়।',
    beforeCode: `    const-string v0, "%06d"
    ...
    aput-object v3, v2, p1
    invoke-static {v0, v2}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;`,
    afterCode: `    const-string v0, "%06d"
    ...
    aput-object v3, v2, p1
    sget-object p1, Ljava/util/Locale;->US:Ljava/util/Locale;
    invoke-static {p1, v0, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;`,
  },
  {
    id: 'base32-whitespace',
    indexLabel: '07',
    title: 'base32Decode()-এ স্পেস ও হাইফেন হ্যান্ডলিং',
    methodName: 'base32Decode',
    category: 'totp',
    categoryLabel: '2FA ও সেভিং',
    severityLabel: 'Input Bug',
    problemSummary:
      'পেস্ট করা 2FA Secret Key-তে স্পেস বা ড্যাশ (-) থাকলে base32Decode() তা পরিষ্কার করত না এবং null রিটার্ন করত। পাশাপাশি null ইনপুট চেকও ছিল না।',
    solutionSummary:
      'null চেক যোগ করে "[=\\\\s-]" রেজেক্স দিয়ে সমান চিহ্ন, স্পেস ও হাইফেন রিমুভ করা হয়েছে এবং Locale.US-এ uppercase করা হয়েছে।',
    beforeCode: `    const-string v2, "="
    const-string v3, ""
    invoke-virtual {p1, v2, v3}, Ljava/lang/String;->replaceAll(...)
    move-result-object p1
    invoke-virtual {p1}, Ljava/lang/String;->toUpperCase()Ljava/lang/String;`,
    afterCode: `    if-nez p1, :cond_b32_ok
    return-object v0
    :cond_b32_ok
    const-string v1, "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
    const-string v2, "[=\\\\s-]"
    const-string v3, ""
    invoke-virtual {p1, v2, v3}, Ljava/lang/String;->replaceAll(...)
    move-result-object p1
    sget-object v2, Ljava/util/Locale;->US:Ljava/util/Locale;
    invoke-virtual {p1, v2}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;`,
  },
  {
    id: 'custom-agents-save',
    indexLabel: '08',
    title: 'saveCustomAgents() ডায়নামিক ইনডেক্স ও Delimiter সুরক্ষা',
    methodName: 'saveCustomAgents',
    category: 'totp',
    categoryLabel: '2FA ও সেভিং',
    severityLabel: 'Data Integrity',
    problemSummary:
      'ডিফল্ট এজেন্ট সংখ্যা 13 (0xd) হার্ডকোড করা ছিল এবং ইনপুটে "||" থাকলে সেপারেটর ভেঙে নাম ও User-Agent এলোমেলো হয়ে যেত।',
    solutionSummary:
      'defaultAgentCount ফিল্ড দিয়ে ডায়নামিকভাবে ডিফল্ট সংখ্যা ট্র্যাক করা হয়েছে এবং সেভ করার সময় "||" স্যানিটাইজ করা হয়েছে।',
    beforeCode: `    const/16 v3, 0xd
    const/16 v4, 0xd
    ...
    check-cast v5, Ljava/lang/String;
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;`,
    afterCode: `    iget v3, p0, Lcom/cookies/tool/fb/MainActivity;->defaultAgentCount:I
    move v4, v3
    ...
    check-cast v5, Ljava/lang/String;
    const-string v6, " "
    invoke-virtual {v5, v0, v6}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;
    move-result-object v5
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;`,
  },
  {
    id: 'modern-ui-fallback',
    indexLabel: '09',
    title: '৮টি প্যাচড ডায়ালগ ও টোস্ট মেথডে Safe Fallback',
    methodName: 'showOtpDialog',
    category: 'lifecycle',
    categoryLabel: 'লাইফসাইকেল ও UI',
    severityLabel: 'Compatibility',
    problemSummary:
      'ModernUiHelper কলের পর সরাসরি return-void থাকায় নিচের ২,৫০০+ লাইন অকেজো (Dead Code) হয়ে ছিল, আর ModernUiHelper কোনো এরর দিলে অ্যাপ ক্র্যাশ করত।',
    solutionSummary:
      '৮টি UI মেথড ও FloatingMenuController.attach()-কে try/catch Throwable ব্লকে রাখা হয়েছে; ModernUiHelper কাজ করলে সেটি চলবে, ব্যর্থ হলে বিল্ট-ইন ডায়ালগ/টোস্ট ফলব্যাক হবে।',
    beforeCode: `    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showOtpDialog(Landroid/app/Activity;)V

    return-void`,
    afterCode: `    :try_start_ui_4
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showOtpDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_4
    .catch Ljava/lang/Throwable; {:try_start_ui_4 .. :try_end_ui_4} :catch_ui_4

    :catch_ui_4
    nop`,
  },
  {
    id: 'ondestroy-cleanup',
    indexLabel: '10',
    title: 'onDestroy() ওভাররাইড ও মেমোরি লিক প্রতিরোধ',
    methodName: 'onDestroy',
    category: 'lifecycle',
    categoryLabel: 'লাইফসাইকেল ও UI',
    severityLabel: 'Lifecycle',
    problemSummary:
      'Activity বন্ধ হলেও autoHandler.postDelayed(..., 3000) চলতে থাকত এবং WebView.destroy() কল হতো না, যা মেমোরি লিক ও ব্যাকগ্রাউন্ড ক্র্যাশ ঘটাতে পারে।',
    solutionSummary:
      'নতুন onDestroy() মেথড যোগ করে সব পেন্ডিং Handler কলব্যাক বাতিল ও WebView নিরাপদে destroy করা হয়েছে।',
    beforeCode: `# Missing onDestroy() override
# Pending autoHandler callbacks & WebView instances stayed alive after Activity exit.`,
    afterCode: `.method protected onDestroy()V
    .registers 3
    .annotation runtime Ljava/lang/Override;
    .end annotation

    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->autoHandler:Landroid/os/Handler;
    const/4 v1, 0x0
    if-eqz v0, :cond_no_handler
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V
    :cond_no_handler
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;
    if-eqz v0, :cond_no_webview
    :try_start_wv
    invoke-virtual {v0}, Landroid/webkit/WebView;->stopLoading()V
    invoke-virtual {v0}, Landroid/webkit/WebView;->destroy()V
    :try_end_wv
    .catch Ljava/lang/Exception; {:try_start_wv .. :try_end_wv} :catch_wv
    goto :goto_wv_done
    :catch_wv
    nop
    :goto_wv_done
    iput-object v1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;
    :cond_no_webview
    invoke-super {p0}, Landroidx/appcompat/app/AppCompatActivity;->onDestroy()V
    return-void
.end method`,
  },
];
