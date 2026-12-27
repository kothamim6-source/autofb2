package com.fast.create.tool;

import android.annotation.SuppressLint;
import android.app.Dialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.Editable;
import android.text.InputType;
import android.text.TextUtils;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.HttpAuthHandler;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.AppCompatButton;
import androidx.webkit.ProxyConfig;
import androidx.webkit.ProxyController;
import androidx.webkit.WebViewFeature;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {
    private static final String PREFS_NAME = "AgentPrefs";
    private static final String TARGET_URL = "https://m.facebook.com/";

    private WebView webView;
    private CookieManager cookieManager;
    private SharedPreferences prefs;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ExecutorService networkExecutor = Executors.newSingleThreadExecutor();
    private final Random random = new Random();

    private ScrollView menuCard;
    private LinearLayout mainMenuPanel;
    private LinearLayout settingsPanel;
    private LinearLayout proxyHudBar;
    private TextView proxyHudText;
    private LinearLayout autoStepBanner;
    private TextView autoStepText;
    private TextView toastBanner;
    private TextView tvMenuTitle;
    private Button btnDesktop;
    private Button btnSoundToggle;
    private Button btnStartAutoCta;

    private final List<String> deviceNames = new ArrayList<>();
    private final List<String> userAgents = new ArrayList<>();
    private int defaultAgentCount = 0;
    private int selectedAgentIndex = 0;
    private boolean isDesktopMode = false;
    private boolean sfxEnabled = true;

    private String savedNumber = "";
    private String savedPassword = "";
    private String saved2faSecret = "";
    private String genderMode = "mixed";
    private String namePrefix = "";
    private String tempMailSid = "";
    private String tempMailAddr = "";
    private String contactSource = "number";
    private String proxyAuthUser = "";
    private String proxyAuthPass = "";

    private boolean isAutoRunning = false;
    private int autoTickCount = 0;
    private String autoFirst = "";
    private String autoLast = "";
    private String autoContact = "";
    private String autoPass = "";
    private String autoDay = "14";
    private String autoMonth = "6";
    private String autoYear = "1999";
    private boolean autoIsFemale = false;
    private boolean autoClickedReg = false;
    private boolean autoFilledName = false;
    private boolean autoFilledDob = false;
    private boolean autoFilledGender = false;
    private boolean autoFilledContact = false;
    private boolean autoFilledPass = false;

    private Runnable hideToastRunnable;
    private Runnable autoLoopRunnable;

    private static final String[] MALE_FIRST = {
        "Rahim", "Karim", "Abdul", "Mohammad", "Nurul", "Fazlul", "Shafiqul", "Mahbubur",
        "Tanvir", "Sakib", "Tamim", "Mashrafe", "Shakib", "Mushfiqur", "Hassan", "Iqbal"
    };
    private static final String[] FEMALE_FIRST = {
        "Fatima", "Ayesha", "Khadija", "Roksana", "Nasrin", "Sadia", "Jannatul", "Farzana", "Nusrat", "Mehjabin"
    };
    private static final String[] LAST_NAMES = {
        "Uddin", "Ali", "Islam", "Haque", "Rahman", "Hossain", "Ahmed", "Khan", "Chowdhury", "Mahmud", "Hasan", "Sheikh"
    };

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        savedNumber = prefs.getString("saved_number", "");
        savedPassword = prefs.getString("saved_password", "");
        saved2faSecret = prefs.getString("saved_2fa", "");
        genderMode = prefs.getString("gender_mode", "mixed");
        namePrefix = prefs.getString("name_prefix", "");
        sfxEnabled = prefs.getBoolean("sfx_enabled", true);
        contactSource = prefs.getString("contact_source", "number");
        tempMailAddr = prefs.getString("temp_mail_addr", "");

        loadDefaultAgents();
        loadCustomAgents();
        selectedAgentIndex = Math.min(prefs.getInt("selected_agent_idx", 0), Math.max(0, userAgents.size() - 1));

        webView = findViewById(R.id.webview);
        menuCard = findViewById(R.id.menu_card);
        mainMenuPanel = findViewById(R.id.panel_main_menu);
        settingsPanel = findViewById(R.id.panel_settings_menu);
        proxyHudBar = findViewById(R.id.proxy_hud_bar);
        proxyHudText = findViewById(R.id.proxy_hud_text);
        autoStepBanner = findViewById(R.id.auto_step_banner);
        autoStepText = findViewById(R.id.auto_step_text);
        toastBanner = findViewById(R.id.toast_banner);
        tvMenuTitle = findViewById(R.id.tv_menu_title);
        btnDesktop = findViewById(R.id.btn_desktop);
        btnSoundToggle = findViewById(R.id.btn_sound_toggle);
        btnStartAutoCta = findViewById(R.id.btn_start_auto_cta);

        updateSoundToggleUi();

        cookieManager = CookieManager.getInstance();
        cookieManager.setAcceptCookie(true);
        cookieManager.setAcceptThirdPartyCookies(webView, true);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setLayoutAlgorithm(WebSettings.LayoutAlgorithm.TEXT_AUTOSIZING);
        settings.setTextZoom(100);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        webView.setScrollBarStyle(View.SCROLLBARS_INSIDE_OVERLAY);
        settings.setUserAgentString(userAgents.get(selectedAgentIndex));
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                return !("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme));
            }

            @Override
            public void onReceivedHttpAuthRequest(WebView view, HttpAuthHandler handler, String host, String realm) {
                if (!proxyAuthUser.isEmpty()) {
                    handler.proceed(proxyAuthUser, proxyAuthPass);
                } else {
                    super.onReceivedHttpAuthRequest(view, handler, host, realm);
                }
            }
        });
        webView.loadUrl(TARGET_URL);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (menuCard != null && menuCard.getVisibility() == View.VISIBLE) {
                    if (settingsPanel.getVisibility() == View.VISIBLE) {
                        settingsPanel.setVisibility(View.GONE);
                        mainMenuPanel.setVisibility(View.VISIBLE);
                        tvMenuTitle.setText("19-20Auto fb");
                    } else {
                        menuCard.setVisibility(View.GONE);
                    }
                    SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                    return;
                }
                if (webView != null && webView.canGoBack()) {
                    webView.goBack();
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                }
            }
        });

        wireButtons();
    }

    private void wireButtons() {
        findViewById(R.id.fab_menu_btn).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            if (menuCard.getVisibility() == View.VISIBLE) {
                menuCard.setVisibility(View.GONE);
            } else {
                menuCard.setVisibility(View.VISIBLE);
            }
        });

        findViewById(R.id.btn_menu_close).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            menuCard.setVisibility(View.GONE);
        });

        btnSoundToggle.setOnClickListener(v -> {
            sfxEnabled = !sfxEnabled;
            prefs.edit().putBoolean("sfx_enabled", sfxEnabled).apply();
            updateSoundToggleUi();
            if (sfxEnabled) {
                notifyUser("সাউন্ড চালু হয়েছে", SfxHelper.Kind.CLICK);
            } else {
                showBannerOnly("সাউন্ড মিউট করা হয়েছে");
            }
        });

        findViewById(R.id.fab_telegram_btn).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/")));
            } catch (Exception e) {
                notifyUser("Telegram অ্যাপ পাওয়া যায়নি", SfxHelper.Kind.ALERT);
            }
        });

        findViewById(R.id.btn_open_settings).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            mainMenuPanel.setVisibility(View.GONE);
            settingsPanel.setVisibility(View.VISIBLE);
            tvMenuTitle.setText("Settings");
        });

        findViewById(R.id.btn_settings_back).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            settingsPanel.setVisibility(View.GONE);
            mainMenuPanel.setVisibility(View.VISIBLE);
            tvMenuTitle.setText("19-20Auto fb");
        });

        btnStartAutoCta.setOnClickListener(v -> handleStartAuto());
        findViewById(R.id.btn_autocret).setOnClickListener(v -> handleStartAuto());
        findViewById(R.id.btn_auto_stop).setOnClickListener(v -> stopAutomation("অটোমেশন থামানো হয়েছে"));

        findViewById(R.id.btn_uid).setOnClickListener(v -> {
            String cookies = cookieManager.getCookie(TARGET_URL);
            String uid = extractCookieField(cookies, "c_user");
            if ("Not Found".equals(uid)) {
                notifyUser("UID পাওয়া যায়নি (আগে Login বা Cookies ব্যবহার করুন)", SfxHelper.Kind.ALERT);
            } else {
                copyToClipboard("UID", uid);
            }
        });

        findViewById(R.id.btn_cookies).setOnClickListener(v -> {
            String cookies = cookieManager.getCookie(TARGET_URL);
            if (cookies == null || cookies.isEmpty()) {
                notifyUser("কোনো সক্রিয় কুকি নেই", SfxHelper.Kind.ALERT);
            } else {
                copyToClipboard("Cookies", cookies);
            }
        });

        findViewById(R.id.btn_2fa).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            if (saved2faSecret.isEmpty()) {
                showOtpModal();
            } else {
                copyToClipboard("2FA Key", saved2faSecret);
            }
        });

        findViewById(R.id.btn_contact_set).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showContactModal();
        });
        findViewById(R.id.btn_pw).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showPasswordModal();
        });
        findViewById(R.id.btn_reload).setOnClickListener(v -> {
            webView.reload();
            notifyUser("WebView রিলোড হয়েছে", SfxHelper.Kind.CLICK);
        });
        findViewById(R.id.btn_otp).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showOtpModal();
        });
        findViewById(R.id.btn_login_cookies).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showLoginCookiesModal();
        });
        findViewById(R.id.btn_proxy).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showProxyModal();
        });
        findViewById(R.id.btn_agent).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showAgentModal();
        });
        findViewById(R.id.btn_desktop).setOnClickListener(v -> toggleDesktopMode());
        findViewById(R.id.btn_clear).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showClearModal();
        });

        findViewById(R.id.btn_temp_mail).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showTempMailModal();
        });
        findViewById(R.id.btn_name_set).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showNameSetModal();
        });
        findViewById(R.id.btn_pw_change).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showPasswordModal();
        });
        findViewById(R.id.btn_contact_change).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showContactModal();
        });
        findViewById(R.id.btn_outlook_code).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showOutlookModal();
        });
        findViewById(R.id.btn_help).setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            showHelpModal();
        });

        findViewById(R.id.proxy_btn_off).setOnClickListener(v -> clearProxy());
    }

    private void updateSoundToggleUi() {
        if (btnSoundToggle != null) {
            btnSoundToggle.setText(sfxEnabled ? "🔊" : "🔇");
        }
    }

    private void notifyUser(String msg, SfxHelper.Kind kind) {
        SfxHelper.play(kind, sfxEnabled);
        showBannerOnly(msg);
    }

    private void showBannerOnly(String msg) {
        if (toastBanner == null) return;
        toastBanner.setText(msg);
        toastBanner.setVisibility(View.VISIBLE);
        if (hideToastRunnable != null) {
            mainHandler.removeCallbacks(hideToastRunnable);
        }
        hideToastRunnable = () -> toastBanner.setVisibility(View.GONE);
        mainHandler.postDelayed(hideToastRunnable, 2700);
    }

    private String generateRandomBdNumber() {
        String[] prefixes = {"017", "018", "019", "016", "013", "014"};
        String prefix = prefixes[random.nextInt(prefixes.length)];
        StringBuilder sb = new StringBuilder("+88").append(prefix);
        for (int i = 0; i < 8; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }

    private String generateStrongPassword(int len) {
        String chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#!";
        StringBuilder sb = new StringBuilder(len);
        for (int i = 0; i < len; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }

    private void handleStartAuto() {
        if (isAutoRunning) return;
        boolean hasTemp = "tempmail".equals(contactSource) && !tempMailAddr.isEmpty();
        if (savedNumber.trim().isEmpty() && !hasTemp) {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            menuCard.setVisibility(View.GONE);
            showAddContactChooserModal();
            return;
        }
        executeAutoCreateFlow(hasTemp ? tempMailAddr : savedNumber.trim());
    }

    private void executeAutoCreateFlow(String overrideContact) {
        if (isAutoRunning) return;
        stopAutomationLoopOnly();

        menuCard.setVisibility(View.GONE);
        SfxHelper.play(SfxHelper.Kind.START, sfxEnabled);

        autoIsFemale = "female".equals(genderMode)
                || (!"male".equals(genderMode) && random.nextBoolean());
        String baseFirst = autoIsFemale
                ? FEMALE_FIRST[random.nextInt(FEMALE_FIRST.length)]
                : MALE_FIRST[random.nextInt(MALE_FIRST.length)];
        autoFirst = namePrefix.isEmpty() ? baseFirst : (namePrefix + " " + baseFirst);
        autoLast = LAST_NAMES[random.nextInt(LAST_NAMES.length)];
        autoContact = !overrideContact.isEmpty() ? overrideContact : generateRandomBdNumber();
        autoPass = savedPassword.trim().isEmpty() ? generateStrongPassword(12) : savedPassword.trim();
        autoDay = String.valueOf(1 + random.nextInt(28));
        autoMonth = String.valueOf(1 + random.nextInt(12));
        autoYear = String.valueOf(1996 + random.nextInt(9));

        autoTickCount = 0;
        autoClickedReg = false;
        autoFilledName = false;
        autoFilledDob = false;
        autoFilledGender = false;
        autoFilledContact = false;
        autoFilledPass = false;
        isAutoRunning = true;

        btnStartAutoCta.setEnabled(false);
        btnStartAutoCta.setText("⏳ CREATING ACCOUNT...");
        autoStepText.setText("১/৪: সাইনআপ পেজ খোলা ও ফর্ম খোঁজা হচ্ছে...");
        autoStepBanner.setVisibility(View.VISIBLE);

        runAutomationTick();
    }

    private void stopAutomationLoopOnly() {
        if (autoLoopRunnable != null) {
            mainHandler.removeCallbacks(autoLoopRunnable);
            autoLoopRunnable = null;
        }
    }

    private void stopAutomation(String message) {
        stopAutomationLoopOnly();
        isAutoRunning = false;
        btnStartAutoCta.setEnabled(true);
        btnStartAutoCta.setText("⚡ START AUTO CREATE");
        autoStepBanner.setVisibility(View.GONE);
        if (message != null && !message.isEmpty()) {
            notifyUser(message, SfxHelper.Kind.CLICK);
        }
    }

    private void runAutomationTick() {
        if (!isAutoRunning || webView == null) return;
        autoTickCount++;
        if (autoTickCount > 22) {
            stopAutomation("ফর্ম ফিল সম্পন্ন/টাইমআউট (" + autoFirst + " " + autoLast + ")");
            return;
        }

        String js = "(function(){"
                + "var res={action:'idle',url:location.href};"
                + "function setVal(el,val){"
                + "  if(!el)return false;"
                + "  try{el.focus();}catch(e){}"
                + "  var proto=el.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;"
                + "  var desc=Object.getOwnPropertyDescriptor(proto,'value');"
                + "  if(desc&&desc.set){desc.set.call(el,val);}else{el.value=val;}"
                + "  el.dispatchEvent(new Event('input',{bubbles:true}));"
                + "  el.dispatchEvent(new Event('change',{bubbles:true}));"
                + "  el.dispatchEvent(new Event('blur',{bubbles:true}));"
                + "  return true;"
                + "}"
                + "function isVis(el){return !!(el&&el.offsetParent!==null);}"
                + "function findByHint(words){"
                + "  var inputs=Array.from(document.querySelectorAll('input,textarea'));"
                + "  for(var i=0;i<inputs.length;i++){"
                + "    var el=inputs[i];"
                + "    if(!isVis(el))continue;"
                + "    var t=((el.name||'')+' '+(el.id||'')+' '+(el.placeholder||'')+' '+(el.getAttribute('aria-label')||'')).toLowerCase();"
                + "    for(var w=0;w<words.length;w++){if(t.indexOf(words[w])!==-1)return el;}"
                + "  }"
                + "  return null;"
                + "}"
                + "function clickBtn(words){"
                + "  var btns=Array.from(document.querySelectorAll('button,a,[role=\"button\"],input[type=\"submit\"]'));"
                + "  for(var i=0;i<btns.length;i++){"
                + "    var b=btns[i];"
                + "    if(!isVis(b))continue;"
                + "    var txt=(b.innerText||b.value||b.getAttribute('aria-label')||'').toLowerCase().trim();"
                + "    for(var w=0;w<words.length;w++){if(txt===words[w]||txt.indexOf(words[w])!==-1){b.click();return txt;}}"
                + "  }"
                + "  return null;"
                + "}"
                + "var fn=document.querySelector('input[name=firstname]')||findByHint(['first name','firstname','given']);"
                + "var ln=document.querySelector('input[name=lastname]')||findByHint(['last name','lastname','surname']);"
                + "var em=document.querySelector('input[name=reg_email__],input[name=contactpoint]')||findByHint(['mobile number or email','email address','mobile number','phone']);"
                + "var pw=document.querySelector('input[name=reg_passwd__]')||(location.href.indexOf('reg')!==-1?document.querySelector('input[type=password]'):null);"
                + "var dayEl=document.querySelector('select[name=birthday_day]');"
                + "var monEl=document.querySelector('select[name=birthday_month]');"
                + "var yrEl=document.querySelector('select[name=birthday_year]');"
                + "var dateEl=document.querySelector('input[type=date]');"
                + "var isLoginScreen=!!document.querySelector('input[name=email],input[name=pass]')&&!fn&&location.href.indexOf('/reg')===-1;"
                + "if(isLoginScreen){"
                + "  var clicked=clickBtn(['create new account','create account','নতুন অ্যাকাউন্ট']);"
                + "  res.action=clicked?'clicked_create':'need_reg_url';"
                + "  return JSON.stringify(res);"
                + "}"
                + "var didFill=false;"
                + "if(fn&&!fn.value){setVal(fn,'" + escapeJsString(autoFirst) + "');res.filledName=true;didFill=true;}"
                + "if(ln&&!ln.value){setVal(ln,'" + escapeJsString(autoLast) + "');res.filledName=true;didFill=true;}"
                + "if(dayEl&&monEl&&yrEl){setVal(dayEl,'" + autoDay + "');setVal(monEl,'" + autoMonth + "');setVal(yrEl,'" + autoYear + "');res.filledDob=true;didFill=true;}"
                + "else if(dateEl&&!dateEl.value){setVal(dateEl,'" + autoYear + "-" + (autoMonth.length() == 1 ? "0" + autoMonth : autoMonth) + "-" + (autoDay.length() == 1 ? "0" + autoDay : autoDay) + "');res.filledDob=true;didFill=true;}"
                + "var sexRadio=document.querySelector('input[name=sex][value=\"" + (autoIsFemale ? "1" : "2") + "\"]');"
                + "if(sexRadio){sexRadio.click();res.filledGender=true;didFill=true;}"
                + "else{var gWord=" + (autoIsFemale ? "'female'" : "'male'") + ";var rads=Array.from(document.querySelectorAll('[role=radio],label'));for(var r=0;r<rads.length;r++){var rt=(rads[r].innerText||'').toLowerCase().trim();if(rt===gWord){rads[r].click();res.filledGender=true;didFill=true;break;}}}"
                + "if(em&&!em.value){setVal(em,'" + escapeJsString(autoContact) + "');res.filledContact=true;didFill=true;}"
                + "if(pw&&!pw.value){setVal(pw,'" + escapeJsString(autoPass) + "');res.filledPass=true;didFill=true;}"
                + "if(didFill){"
                + "  var nextBtn=clickBtn(['next','পরবর্তী','continue']);"
                + "  res.action=nextBtn?'filled_and_next':'filled_step';"
                + "}else{"
                + "  res.action='waiting';"
                + "}"
                + "return JSON.stringify(res);"
                + "})();";

        webView.evaluateJavascript(js, rawResult -> {
            if (!isAutoRunning) return;
            try {
                String clean = rawResult;
                if (clean != null && clean.startsWith("\"") && clean.endsWith("\"")) {
                    clean = new JSONObject("{\"v\":" + clean + "}").getString("v");
                }
                if (clean != null && !clean.equals("null")) {
                    JSONObject res = new JSONObject(clean);
                    String action = res.optString("action", "idle");
                    if ("need_reg_url".equals(action) && !autoClickedReg) {
                        autoClickedReg = true;
                        autoStepText.setText("১/৪: ফেসবুক রেজিস্ট্রেশন পেজ লোড হচ্ছে...");
                        webView.loadUrl("https://m.facebook.com/reg/");
                    } else if ("clicked_create".equals(action)) {
                        autoClickedReg = true;
                        autoStepText.setText("১/৪: Create New Account খোলা হয়েছে...");
                    }

                    if (res.optBoolean("filledName")) autoFilledName = true;
                    if (res.optBoolean("filledDob")) autoFilledDob = true;
                    if (res.optBoolean("filledGender")) autoFilledGender = true;
                    if (res.optBoolean("filledContact")) autoFilledContact = true;
                    if (res.optBoolean("filledPass")) autoFilledPass = true;

                    if (autoFilledName && !autoFilledContact) {
                        autoStepText.setText("২/৪: নাম (" + autoFirst + " " + autoLast + ") ও তথ্য পূরণ হচ্ছে...");
                    }
                    if (autoFilledContact || autoFilledPass) {
                        autoStepText.setText("৩/৪: কন্টাক্ট (" + autoContact + ") ও পাসওয়ার্ড সেট হয়েছে...");
                    }
                    if (autoFilledName && autoFilledContact && autoFilledPass) {
                        autoStepText.setText("৪/৪: সব তথ্য পূরণ সম্পন্ন হয়েছে!");
                        SfxHelper.play(SfxHelper.Kind.SUCCESS, sfxEnabled);
                        stopAutomation("Auto Create সম্পন্ন: " + autoFirst + " " + autoLast);
                        return;
                    }
                }
            } catch (Exception ignored) {
            }

            autoLoopRunnable = this::runAutomationTick;
            mainHandler.postDelayed(autoLoopRunnable, 1100);
        });
    }

    private String escapeJsString(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\")
                .replace("'", "\\'")
                .replace("\"", "\\\"")
                .replace("\r", "\\r")
                .replace("\n", "\\n");
    }

    // ==================== 100% PREVIEW-MATCHED DARK GLASS MODAL SHELL ====================

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private Dialog buildGlassModal(
            String iconText,
            String iconBgHex,
            String title,
            String badgeText,
            String badgeColorHex,
            String subtitle,
            LinearLayout outBody) {
        Dialog dialog = new Dialog(this);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundResource(R.drawable.dialog_glass_bg);
        root.setPadding(dp(18), dp(18), dp(18), dp(16));

        // Header Row
        LinearLayout header = new LinearLayout(this);
        header.setOrientation(LinearLayout.HORIZONTAL);
        header.setGravity(Gravity.CENTER_VERTICAL);

        TextView iconBox = new TextView(this);
        iconBox.setText(iconText);
        iconBox.setTextColor(Color.WHITE);
        iconBox.setTextSize(16f);
        iconBox.setGravity(Gravity.CENTER);
        GradientDrawable iconBg = new GradientDrawable();
        iconBg.setColor(Color.parseColor(iconBgHex));
        iconBg.setCornerRadius(dp(11));
        iconBox.setBackground(iconBg);
        LinearLayout.LayoutParams iconLp = new LinearLayout.LayoutParams(dp(36), dp(36));
        iconLp.rightMargin = dp(10);
        header.addView(iconBox, iconLp);

        TextView titleTv = new TextView(this);
        titleTv.setText(title);
        titleTv.setTextColor(Color.WHITE);
        titleTv.setTextSize(16f);
        titleTv.setTypeface(null, Typeface.BOLD);
        titleTv.setSingleLine(true);
        titleTv.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams titleLp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        header.addView(titleTv, titleLp);

        if (badgeText != null && !badgeText.isEmpty()) {
            TextView badge = new TextView(this);
            badge.setText(badgeText);
            badge.setTextSize(9.5f);
            badge.setTypeface(null, Typeface.BOLD);
            badge.setTextColor(Color.parseColor(badgeColorHex));
            GradientDrawable badgeBg = new GradientDrawable();
            badgeBg.setCornerRadius(dp(999));
            badgeBg.setColor(Color.argb(30,
                    Color.red(Color.parseColor(badgeColorHex)),
                    Color.green(Color.parseColor(badgeColorHex)),
                    Color.blue(Color.parseColor(badgeColorHex))));
            badgeBg.setStroke(dp(1), Color.argb(130,
                    Color.red(Color.parseColor(badgeColorHex)),
                    Color.green(Color.parseColor(badgeColorHex)),
                    Color.blue(Color.parseColor(badgeColorHex))));
            badge.setBackground(badgeBg);
            badge.setPadding(dp(9), dp(3), dp(9), dp(3));
            header.addView(badge);
        }

        root.addView(header);

        if (subtitle != null && !subtitle.isEmpty()) {
            TextView subTv = new TextView(this);
            subTv.setText(subtitle);
            subTv.setTextColor(0xFFCBD5E1);
            subTv.setTextSize(12f);
            subTv.setPadding(0, dp(8), 0, dp(12));
            root.addView(subTv);
        } else {
            View spacer = new View(this);
            root.addView(spacer, new LinearLayout.LayoutParams(1, dp(10)));
        }

        ScrollView scroll = new ScrollView(this);
        scroll.setVerticalScrollBarEnabled(false);
        scroll.addView(outBody);
        LinearLayout.LayoutParams scrollLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        root.addView(scroll, scrollLp);

        dialog.setContentView(root);
        Window w = dialog.getWindow();
        if (w != null) {
            w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
            w.setDimAmount(0.40f);
            int maxWidth = Math.min(dp(390), (int) (getResources().getDisplayMetrics().widthPixels * 0.92f));
            w.setLayout(maxWidth, WindowManager.LayoutParams.WRAP_CONTENT);
        }
        return dialog;
    }

    private EditText createModalInput(String hint, String value, boolean multiline) {
        EditText input = new EditText(this);
        input.setHint(hint);
        if (value != null && !value.isEmpty()) {
            input.setText(value);
        }
        input.setTextColor(Color.WHITE);
        input.setHintTextColor(0xFF64748B);
        input.setTextSize(13f);
        input.setTypeface(Typeface.MONOSPACE);
        input.setBackgroundResource(R.drawable.input_dark_bg);
        input.setPadding(dp(14), dp(11), dp(14), dp(11));
        if (multiline) {
            input.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            input.setMinLines(3);
            input.setMaxLines(5);
            input.setGravity(Gravity.TOP | Gravity.START);
        } else {
            input.setSingleLine(true);
        }
        return input;
    }

    private AppCompatButton createModalButton(String text, int bgDrawableRes, int textColor) {
        AppCompatButton btn = new AppCompatButton(this);
        btn.setText(text);
        btn.setAllCaps(false);
        btn.setTextColor(textColor);
        btn.setTextSize(12.5f);
        btn.setTypeface(null, Typeface.BOLD);
        btn.setBackgroundResource(bgDrawableRes);
        btn.setMinHeight(0);
        btn.setMinimumHeight(0);
        btn.setPadding(dp(12), dp(10), dp(12), dp(10));
        return btn;
    }

    private AppCompatButton createPillChip(String text, String colorHex) {
        AppCompatButton chip = new AppCompatButton(this);
        chip.setText(text);
        chip.setAllCaps(false);
        int c = Color.parseColor(colorHex);
        chip.setTextColor(c);
        chip.setTextSize(11.5f);
        chip.setTypeface(null, Typeface.BOLD);
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(9));
        bg.setColor(Color.argb(26, Color.red(c), Color.green(c), Color.blue(c)));
        bg.setStroke(dp(1), Color.argb(120, Color.red(c), Color.green(c), Color.blue(c)));
        chip.setBackground(bg);
        chip.setMinHeight(0);
        chip.setMinimumHeight(0);
        chip.setMinWidth(0);
        chip.setMinimumWidth(0);
        chip.setPadding(dp(12), dp(7), dp(12), dp(7));
        return chip;
    }

    private LinearLayout createActionRow(View left, View right) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams topLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        topLp.topMargin = dp(14);
        row.setLayoutParams(topLp);

        LinearLayout.LayoutParams lLp = new LinearLayout.LayoutParams(0, dp(42), 1f);
        lLp.rightMargin = dp(6);
        row.addView(left, lLp);

        LinearLayout.LayoutParams rLp = new LinearLayout.LayoutParams(0, dp(42), 1f);
        rLp.leftMargin = dp(6);
        row.addView(right, rLp);
        return row;
    }

    private String readClipboardText() {
        ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        if (cm != null && cm.hasPrimaryClip() && cm.getPrimaryClip() != null && cm.getPrimaryClip().getItemCount() > 0) {
            CharSequence cs = cm.getPrimaryClip().getItemAt(0).coerceToText(this);
            return cs != null ? cs.toString() : "";
        }
        return "";
    }

    // ==================== 1. ADD NUMBER OR GMAIL CHOOSER MODAL ====================

    private void showAddContactChooserModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "⚡", "#2563EB",
                "Add Number or Gmail",
                "START CREATE", "#6EE7B7",
                "অটো ক্রিয়েট শুরু করতে নিচে থেকে Number অথবা Gmail অ্যাড করুন—সেভ করলেই শুরু হয়ে যাবে!",
                body);

        final Runnable[] renderPick = new Runnable[1];
        final Runnable[] renderNumber = new Runnable[1];
        final Runnable[] renderGmail = new Runnable[1];

        renderPick[0] = () -> {
            body.removeAllViews();
            AppCompatButton numBtn = createModalButton("📞  Number", R.drawable.btn_blue_rounded, Color.WHITE);
            AppCompatButton gmailBtn = createModalButton("✉  Gmail", R.drawable.btn_cta_red, Color.WHITE);
            LinearLayout row = createActionRow(numBtn, gmailBtn);
            ((LinearLayout.LayoutParams) row.getLayoutParams()).topMargin = dp(2);

            numBtn.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                renderNumber[0].run();
            });
            gmailBtn.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                renderGmail[0].run();
            });
            body.addView(row);

            AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
            LinearLayout.LayoutParams bLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(42));
            bLp.topMargin = dp(10);
            backBtn.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                dialog.dismiss();
            });
            body.addView(backBtn, bLp);
        };

        renderNumber[0] = () -> {
            body.removeAllViews();
            EditText input = createModalInput("+88017XXXXXXXX", savedNumber, false);
            body.addView(input);

            AppCompatButton rndChip = createPillChip("Random BD Number", "#7DD3FC");
            LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            cLp.topMargin = dp(10);
            rndChip.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                input.setText(generateRandomBdNumber());
            });
            body.addView(rndChip, cLp);

            AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
            AppCompatButton saveBtn = createModalButton("Save & Start", R.drawable.btn_blue_rounded, Color.WHITE);
            backBtn.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                renderPick[0].run();
            });
            saveBtn.setOnClickListener(v -> {
                String val = input.getText().toString().trim();
                if (val.isEmpty()) val = generateRandomBdNumber();
                savedNumber = val;
                contactSource = "number";
                prefs.edit().putString("saved_number", val).putString("contact_source", "number").apply();
                dialog.dismiss();
                notifyUser("Contact সেভ হয়েছে: " + val, SfxHelper.Kind.SUCCESS);
                executeAutoCreateFlow(val);
            });
            body.addView(createActionRow(backBtn, saveBtn));
        };

        renderGmail[0] = () -> {
            body.removeAllViews();
            EditText input = createModalInput("example@gmail.com", tempMailAddr, false);
            body.addView(input);

            AppCompatButton tempChip = createPillChip(
                    tempMailAddr.isEmpty() ? "Generate & Use Live Temp Mail" : "Use Active: " + tempMailAddr,
                    "#6EE7B7");
            LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            cLp.topMargin = dp(10);
            tempChip.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                if (!tempMailAddr.isEmpty()) {
                    input.setText(tempMailAddr);
                    return;
                }
                tempChip.setText("Generating Live Temp Mail...");
                networkExecutor.execute(() -> {
                    try {
                        String jsonStr = httpGet("https://api.guerrillamail.com/ajax.php?f=get_email_address&ip=127.0.0.1&agent=AutoFbPro");
                        JSONObject obj = new JSONObject(jsonStr);
                        String email = obj.optString("email_addr", "");
                        String sid = obj.optString("sid_token", "");
                        mainHandler.post(() -> {
                            if (!email.isEmpty()) {
                                tempMailAddr = email;
                                tempMailSid = sid;
                                prefs.edit().putString("temp_mail_addr", email).apply();
                                input.setText(email);
                                tempChip.setText("Use Active: " + email);
                                notifyUser("লাইভ Temp Mail: " + email, SfxHelper.Kind.SUCCESS);
                            } else {
                                tempChip.setText("Generate & Use Live Temp Mail");
                                notifyUser("Temp Mail তৈরি ব্যর্থ", SfxHelper.Kind.ALERT);
                            }
                        });
                    } catch (Exception e) {
                        mainHandler.post(() -> {
                            tempChip.setText("Generate & Use Live Temp Mail");
                            notifyUser("Temp Mail Error: " + e.getMessage(), SfxHelper.Kind.ALERT);
                        });
                    }
                });
            });
            body.addView(tempChip, cLp);

            AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
            AppCompatButton saveBtn = createModalButton("Save & Start", R.drawable.btn_cta_red, Color.WHITE);
            backBtn.setOnClickListener(v -> {
                SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                renderPick[0].run();
            });
            saveBtn.setOnClickListener(v -> {
                String val = input.getText().toString().trim();
                if (val.isEmpty()) {
                    notifyUser("ইমেইল দিন অথবা Temp Mail জেনারেট করুন", SfxHelper.Kind.ALERT);
                    return;
                }
                tempMailAddr = val;
                contactSource = "tempmail";
                prefs.edit().putString("temp_mail_addr", val).putString("contact_source", "tempmail").apply();
                dialog.dismiss();
                notifyUser("কন্টাক্ট সেট হয়েছে: " + val, SfxHelper.Kind.SUCCESS);
                executeAutoCreateFlow(val);
            });
            body.addView(createActionRow(backBtn, saveBtn));
        };

        renderPick[0].run();
        dialog.show();
    }

    // ==================== 2. 2FA AUTHENTICATOR MODAL (LIVE 1s TOTP) ====================

    private void showOtpModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🛡", "#0EA5E9",
                "2FA Authenticator",
                "LIVE TOTP", "#FCD34D",
                "Paste your Base32 secret key to generate live 6-digit codes",
                body);

        // Dark Live OTP Box
        LinearLayout otpCard = new LinearLayout(this);
        otpCard.setOrientation(LinearLayout.VERTICAL);
        otpCard.setGravity(Gravity.CENTER);
        otpCard.setBackgroundResource(R.drawable.card_dark_inset);
        otpCard.setPadding(dp(14), dp(16), dp(14), dp(16));

        TextView otpCodeTv = new TextView(this);
        otpCodeTv.setText("• • •   • • •");
        otpCodeTv.setTextColor(0xFF64748B);
        otpCodeTv.setTextSize(24f);
        otpCodeTv.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
        otpCodeTv.setGravity(Gravity.CENTER);
        otpCard.addView(otpCodeTv);

        TextView timerTv = new TextView(this);
        timerTv.setText("Waiting for secret key...");
        timerTv.setTextColor(0xFF94A3B8);
        timerTv.setTextSize(11.5f);
        timerTv.setGravity(Gravity.CENTER);
        timerTv.setPadding(0, dp(6), 0, dp(6));
        otpCard.addView(timerTv);

        ProgressBar progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(30);
        progress.setProgress(30);
        progress.setVisibility(View.GONE);
        LinearLayout.LayoutParams pLp = new LinearLayout.LayoutParams(dp(140), dp(4));
        otpCard.addView(progress, pLp);

        body.addView(otpCard);

        EditText input = createModalInput("Paste 2FA Secret Key here...", saved2faSecret, false);
        LinearLayout.LayoutParams iLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        iLp.topMargin = dp(12);
        body.addView(input, iLp);

        // Char count + Generate 32-char Key
        LinearLayout metaRow = new LinearLayout(this);
        metaRow.setOrientation(LinearLayout.HORIZONTAL);
        metaRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams mLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        mLp.topMargin = dp(6);

        TextView lenTv = new TextView(this);
        lenTv.setText(TotpHelper.sanitizeSecret(saved2faSecret).length() + " characters");
        lenTv.setTextColor(0xFF94A3B8);
        lenTv.setTextSize(11f);
        lenTv.setTypeface(Typeface.MONOSPACE);
        metaRow.addView(lenTv, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));

        TextView genLink = new TextView(this);
        genLink.setText("Generate 32-char Key");
        genLink.setTextColor(0xFF38BDF8);
        genLink.setTextSize(11.5f);
        genLink.setTypeface(null, Typeface.BOLD);
        genLink.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            String key = TotpHelper.generateRandomSecret(32);
            input.setText(key);
        });
        metaRow.addView(genLink);
        body.addView(metaRow, mLp);

        final String[] latestCleanCode = {""};
        Runnable refreshOtp = () -> {
            String raw = input.getText().toString();
            saved2faSecret = raw.trim();
            prefs.edit().putString("saved_2fa", saved2faSecret).apply();
            String cleaned = TotpHelper.sanitizeSecret(raw);
            lenTv.setText(cleaned.length() + " characters");
            if (cleaned.length() < 16) {
                latestCleanCode[0] = "";
                otpCodeTv.setText("• • •   • • •");
                otpCodeTv.setTextColor(0xFF64748B);
                timerTv.setText("Waiting for secret key...");
                progress.setVisibility(View.GONE);
                return;
            }
            try {
                String code = TotpHelper.generateTOTP(cleaned);
                int rem = TotpHelper.getRemainingSeconds();
                latestCleanCode[0] = code;
                otpCodeTv.setText(TotpHelper.formatSixDigits(code));
                otpCodeTv.setTextColor(0xFFFBBF24);
                timerTv.setText("Expires in " + rem + "s");
                progress.setVisibility(View.VISIBLE);
                progress.setProgress(rem);
            } catch (Exception e) {
                latestCleanCode[0] = "";
                otpCodeTv.setText("INVALID KEY");
                otpCodeTv.setTextColor(0xFFFB7185);
                timerTv.setText(e.getMessage());
                progress.setVisibility(View.GONE);
            }
        };

        input.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
            @Override public void afterTextChanged(Editable s) { refreshOtp.run(); }
        });

        final Runnable[] ticker = new Runnable[1];
        ticker[0] = () -> {
            if (dialog.isShowing()) {
                refreshOtp.run();
                mainHandler.postDelayed(ticker[0], 1000);
            }
        };

        // 3 Action Buttons: Paste Key | Copy OTP | ← Back
        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams brLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        brLp.topMargin = dp(14);

        AppCompatButton pasteBtn = createModalButton("Paste Key", R.drawable.btn_blue_rounded, Color.WHITE);
        AppCompatButton copyBtn = createModalButton("Copy OTP", R.drawable.btn_settings_gold, 0xFFFDE68A);
        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);

        pasteBtn.setOnClickListener(v -> {
            String clip = readClipboardText();
            if (!clip.isEmpty()) {
                input.setText(clip);
                notifyUser("2FA Key পেস্ট হয়েছে", SfxHelper.Kind.CLICK);
            } else {
                notifyUser("ক্লিপবোর্ড খালি", SfxHelper.Kind.ALERT);
            }
        });
        copyBtn.setOnClickListener(v -> {
            if (latestCleanCode[0].isEmpty()) {
                notifyUser("আগে সঠিক 2FA Key দিন", SfxHelper.Kind.ALERT);
                return;
            }
            copyToClipboard("OTP", latestCleanCode[0]);
        });
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });

        LinearLayout.LayoutParams b1 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b1.rightMargin = dp(4);
        LinearLayout.LayoutParams b2 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b2.leftMargin = dp(4);
        b2.rightMargin = dp(4);
        LinearLayout.LayoutParams b3 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b3.leftMargin = dp(4);

        btnRow.addView(pasteBtn, b1);
        btnRow.addView(copyBtn, b2);
        btnRow.addView(backBtn, b3);
        body.addView(btnRow, brLp);

        dialog.setOnDismissListener(d -> mainHandler.removeCallbacks(ticker[0]));
        refreshOtp.run();
        dialog.show();
        mainHandler.postDelayed(ticker[0], 1000);
    }

    // ==================== 3. TEMP MAIL LIVE MODAL ====================

    private void showTempMailModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "✉", "#00A3FF",
                "Temp Mail",
                "LIVE INBOX", "#7DD3FC",
                "Real disposable email with live incoming Facebook OTP inbox",
                body);

        AppCompatButton genBtn = createModalButton("🔥  Generate Temp Mail", R.drawable.btn_amber_rounded, Color.WHITE);
        LinearLayout.LayoutParams gLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(44));
        body.addView(genBtn, gLp);

        // Email + Copy/Refresh/New card
        LinearLayout addrCard = new LinearLayout(this);
        addrCard.setOrientation(LinearLayout.VERTICAL);
        addrCard.setBackgroundResource(R.drawable.card_dark_inset);
        addrCard.setPadding(dp(14), dp(12), dp(14), dp(12));
        LinearLayout.LayoutParams acLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        acLp.topMargin = dp(10);

        TextView addrTv = new TextView(this);
        addrTv.setText(tempMailAddr.isEmpty() ? "Generate বাটন চাপুন..." : tempMailAddr);
        addrTv.setTextColor(0xFF38BDF8);
        addrTv.setTextSize(13f);
        addrTv.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
        addrCard.addView(addrTv);

        LinearLayout chipRow = new LinearLayout(this);
        chipRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams crLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        crLp.topMargin = dp(10);

        AppCompatButton copyChip = createPillChip("Copy", "#7DD3FC");
        AppCompatButton refChip = createPillChip("Refresh", "#6EE7B7");
        AppCompatButton newChip = createPillChip("New", "#FDA4AF");

        LinearLayout.LayoutParams ch1 = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        ch1.rightMargin = dp(6);
        LinearLayout.LayoutParams ch2 = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        ch2.rightMargin = dp(6);
        chipRow.addView(copyChip, ch1);
        chipRow.addView(refChip, ch2);
        chipRow.addView(newChip);
        addrCard.addView(chipRow, crLp);
        body.addView(addrCard, acLp);

        // Live Inbox Status Card
        LinearLayout inboxCard = new LinearLayout(this);
        inboxCard.setOrientation(LinearLayout.VERTICAL);
        inboxCard.setBackgroundResource(R.drawable.card_dark_inset);
        inboxCard.setPadding(dp(14), dp(12), dp(14), dp(12));
        LinearLayout.LayoutParams icLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        icLp.topMargin = dp(10);

        TextView inboxTv = new TextView(this);
        inboxTv.setText("ইনবক্স খালি — Facebook থেকে কোড পাঠালে এখানে আসবে।");
        inboxTv.setTextColor(0xFFFCD34D);
        inboxTv.setTextSize(12f);
        inboxCard.addView(inboxTv);

        AppCompatButton copyOtpBtn = createModalButton("Copy OTP", R.drawable.btn_emerald_rounded, Color.WHITE);
        copyOtpBtn.setVisibility(View.GONE);
        LinearLayout.LayoutParams coLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(34));
        coLp.topMargin = dp(8);
        inboxCard.addView(copyOtpBtn, coLp);
        body.addView(inboxCard, icLp);

        final String[] foundOtpHolder = {""};
        Runnable fetchInbox = () -> {
            if (tempMailSid.isEmpty()) return;
            inboxTv.setText("লাইভ ইনবক্স চেক হচ্ছে...");
            networkExecutor.execute(() -> {
                try {
                    String url = "https://api.guerrillamail.com/ajax.php?f=check_email&seq=0&sid_token="
                            + URLEncoder.encode(tempMailSid, "UTF-8");
                    JSONObject obj = new JSONObject(httpGet(url));
                    JSONArray list = obj.optJSONArray("list");
                    StringBuilder sb = new StringBuilder();
                    String foundOtp = null;
                    if (list != null && list.length() > 0) {
                        for (int i = 0; i < Math.min(3, list.length()); i++) {
                            JSONObject item = list.getJSONObject(i);
                            String subj = item.optString("mail_subject", "");
                            String ex = item.optString("mail_excerpt", "");
                            sb.append("• ").append(subj).append("\n").append(ex).append("\n\n");
                            if (foundOtp == null) {
                                Matcher m = Pattern.compile("\\b(\\d{5,8})\\b").matcher(subj + " " + ex);
                                if (m.find()) foundOtp = m.group(1);
                            }
                        }
                    }
                    final String otpFinal = foundOtp;
                    final String msgFinal = sb.toString().trim();
                    mainHandler.post(() -> {
                        if (!dialog.isShowing()) return;
                        if (otpFinal != null) {
                            foundOtpHolder[0] = otpFinal;
                            inboxTv.setTextColor(0xFF34D399);
                            inboxTv.setText("Live Code: FB-" + otpFinal + "\n" + msgFinal);
                            copyOtpBtn.setText("Copy OTP (" + otpFinal + ")");
                            copyOtpBtn.setVisibility(View.VISIBLE);
                            SfxHelper.play(SfxHelper.Kind.SUCCESS, sfxEnabled);
                        } else if (!msgFinal.isEmpty()) {
                            foundOtpHolder[0] = "";
                            inboxTv.setTextColor(0xFFE2E8F0);
                            inboxTv.setText(msgFinal);
                            copyOtpBtn.setVisibility(View.GONE);
                        } else {
                            foundOtpHolder[0] = "";
                            inboxTv.setTextColor(0xFFFCD34D);
                            inboxTv.setText("ইনবক্স খালি — Facebook থেকে কোড পাঠালে এখানে আসবে।");
                            copyOtpBtn.setVisibility(View.GONE);
                        }
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        if (dialog.isShowing()) {
                            inboxTv.setText("Inbox Error: " + e.getMessage());
                        }
                    });
                }
            });
        };

        Runnable generateEmail = () -> {
            genBtn.setText("Generating...");
            genBtn.setEnabled(false);
            networkExecutor.execute(() -> {
                try {
                    String jsonStr = httpGet("https://api.guerrillamail.com/ajax.php?f=get_email_address&ip=127.0.0.1&agent=AutoFbPro");
                    JSONObject obj = new JSONObject(jsonStr);
                    String email = obj.optString("email_addr", "");
                    String sid = obj.optString("sid_token", "");
                    mainHandler.post(() -> {
                        genBtn.setText("🔥  Generate Temp Mail");
                        genBtn.setEnabled(true);
                        if (!email.isEmpty()) {
                            tempMailAddr = email;
                            tempMailSid = sid;
                            prefs.edit().putString("temp_mail_addr", email).apply();
                            addrTv.setText(email);
                            notifyUser("লাইভ Temp Mail: " + email, SfxHelper.Kind.SUCCESS);
                            fetchInbox.run();
                        } else {
                            notifyUser("Temp Mail API Error", SfxHelper.Kind.ALERT);
                        }
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        genBtn.setText("🔥  Generate Temp Mail");
                        genBtn.setEnabled(true);
                        notifyUser("Temp Mail Error: " + e.getMessage(), SfxHelper.Kind.ALERT);
                    });
                }
            });
        };

        genBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            generateEmail.run();
        });
        newChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            generateEmail.run();
        });
        refChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            fetchInbox.run();
        });
        copyChip.setOnClickListener(v -> {
            if (!tempMailAddr.isEmpty()) copyToClipboard("Temp Mail", tempMailAddr);
        });
        copyOtpBtn.setOnClickListener(v -> {
            if (!foundOtpHolder[0].isEmpty()) copyToClipboard("OTP", foundOtpHolder[0]);
        });

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton useBtn = createModalButton("Use For Create", R.drawable.btn_blue_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        useBtn.setOnClickListener(v -> {
            if (tempMailAddr.isEmpty()) {
                notifyUser("আগে Temp Mail তৈরি করুন", SfxHelper.Kind.ALERT);
                return;
            }
            contactSource = "tempmail";
            prefs.edit().putString("contact_source", "tempmail").putString("temp_mail_addr", tempMailAddr).apply();
            dialog.dismiss();
            notifyUser("কন্টাক্ট সেট হয়েছে: " + tempMailAddr, SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, useBtn));

        final Runnable[] poller = new Runnable[1];
        poller[0] = () -> {
            if (dialog.isShowing() && !tempMailSid.isEmpty()) {
                fetchInbox.run();
                mainHandler.postDelayed(poller[0], 6500);
            }
        };
        dialog.setOnDismissListener(d -> mainHandler.removeCallbacks(poller[0]));

        dialog.show();
        if (tempMailAddr.isEmpty()) {
            generateEmail.run();
        } else if (!tempMailSid.isEmpty()) {
            fetchInbox.run();
            mainHandler.postDelayed(poller[0], 6500);
        }
    }

    // ==================== 4. LOGIN COOKIES MODAL ====================

    private void showLoginCookiesModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🍪", "#059669",
                "Login Cookies",
                "INSTANT LOGIN", "#6EE7B7",
                "Paste Facebook cookies (c_user, xs, datr...) to sign in directly",
                body);

        EditText input = createModalInput("c_user=1000...; xs=...; datr=...; fr=...", "", true);
        body.addView(input);

        LinearLayout chipRow = new LinearLayout(this);
        chipRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams crLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        crLp.topMargin = dp(10);

        AppCompatButton pasteChip = createPillChip("Paste Cookies", "#6EE7B7");
        AppCompatButton clearChip = createPillChip("Clear", "#FDA4AF");
        LinearLayout.LayoutParams c1 = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        c1.rightMargin = dp(8);
        chipRow.addView(pasteChip, c1);
        chipRow.addView(clearChip);
        body.addView(chipRow, crLp);

        pasteChip.setOnClickListener(v -> {
            String clip = readClipboardText();
            if (!clip.isEmpty()) {
                input.setText(clip);
                notifyUser("Cookies পেস্ট হয়েছে", SfxHelper.Kind.CLICK);
            } else {
                notifyUser("ক্লিপবোর্ড খালি", SfxHelper.Kind.ALERT);
            }
        });
        clearChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            input.setText("");
        });

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton loginBtn = createModalButton("Login Now", R.drawable.btn_blue_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        loginBtn.setOnClickListener(v -> {
            String raw = input.getText().toString().trim();
            if (raw.isEmpty()) {
                notifyUser("কুকি পেস্ট করুন", SfxHelper.Kind.ALERT);
                return;
            }
            for (String part : raw.split(";")) {
                String cleanPart = part.trim();
                if (!cleanPart.isEmpty()) {
                    cookieManager.setCookie(TARGET_URL, cleanPart);
                }
            }
            cookieManager.flush();
            webView.reload();
            dialog.dismiss();
            notifyUser("Cookies ইনজেক্ট ও লগইন হয়েছে", SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, loginBtn));
        dialog.show();
    }

    // ==================== 5. OUTLOOK CODE MODAL ====================

    private void showOutlookModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "📧", "#00A3FF",
                "Outlook Code",
                "LIVE GRAPH API", "#7DD3FC",
                "Paste email|pass|refresh_token|client_id to fetch real inbox messages",
                body);

        EditText input = createModalInput("email@hotmail.com|pass|refresh_token|client_id", "", true);
        body.addView(input);

        LinearLayout chipRow = new LinearLayout(this);
        chipRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams crLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        crLp.topMargin = dp(10);

        AppCompatButton pasteChip = createPillChip("Paste Line", "#7DD3FC");
        AppCompatButton clearChip = createPillChip("Clear", "#FDA4AF");
        LinearLayout.LayoutParams c1 = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        c1.rightMargin = dp(8);
        chipRow.addView(pasteChip, c1);
        chipRow.addView(clearChip);
        body.addView(chipRow, crLp);

        LinearLayout resultCard = new LinearLayout(this);
        resultCard.setOrientation(LinearLayout.VERTICAL);
        resultCard.setBackgroundResource(R.drawable.card_dark_inset);
        resultCard.setPadding(dp(12), dp(10), dp(12), dp(10));
        resultCard.setVisibility(View.GONE);
        LinearLayout.LayoutParams rcLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        rcLp.topMargin = dp(10);

        TextView resultTv = new TextView(this);
        resultTv.setTextColor(0xFF34D399);
        resultTv.setTextSize(13f);
        resultTv.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
        resultCard.addView(resultTv);

        AppCompatButton copyBtn = createModalButton("Copy Code", R.drawable.btn_emerald_rounded, Color.WHITE);
        copyBtn.setVisibility(View.GONE);
        LinearLayout.LayoutParams cbLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(34));
        cbLp.topMargin = dp(8);
        resultCard.addView(copyBtn, cbLp);
        body.addView(resultCard, rcLp);

        final String[] codeOutHolder = {""};
        pasteChip.setOnClickListener(v -> {
            String clip = readClipboardText();
            if (!clip.isEmpty()) {
                input.setText(clip);
                notifyUser("পেস্ট হয়েছে", SfxHelper.Kind.CLICK);
            } else {
                notifyUser("ক্লিপবোর্ড খালি", SfxHelper.Kind.ALERT);
            }
        });
        clearChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            input.setText("");
            resultCard.setVisibility(View.GONE);
        });
        copyBtn.setOnClickListener(v -> {
            if (!codeOutHolder[0].isEmpty()) copyToClipboard("Outlook Code", codeOutHolder[0]);
        });

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton fetchBtn = createModalButton("Get Latest Mail", R.drawable.btn_blue_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        fetchBtn.setOnClickListener(v -> {
            String line = input.getText().toString().trim();
            String[] parts = line.split("\\|");
            if (parts.length < 4) {
                notifyUser("Format: email|pass|refresh_token|client_id", SfxHelper.Kind.ALERT);
                return;
            }
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            fetchBtn.setText("Fetching...");
            fetchBtn.setEnabled(false);
            String refreshToken = parts[2].trim();
            String clientId = parts[3].trim();

            networkExecutor.execute(() -> {
                try {
                    String form = "client_id=" + URLEncoder.encode(clientId, "UTF-8")
                            + "&refresh_token=" + URLEncoder.encode(refreshToken, "UTF-8")
                            + "&grant_type=refresh_token"
                            + "&scope=" + URLEncoder.encode("https://graph.microsoft.com/Mail.Read offline_access", "UTF-8");
                    JSONObject tok = new JSONObject(httpPostForm("https://login.microsoftonline.com/common/oauth2/v2.0/token", form));
                    String access = tok.optString("access_token", "");
                    if (access.isEmpty()) {
                        throw new Exception(tok.optString("error_description", "OAuth failed"));
                    }
                    JSONObject mail = new JSONObject(httpGetAuth("https://graph.microsoft.com/v1.0/me/messages?$top=5&$select=subject,bodyPreview", access));
                    JSONArray arr = mail.optJSONArray("value");
                    String foundCode = null;
                    String preview = "No recent messages";
                    if (arr != null && arr.length() > 0) {
                        preview = arr.getJSONObject(0).optString("subject", "") + "\n" + arr.getJSONObject(0).optString("bodyPreview", "");
                        for (int i = 0; i < arr.length(); i++) {
                            String txt = arr.getJSONObject(i).optString("subject", "") + " " + arr.getJSONObject(i).optString("bodyPreview", "");
                            Matcher m = Pattern.compile("(?:FB-|\\b)(\\d{5,8})\\b").matcher(txt);
                            if (m.find()) {
                                foundCode = m.group(1);
                                break;
                            }
                        }
                    }
                    final String codeOut = foundCode;
                    final String previewOut = preview;
                    mainHandler.post(() -> {
                        fetchBtn.setText("Get Latest Mail");
                        fetchBtn.setEnabled(true);
                        if (!dialog.isShowing()) return;
                        resultCard.setVisibility(View.VISIBLE);
                        if (codeOut != null) {
                            codeOutHolder[0] = codeOut;
                            resultTv.setTextColor(0xFF34D399);
                            resultTv.setText("Code: " + codeOut + "\n" + previewOut);
                            copyBtn.setVisibility(View.VISIBLE);
                            copyToClipboard("Outlook Code", codeOut);
                        } else {
                            codeOutHolder[0] = "";
                            resultTv.setTextColor(0xFFFCD34D);
                            resultTv.setText(previewOut);
                            copyBtn.setVisibility(View.GONE);
                        }
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        fetchBtn.setText("Get Latest Mail");
                        fetchBtn.setEnabled(true);
                        if (dialog.isShowing()) {
                            resultCard.setVisibility(View.VISIBLE);
                            resultTv.setTextColor(0xFFFB7185);
                            resultTv.setText("Error: " + e.getMessage());
                            copyBtn.setVisibility(View.GONE);
                        }
                        notifyUser("Outlook Error: " + e.getMessage(), SfxHelper.Kind.ALERT);
                    });
                }
            });
        });

        body.addView(createActionRow(backBtn, fetchBtn));
        dialog.show();
    }

    // ==================== 6. APP PROXY MODAL ====================

    private void showProxyModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🌐", "#00A3FF",
                "App Proxy",
                "APP ONLY", "#7DD3FC",
                "Supports: host:port:user:pass, host|port|user|pass, user:pass@host:port, host:port",
                body);

        EditText input = createModalInput("proxy.h143.xyz:8080:user:pass", "", true);
        body.addView(input);

        LinearLayout chipRow = new LinearLayout(this);
        chipRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams crLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        crLp.topMargin = dp(10);

        AppCompatButton pasteChip = createPillChip("Paste Proxy", "#7DD3FC");
        AppCompatButton clearChip = createPillChip("Clear", "#FDA4AF");
        LinearLayout.LayoutParams c1 = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        c1.rightMargin = dp(8);
        chipRow.addView(pasteChip, c1);
        chipRow.addView(clearChip);
        body.addView(chipRow, crLp);

        pasteChip.setOnClickListener(v -> {
            String clip = readClipboardText();
            if (!clip.isEmpty()) {
                input.setText(clip);
                notifyUser("প্রক্সি পেস্ট হয়েছে", SfxHelper.Kind.CLICK);
            } else {
                notifyUser("ক্লিপবোর্ড খালি", SfxHelper.Kind.ALERT);
            }
        });
        clearChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            input.setText("");
        });

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton connectBtn = createModalButton("Connect", R.drawable.btn_emerald_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        connectBtn.setOnClickListener(v -> {
            String raw = input.getText().toString().trim();
            String host = "";
            String port = "";
            String user = "";
            String pass = "";

            if (raw.contains("@")) {
                String[] atParts = raw.split("@", 2);
                String[] cred = atParts[0].split(":", 2);
                String[] hp = atParts[1].split(":", 2);
                if (hp.length >= 2) {
                    host = hp[0].trim();
                    port = hp[1].trim();
                    user = cred.length >= 1 ? cred[0].trim() : "";
                    pass = cred.length >= 2 ? cred[1].trim() : "";
                }
            } else {
                String[] parts = raw.split("[:|]");
                if (parts.length >= 2) {
                    host = parts[0].trim();
                    port = parts[1].trim();
                    user = parts.length >= 3 ? parts[2].trim() : "";
                    pass = parts.length >= 4 ? parts[3].trim() : "";
                }
            }

            if (host.isEmpty() || port.isEmpty()) {
                notifyUser("ভুল প্রক্সি ফরম্যাট! host:port বা host:port:user:pass দিন", SfxHelper.Kind.ALERT);
                return;
            }
            String proxyUrl = host + ":" + port;
            proxyAuthUser = user;
            proxyAuthPass = pass;

            if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                ProxyConfig cfg = new ProxyConfig.Builder().addProxyRule(proxyUrl).build();
                ProxyController.getInstance().setProxyOverride(cfg, mainHandler::post, () -> {
                    proxyHudText.setText("Proxy: " + proxyUrl);
                    proxyHudBar.setVisibility(View.VISIBLE);
                    dialog.dismiss();
                    notifyUser("Proxy Connected: " + proxyUrl, SfxHelper.Kind.SUCCESS);
                });
            } else {
                notifyUser("এই ফোনের WebView-তে Proxy Override সাপোর্টেড নয়", SfxHelper.Kind.ALERT);
            }
        });
        body.addView(createActionRow(backBtn, connectBtn));
        dialog.show();
    }

    private void clearProxy() {
        proxyAuthUser = "";
        proxyAuthPass = "";
        if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
            ProxyController.getInstance().clearProxyOverride(mainHandler::post, () -> {
                proxyHudBar.setVisibility(View.GONE);
                notifyUser("প্রক্সি বন্ধ করা হয়েছে", SfxHelper.Kind.CLICK);
            });
        } else {
            proxyHudBar.setVisibility(View.GONE);
            notifyUser("প্রক্সি বন্ধ করা হয়েছে", SfxHelper.Kind.CLICK);
        }
    }

    // ==================== 7. DEVICE PROFILES MODAL ====================

    private void showAgentModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "📱", "#163456",
                "Device Profiles",
                deviceNames.size() + " PROFILES", "#7DD3FC",
                "Select a browser identity or add your own custom User-Agent",
                body);

        LinearLayout listBox = new LinearLayout(this);
        listBox.setOrientation(LinearLayout.VERTICAL);
        final int[] draftIdx = {selectedAgentIndex};

        Runnable renderList = new Runnable() {
            @Override
            public void run() {
                listBox.removeAllViews();
                for (int i = 0; i < deviceNames.size(); i++) {
                    final int idx = i;
                    boolean selected = (idx == draftIdx[0]);
                    LinearLayout item = new LinearLayout(MainActivity.this);
                    item.setOrientation(LinearLayout.VERTICAL);
                    GradientDrawable bg = new GradientDrawable();
                    bg.setCornerRadius(dp(12));
                    bg.setColor(selected ? 0x330EA5E9 : 0xCC151B26);
                    bg.setStroke(dp(1), selected ? 0x9938BDF8 : 0x26FFFFFF);
                    item.setBackground(bg);
                    item.setPadding(dp(12), dp(10), dp(12), dp(10));

                    LinearLayout top = new LinearLayout(MainActivity.this);
                    top.setOrientation(LinearLayout.HORIZONTAL);
                    top.setGravity(Gravity.CENTER_VERTICAL);

                    TextView nameTv = new TextView(MainActivity.this);
                    nameTv.setText(deviceNames.get(idx) + (selected ? "  ✓" : ""));
                    nameTv.setTextColor(selected ? 0xFF7DD3FC : Color.WHITE);
                    nameTv.setTextSize(12.5f);
                    nameTv.setTypeface(null, Typeface.BOLD);
                    top.addView(nameTv, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));

                    if (idx >= defaultAgentCount) {
                        TextView delTv = new TextView(MainActivity.this);
                        delTv.setText("🗑");
                        delTv.setTextSize(13f);
                        delTv.setPadding(dp(6), 0, dp(2), 0);
                        delTv.setOnClickListener(v -> {
                            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                            deviceNames.remove(idx);
                            userAgents.remove(idx);
                            saveCustomAgents();
                            if (draftIdx[0] >= userAgents.size()) draftIdx[0] = 0;
                            if (selectedAgentIndex >= userAgents.size()) selectedAgentIndex = 0;
                            this.run();
                        });
                        top.addView(delTv);
                    }
                    item.addView(top);

                    TextView uaTv = new TextView(MainActivity.this);
                    uaTv.setText(userAgents.get(idx));
                    uaTv.setTextColor(0xFF94A3B8);
                    uaTv.setTextSize(10.5f);
                    uaTv.setTypeface(Typeface.MONOSPACE);
                    uaTv.setSingleLine(true);
                    uaTv.setEllipsize(TextUtils.TruncateAt.END);
                    uaTv.setPadding(0, dp(3), 0, 0);
                    item.addView(uaTv);

                    item.setOnClickListener(v -> {
                        SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
                        draftIdx[0] = idx;
                        this.run();
                    });

                    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
                    lp.bottomMargin = dp(7);
                    listBox.addView(item, lp);
                }
            }
        };

        renderList.run();
        body.addView(listBox);

        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout.LayoutParams brLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        brLp.topMargin = dp(10);

        AppCompatButton customBtn = createModalButton("+ Custom", R.drawable.btn_settings_gold, 0xFFFDE68A);
        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton applyBtn = createModalButton("Apply", R.drawable.btn_blue_rounded, Color.WHITE);

        customBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
            showAddCustomAgentModal();
        });
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        applyBtn.setOnClickListener(v -> {
            selectedAgentIndex = draftIdx[0];
            prefs.edit().putInt("selected_agent_idx", selectedAgentIndex).apply();
            webView.getSettings().setUserAgentString(userAgents.get(selectedAgentIndex));
            webView.reload();
            dialog.dismiss();
            notifyUser("Device Profile Applied: " + deviceNames.get(selectedAgentIndex), SfxHelper.Kind.SUCCESS);
        });

        LinearLayout.LayoutParams b1 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b1.rightMargin = dp(4);
        LinearLayout.LayoutParams b2 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b2.leftMargin = dp(4);
        b2.rightMargin = dp(4);
        LinearLayout.LayoutParams b3 = new LinearLayout.LayoutParams(0, dp(40), 1f);
        b3.leftMargin = dp(4);

        btnRow.addView(customBtn, b1);
        btnRow.addView(backBtn, b2);
        btnRow.addView(applyBtn, b3);
        body.addView(btnRow, brLp);
        dialog.show();
    }

    private void showAddCustomAgentModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "＋", "#D97706",
                "Add Custom Agent",
                "VALIDATED", "#FCD34D",
                "Mozilla/5.0, AppleWebKit, Safari ও প্ল্যাটফর্ম যাচাইকরণসহ",
                body);

        EditText nameEt = createModalInput("Device Name (যেমন: Pixel 8 FB)", "", false);
        body.addView(nameEt);

        EditText uaEt = createModalInput("Mozilla/5.0 (Linux; Android 14; ...) AppleWebKit/537.36 ...", "", true);
        LinearLayout.LayoutParams uLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        uLp.topMargin = dp(10);
        body.addView(uaEt, uLp);

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton saveBtn = createModalButton("Save Agent", R.drawable.btn_emerald_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
            showAgentModal();
        });
        saveBtn.setOnClickListener(v -> {
            String ua = uaEt.getText().toString().trim();
            if (!ua.contains("Mozilla/5.0")) {
                notifyUser("Invalid User-Agent (Mozilla/5.0 থাকতে হবে)", SfxHelper.Kind.ALERT);
                return;
            }
            String name = nameEt.getText().toString().trim();
            if (name.isEmpty()) name = "Custom Agent " + (deviceNames.size() + 1);
            addAgent(name, ua);
            saveCustomAgents();
            selectedAgentIndex = userAgents.size() - 1;
            prefs.edit().putInt("selected_agent_idx", selectedAgentIndex).apply();
            webView.getSettings().setUserAgentString(ua);
            webView.reload();
            dialog.dismiss();
            notifyUser("Custom Agent সেভ হয়েছে: " + name, SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, saveBtn));
        dialog.show();
    }

    private void saveCustomAgents() {
        StringBuilder namesSb = new StringBuilder();
        StringBuilder uasSb = new StringBuilder();
        for (int i = defaultAgentCount; i < deviceNames.size(); i++) {
            if (namesSb.length() > 0) {
                namesSb.append("||");
                uasSb.append("||");
            }
            namesSb.append(deviceNames.get(i));
            uasSb.append(userAgents.get(i));
        }
        prefs.edit()
                .putString("custom_device_names", namesSb.toString())
                .putString("custom_user_agents", uasSb.toString())
                .apply();
    }

    // ==================== 8. CONTACT SET MODAL ====================

    private void showContactModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "📞", "#DB2777",
                "Contact Set",
                "PHONE / EMAIL", "#7DD3FC",
                "নম্বর বা ইমেইল সেট করুন — Auto Create-এ ব্যবহার হবে",
                body);

        EditText input = createModalInput("নম্বর বা ইমেইল দিন...", savedNumber, false);
        body.addView(input);

        AppCompatButton rndChip = createPillChip("Random BD Number", "#7DD3FC");
        LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        cLp.topMargin = dp(10);
        rndChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            input.setText(generateRandomBdNumber());
        });
        body.addView(rndChip, cLp);

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton saveBtn = createModalButton("Save Contact", R.drawable.btn_blue_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        saveBtn.setOnClickListener(v -> {
            savedNumber = input.getText().toString().trim();
            contactSource = "number";
            prefs.edit().putString("saved_number", savedNumber).putString("contact_source", "number").apply();
            dialog.dismiss();
            notifyUser(savedNumber.isEmpty() ? "Contact খালি" : "Contact সেভ হয়েছে: " + savedNumber, SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, saveBtn));
        dialog.show();
    }

    // ==================== 9. PASSWORD SET MODAL ====================

    private void showPasswordModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🔑", "#D97706",
                "Password Set",
                "AUTO FILL", "#7DD3FC",
                "নতুন অ্যাকাউন্ট তৈরিতে ব্যবহৃত পাসওয়ার্ড নির্ধারণ করুন",
                body);

        EditText input = createModalInput("পাসওয়ার্ড এখানে দিন...", savedPassword, false);
        body.addView(input);

        AppCompatButton genChip = createPillChip("Generate Strong Password", "#FCD34D");
        LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        cLp.topMargin = dp(10);
        genChip.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            input.setText(generateStrongPassword(12));
        });
        body.addView(genChip, cLp);

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton saveBtn = createModalButton("Save Password", R.drawable.btn_amber_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        saveBtn.setOnClickListener(v -> {
            savedPassword = input.getText().toString().trim();
            prefs.edit().putString("saved_password", savedPassword).apply();
            dialog.dismiss();
            notifyUser("Password সেভ হয়েছে", SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, saveBtn));
        dialog.show();
    }

    // ==================== 10. NAME SET MODAL ====================

    private void showNameSetModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🛡", "#4F46E5",
                "Name Set",
                "NAME POOL", "#7DD3FC",
                "Auto Create-এ নামের জেন্ডার ও কাস্টম প্রিফিক্স সেট করুন",
                body);

        final String[] draftMode = {genderMode};
        LinearLayout segRow = new LinearLayout(this);
        segRow.setOrientation(LinearLayout.HORIZONTAL);

        AppCompatButton bMix = createModalButton("Mixed", R.drawable.btn_blue_rounded, Color.WHITE);
        AppCompatButton bMale = createModalButton("Male", R.drawable.btn_neutral_rounded, 0xFFCBD5E1);
        AppCompatButton bFem = createModalButton("Female", R.drawable.btn_neutral_rounded, 0xFFCBD5E1);

        Runnable syncTabs = () -> {
            bMix.setBackgroundResource("mixed".equals(draftMode[0]) ? R.drawable.btn_blue_rounded : R.drawable.input_dark_bg);
            bMix.setTextColor("mixed".equals(draftMode[0]) ? Color.WHITE : 0xFFCBD5E1);
            bMale.setBackgroundResource("male".equals(draftMode[0]) ? R.drawable.btn_blue_rounded : R.drawable.input_dark_bg);
            bMale.setTextColor("male".equals(draftMode[0]) ? Color.WHITE : 0xFFCBD5E1);
            bFem.setBackgroundResource("female".equals(draftMode[0]) ? R.drawable.btn_blue_rounded : R.drawable.input_dark_bg);
            bFem.setTextColor("female".equals(draftMode[0]) ? Color.WHITE : 0xFFCBD5E1);
        };
        syncTabs.run();

        bMix.setOnClickListener(v -> { SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled); draftMode[0] = "mixed"; syncTabs.run(); });
        bMale.setOnClickListener(v -> { SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled); draftMode[0] = "male"; syncTabs.run(); });
        bFem.setOnClickListener(v -> { SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled); draftMode[0] = "female"; syncTabs.run(); });

        LinearLayout.LayoutParams s1 = new LinearLayout.LayoutParams(0, dp(38), 1f);
        s1.rightMargin = dp(4);
        LinearLayout.LayoutParams s2 = new LinearLayout.LayoutParams(0, dp(38), 1f);
        s2.leftMargin = dp(4);
        s2.rightMargin = dp(4);
        LinearLayout.LayoutParams s3 = new LinearLayout.LayoutParams(0, dp(38), 1f);
        s3.leftMargin = dp(4);

        segRow.addView(bMix, s1);
        segRow.addView(bMale, s2);
        segRow.addView(bFem, s3);
        body.addView(segRow);

        EditText prefixEt = createModalInput("Optional Prefix (যেমন: Md বা খালি)", namePrefix, false);
        LinearLayout.LayoutParams pLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        pLp.topMargin = dp(12);
        body.addView(prefixEt, pLp);

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton applyBtn = createModalButton("Apply", R.drawable.btn_blue_rounded, Color.WHITE);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        applyBtn.setOnClickListener(v -> {
            genderMode = draftMode[0];
            namePrefix = prefixEt.getText().toString().trim();
            prefs.edit().putString("gender_mode", genderMode).putString("name_prefix", namePrefix).apply();
            dialog.dismiss();
            notifyUser("Name Set আপডেট হয়েছে", SfxHelper.Kind.SUCCESS);
        });
        body.addView(createActionRow(backBtn, applyBtn));
        dialog.show();
    }

    // ==================== 11. ALL CLEAR & RESET MODAL ====================

    private void showClearModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "🗑", "#E11D48",
                "All Clear & Reset",
                "CONFIRM", "#FDA4AF",
                "আপনি কি নিশ্চিত যে আপনি সমস্ত কুকিজ, ক্যাশে, নম্বর এবং পাসওয়ার্ড মুছে ফেলতে চান?",
                body);

        AppCompatButton cancelBtn = createModalButton("Cancel", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        AppCompatButton clearBtn = createModalButton("All Clear", R.drawable.btn_cta_red, Color.WHITE);
        cancelBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        clearBtn.setOnClickListener(v -> {
            stopAutomation(null);
            cookieManager.removeAllCookies(null);
            cookieManager.flush();
            webView.clearCache(true);
            savedNumber = "";
            savedPassword = "";
            tempMailAddr = "";
            tempMailSid = "";
            contactSource = "number";
            prefs.edit().clear().putBoolean("sfx_enabled", sfxEnabled).apply();
            webView.reload();
            dialog.dismiss();
            notifyUser("সব কুকিজ, ক্যাশে, নম্বর ও পাসওয়ার্ড মুছে ফেলা হয়েছে", SfxHelper.Kind.ALERT);
        });
        LinearLayout row = createActionRow(cancelBtn, clearBtn);
        ((LinearLayout.LayoutParams) row.getLayoutParams()).topMargin = dp(4);
        body.addView(row);
        dialog.show();
    }

    // ==================== 12. HELP & SUPPORT MODAL ====================

    private void showHelpModal() {
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);

        Dialog dialog = buildGlassModal(
                "?", "#0284C7",
                "Help & Support",
                "PRO GUIDE", "#7DD3FC",
                "19-20Auto fb ব্যবহারের সংক্ষিপ্ত নির্দেশিকা",
                body);

        TextView guideTv = new TextView(this);
        guideTv.setText(
                "• উপরের ডানদিকে ভাসমান আইকনে ট্যাপ করলে মেইন মেনু ও সেটিংস প্যানেল ওপেন হয়।\n\n"
                + "• নিচের লাল START AUTO CREATE বাটন চাপলে নাম, জন্মতারিখ, কন্টাক্ট ও পাসওয়ার্ড দিয়ে স্বয়ংক্রিয়ভাবে ফেসবুক সাইনআপ ফর্ম পূরণ হয়।\n\n"
                + "• Login Cookies, Temp Mail, 2FA OTP, Outlook Code ও Proxy সরাসরি পপআপ থেকেই কাজ করে।"
        );
        guideTv.setTextColor(0xFFCBD5E1);
        guideTv.setTextSize(12.5f);
        guideTv.setLineSpacing(dp(3), 1f);
        body.addView(guideTv);

        AppCompatButton backBtn = createModalButton("← Back", R.drawable.btn_neutral_rounded, 0xFFE2E8F0);
        LinearLayout.LayoutParams bLp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(42));
        bLp.topMargin = dp(14);
        backBtn.setOnClickListener(v -> {
            SfxHelper.play(SfxHelper.Kind.CLICK, sfxEnabled);
            dialog.dismiss();
        });
        body.addView(backBtn, bLp);
        dialog.show();
    }

    // ==================== NETWORK & WEBVIEW HELPERS ====================

    private String httpGet(String urlStr) throws Exception {
        return httpGetAuth(urlStr, null);
    }

    private String httpGetAuth(String urlStr, String bearer) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setConnectTimeout(10000);
        conn.setReadTimeout(10000);
        conn.setRequestProperty("Accept", "application/json");
        if (bearer != null) conn.setRequestProperty("Authorization", "Bearer " + bearer);
        return readStream(conn.getResponseCode() >= 400 ? conn.getErrorStream() : conn.getInputStream());
    }

    private String httpPostForm(String urlStr, String body) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setRequestMethod("POST");
        conn.setDoOutput(true);
        conn.setConnectTimeout(10000);
        conn.setReadTimeout(10000);
        conn.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
        try (OutputStream os = conn.getOutputStream()) {
            os.write(body.getBytes(StandardCharsets.UTF_8));
        }
        return readStream(conn.getResponseCode() >= 400 ? conn.getErrorStream() : conn.getInputStream());
    }

    private String readStream(InputStream is) throws Exception {
        if (is == null) return "{}";
        StringBuilder sb = new StringBuilder();
        try (BufferedReader br = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {
            String line;
            while ((line = br.readLine()) != null) sb.append(line);
        }
        return sb.toString();
    }

    private void toggleDesktopMode() {
        isDesktopMode = !isDesktopMode;
        if (isDesktopMode) {
            webView.getSettings().setUserAgentString(
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
            webView.loadUrl("https://www.facebook.com");
            if (btnDesktop != null) btnDesktop.setText("Desktop Mode (ON)");
            notifyUser("Desktop Mode চালু", SfxHelper.Kind.CLICK);
        } else {
            webView.getSettings().setUserAgentString(userAgents.get(selectedAgentIndex));
            webView.loadUrl(TARGET_URL);
            if (btnDesktop != null) btnDesktop.setText("Desktop Mode (OFF)");
            notifyUser("Mobile Mode চালু", SfxHelper.Kind.CLICK);
        }
    }

    private String extractCookieField(String cookies, String key) {
        if (cookies == null || key == null) return "Not Found";
        for (String part : cookies.split(";")) {
            String t = part.trim();
            if (t.startsWith(key + "=")) {
                return t.substring(key.length() + 1).trim();
            }
        }
        return "Not Found";
    }

    private void copyToClipboard(String label, String value) {
        ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        if (cm != null && value != null) {
            cm.setPrimaryClip(ClipData.newPlainText(label, value));
            notifyUser(label + " কপি হয়েছে", SfxHelper.Kind.SUCCESS);
        }
    }

    private void loadDefaultAgents() {
        addAgent("Default Android", "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36");
        addAgent("Update Msgnr-580", "Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.49.91]");
        addAgent("Update FB-580", "Mozilla/5.0 (Linux; Android 13; Pixel 7 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.51.74]");
        addAgent("Update Lite-532", "Mozilla/5.0 (Linux; Android 12; SM-A525F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Mobile Safari/537.36 [FBAN/FBLite;FBAV/532.0.0.0.62]");
        addAgent("SM J3 Msgnr-138", "Mozilla/5.0 (Linux; Android 7.0; SM-J320FN) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Mobile Safari/537.36");
        addAgent("iP 5S Msngr-138", "Mozilla/5.0 (iPhone; CPU iPhone OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1");
        addAgent("iP_messenger_209", "Mozilla/5.0 (iPhone; CPU iPhone OS 15_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6.6 Mobile/15E148 Safari/604.1");
        addAgent("iphon_lite-488", "Mozilla/5.0 (iPhone; CPU iPhone OS 14_8_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1");
        addAgent("iP_official_566", "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1");
        addAgent("Samsung official", "Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36");
        addAgent("Windows-7 fb", "Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36");
        addAgent("Windows-10 fb", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
        addAgent("Default Desktop", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
        defaultAgentCount = deviceNames.size();
    }

    private void addAgent(String name, String ua) {
        deviceNames.add(name);
        userAgents.add(ua);
    }

    private void loadCustomAgents() {
        String names = prefs.getString("custom_device_names", "");
        String uas = prefs.getString("custom_user_agents", "");
        if (!names.isEmpty() && !uas.isEmpty()) {
            String[] nArr = names.split("\\|\\|");
            String[] uArr = uas.split("\\|\\|");
            int count = Math.min(nArr.length, uArr.length);
            for (int i = 0; i < count; i++) {
                if (!nArr[i].trim().isEmpty() && !uArr[i].trim().isEmpty()) {
                    addAgent(nArr[i].trim(), uArr[i].trim());
                }
            }
        }
    }

    @Override
    protected void onDestroy() {
        stopAutomationLoopOnly();
        mainHandler.removeCallbacksAndMessages(null);
        networkExecutor.shutdownNow();
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
