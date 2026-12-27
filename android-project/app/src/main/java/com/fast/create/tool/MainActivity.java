package com.fast.create.tool;

import android.annotation.SuppressLint;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.ColorStateList;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.InputType;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.HttpAuthHandler;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.OnBackPressedCallback;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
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
    private TextView tvMenuTitle;

    private final List<String> deviceNames = new ArrayList<>();
    private final List<String> userAgents = new ArrayList<>();
    private int defaultAgentCount = 0;
    private int selectedAgentIndex = 0;
    private boolean isDesktopMode = false;

    private String savedNumber = "";
    private String savedPassword = "";
    private String saved2faSecret = "";
    private String genderMode = "mixed";
    private String namePrefix = "";
    private String tempMailSid = "";
    private String tempMailAddr = "";
    private String proxyAuthUser = "";
    private String proxyAuthPass = "";
    private Button btnDesktop;

    private static final String[] MALE_FIRST = {
        "Rahim","Karim","Abdul","Mohammad","Nurul","Fazlul","Shafiqul","Mahbubur",
        "Tanvir","Sakib","Tamim","Mashrafe","Shakib","Mushfiqur","Hassan","Iqbal"
    };
    private static final String[] FEMALE_FIRST = {
        "Fatima","Ayesha","Khadija","Roksana","Nasrin","Sadia","Jannatul","Farzana","Nusrat","Mehjabin"
    };
    private static final String[] LAST_NAMES = {
        "Uddin","Ali","Islam","Haque","Rahman","Hossain","Ahmed","Khan","Chowdhury","Mahmud","Hasan","Sheikh"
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

        loadDefaultAgents();
        loadCustomAgents();

        webView = findViewById(R.id.webview);
        menuCard = findViewById(R.id.menu_card);
        mainMenuPanel = findViewById(R.id.panel_main_menu);
        settingsPanel = findViewById(R.id.panel_settings_menu);
        proxyHudBar = findViewById(R.id.proxy_hud_bar);
        proxyHudText = findViewById(R.id.proxy_hud_text);
        tvMenuTitle = findViewById(R.id.tv_menu_title);
        btnDesktop = findViewById(R.id.btn_desktop);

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
        settings.setUserAgentString(userAgents.get(0));
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                    return false;
                }
                return true;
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
                    menuCard.setVisibility(View.GONE);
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
            if (menuCard.getVisibility() == View.VISIBLE) {
                menuCard.setVisibility(View.GONE);
            } else {
                menuCard.setVisibility(View.VISIBLE);
            }
        });

        findViewById(R.id.btn_menu_close).setOnClickListener(v -> menuCard.setVisibility(View.GONE));

        findViewById(R.id.fab_telegram_btn).setOnClickListener(v -> {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/")));
            } catch (Exception e) {
                showToast("Telegram app not found");
            }
        });

        findViewById(R.id.btn_open_settings).setOnClickListener(v -> {
            mainMenuPanel.setVisibility(View.GONE);
            settingsPanel.setVisibility(View.VISIBLE);
            tvMenuTitle.setText("Settings PRO");
        });

        findViewById(R.id.btn_settings_back).setOnClickListener(v -> {
            settingsPanel.setVisibility(View.GONE);
            mainMenuPanel.setVisibility(View.VISIBLE);
            tvMenuTitle.setText("19-20Auto fb PRO");
        });

        findViewById(R.id.btn_start_auto_cta).setOnClickListener(v -> handleStartAuto());
        findViewById(R.id.btn_autocret).setOnClickListener(v -> handleStartAuto());

        findViewById(R.id.btn_uid).setOnClickListener(v -> {
            String cookies = cookieManager.getCookie(TARGET_URL);
            String uid = extractCookieField(cookies, "c_user");
            if ("Not Found".equals(uid)) showToast("UID not found");
            else copyToClipboard("UID", uid);
        });

        findViewById(R.id.btn_cookies).setOnClickListener(v -> {
            String cookies = cookieManager.getCookie(TARGET_URL);
            if (cookies == null || cookies.isEmpty()) showToast("No active cookies");
            else copyToClipboard("Cookies", cookies);
        });

        findViewById(R.id.btn_2fa).setOnClickListener(v -> {
            if (saved2faSecret.isEmpty()) showOtpDialog();
            else copyToClipboard("2FA Key", saved2faSecret);
        });

        findViewById(R.id.btn_contact_set).setOnClickListener(v -> showNumberDialog(false));
        findViewById(R.id.btn_pw).setOnClickListener(v -> showPasswordDialog());
        findViewById(R.id.btn_reload).setOnClickListener(v -> webView.reload());
        findViewById(R.id.btn_otp).setOnClickListener(v -> showOtpDialog());
        findViewById(R.id.btn_login_cookies).setOnClickListener(v -> showLoginCookiesDialog());
        findViewById(R.id.btn_proxy).setOnClickListener(v -> showProxyDialog());
        findViewById(R.id.btn_agent).setOnClickListener(v -> showAgentDialog());
        findViewById(R.id.btn_desktop).setOnClickListener(v -> toggleDesktopMode());
        findViewById(R.id.btn_clear).setOnClickListener(v -> showClearDialog());

        findViewById(R.id.btn_temp_mail).setOnClickListener(v -> showTempMailDialog());
        findViewById(R.id.btn_name_set).setOnClickListener(v -> showNameSetDialog());
        findViewById(R.id.btn_pw_change).setOnClickListener(v -> showPasswordDialog());
        findViewById(R.id.btn_contact_change).setOnClickListener(v -> showNumberDialog(false));
        findViewById(R.id.btn_outlook_code).setOnClickListener(v -> showOutlookDialog());
        findViewById(R.id.btn_help).setOnClickListener(v -> showHelpDialog());

        findViewById(R.id.proxy_btn_off).setOnClickListener(v -> clearProxy());
    }

    private void handleStartAuto() {
        if (savedNumber.isEmpty()) {
            showNumberDialog(true);
            return;
        }
        menuCard.setVisibility(View.GONE);
        performAutoCretAutomation();
    }

    private String escapeJsString(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\")
                .replace("'", "\\'")
                .replace("\"", "\\\"")
                .replace("\r", "\\r")
                .replace("\n", "\\n");
    }

    private void performAutoCretAutomation() {
        if (webView == null) return;
        boolean isFemale = "female".equals(genderMode)
                || (!"male".equals(genderMode) && random.nextBoolean());
        String baseFirst = isFemale
                ? FEMALE_FIRST[random.nextInt(FEMALE_FIRST.length)]
                : MALE_FIRST[random.nextInt(MALE_FIRST.length)];
        String first = namePrefix.isEmpty() ? baseFirst : (namePrefix + " " + baseFirst);
        String last = LAST_NAMES[random.nextInt(LAST_NAMES.length)];
        String pw = savedPassword.isEmpty() ? "FbTool@" + (1000 + random.nextInt(8999)) : savedPassword;
        String day = String.valueOf(1 + random.nextInt(28));
        String month = String.valueOf(1 + random.nextInt(12));
        String year = String.valueOf(1996 + random.nextInt(8));

        String js = "(function(){"
                + "function fill(sel,v){var e=document.querySelector(sel);if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}}"
                + "fill('input[name=firstname]','" + escapeJsString(first) + "');"
                + "fill('input[name=lastname]','" + escapeJsString(last) + "');"
                + "fill('input[name=reg_email__]','" + escapeJsString(savedNumber) + "');"
                + "fill('input[name=reg_passwd__]','" + escapeJsString(pw) + "');"
                + "var d=document.querySelector('select[name=birthday_day]');if(d)d.value='" + day + "';"
                + "var m=document.querySelector('select[name=birthday_month]');if(m)m.value='" + month + "';"
                + "var y=document.querySelector('select[name=birthday_year]');if(y)y.value='" + year + "';"
                + "})();";

        webView.evaluateJavascript(js, null);
        showToast("Auto Create Filled: " + first + " " + last);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private AlertDialog.Builder newGlassDialog() {
        return new AlertDialog.Builder(this, R.style.Theme_AutoFbPro_Dialog);
    }

    private void showGlassDialog(AlertDialog.Builder builder) {
        AlertDialog dialog = builder.create();
        if (dialog.getWindow() != null) {
            dialog.getWindow().setBackgroundDrawableResource(R.drawable.dialog_glass_bg);
            dialog.getWindow().setDimAmount(0.35f);
        }
        dialog.show();
    }

    private EditText createStyledInput(String hint, String value, boolean multiline) {
        EditText input = new EditText(this);
        input.setHint(hint);
        if (value != null && !value.isEmpty()) {
            input.setText(value);
        }
        input.setTextColor(0xFFFFFFFF);
        input.setHintTextColor(0xFF94A3B8);
        input.setTextSize(14f);
        input.setBackgroundResource(R.drawable.input_dark_bg);
        input.setPadding(dp(14), dp(12), dp(14), dp(12));
        if (multiline) {
            input.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            input.setMinLines(2);
            input.setMaxLines(4);
        }
        return input;
    }

    private LinearLayout wrapDialogView(View child) {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(20), dp(12), dp(20), dp(4));
        box.addView(child);
        return box;
    }

    private void styleRadioButton(RadioButton rb) {
        rb.setTextColor(0xFFF8FAFC);
        rb.setTextSize(14f);
        rb.setButtonTintList(ColorStateList.valueOf(0xFF38BDF8));
        rb.setPadding(dp(8), dp(8), dp(8), dp(8));
    }

    private void showNumberDialog(boolean startAfterSave) {
        EditText input = createStyledInput("Number or Email...", savedNumber, false);
        showGlassDialog(newGlassDialog()
                .setTitle("Contact Set")
                .setView(wrapDialogView(input))
                .setPositiveButton("Save", (d, w) -> {
                    savedNumber = input.getText().toString().trim();
                    prefs.edit().putString("saved_number", savedNumber).apply();
                    showToast("Saved Contact");
                    if (startAfterSave && !savedNumber.isEmpty()) {
                        performAutoCretAutomation();
                    }
                })
                .setNegativeButton("Cancel", null));
    }

    private void showPasswordDialog() {
        EditText input = createStyledInput("Password...", savedPassword, false);
        showGlassDialog(newGlassDialog()
                .setTitle("Password Set")
                .setView(wrapDialogView(input))
                .setPositiveButton("Save", (d, w) -> {
                    savedPassword = input.getText().toString().trim();
                    prefs.edit().putString("saved_password", savedPassword).apply();
                    showToast("Saved Password");
                })
                .setNegativeButton("Cancel", null));
    }

    private void showOtpDialog() {
        EditText input = createStyledInput("32-char Base32 Secret Key...", saved2faSecret, false);
        showGlassDialog(newGlassDialog()
                .setTitle("2FA Authenticator")
                .setView(wrapDialogView(input))
                .setPositiveButton("Generate & Copy", (d, w) -> {
                    String raw = input.getText().toString().trim();
                    saved2faSecret = raw;
                    prefs.edit().putString("saved_2fa", raw).apply();
                    try {
                        String code = TotpHelper.generateTOTP(raw);
                        copyToClipboard("2FA OTP", code);
                    } catch (Exception e) {
                        showToast("Invalid 2FA Secret: " + e.getMessage());
                    }
                })
                .setNegativeButton("Back", null));
    }

    private void showLoginCookiesDialog() {
        EditText input = createStyledInput("c_user=1000...; xs=...; datr=...", null, true);
        showGlassDialog(newGlassDialog()
                .setTitle("Login Cookies")
                .setView(wrapDialogView(input))
                .setPositiveButton("Login Now", (d, w) -> {
                    String raw = input.getText().toString().trim();
                    if (!raw.isEmpty()) {
                        for (String part : raw.split(";")) {
                            cookieManager.setCookie(TARGET_URL, part.trim());
                        }
                        cookieManager.flush();
                        webView.reload();
                        showToast("Cookies Applied");
                    }
                })
                .setNegativeButton("Back", null));
    }

    private void showProxyDialog() {
        EditText input = createStyledInput("host:port or host:port:user:pass", null, false);
        showGlassDialog(newGlassDialog()
                .setTitle("App Proxy")
                .setView(wrapDialogView(input))
                .setPositiveButton("Connect", (d, w) -> {
                    String raw = input.getText().toString().trim();
                    String[] parts = raw.split("[:|]");
                    if (parts.length < 2) {
                        showToast("Invalid format");
                        return;
                    }
                    String proxyUrl = parts[0].trim() + ":" + parts[1].trim();
                    proxyAuthUser = parts.length >= 3 ? parts[2].trim() : "";
                    proxyAuthPass = parts.length >= 4 ? parts[3].trim() : "";
                    if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
                        ProxyConfig cfg = new ProxyConfig.Builder().addProxyRule(proxyUrl).build();
                        ProxyController.getInstance().setProxyOverride(cfg, mainHandler::post, () -> {
                            proxyHudText.setText("Proxy: " + proxyUrl);
                            proxyHudBar.setVisibility(View.VISIBLE);
                            showToast("Proxy Connected: " + proxyUrl);
                        });
                    } else {
                        showToast("Proxy override unsupported on this WebView");
                    }
                })
                .setNegativeButton("Back", null));
    }

    private void clearProxy() {
        proxyAuthUser = "";
        proxyAuthPass = "";
        if (WebViewFeature.isFeatureSupported(WebViewFeature.PROXY_OVERRIDE)) {
            ProxyController.getInstance().clearProxyOverride(mainHandler::post, () -> {
                proxyHudBar.setVisibility(View.GONE);
                showToast("Proxy Disconnected");
            });
        } else {
            proxyHudBar.setVisibility(View.GONE);
        }
    }

    private void showAgentDialog() {
        RadioGroup rg = new RadioGroup(this);
        rg.setPadding(dp(20), dp(10), dp(20), dp(10));
        for (int i = 0; i < deviceNames.size(); i++) {
            RadioButton rb = new RadioButton(this);
            rb.setText(deviceNames.get(i));
            rb.setId(i);
            styleRadioButton(rb);
            rg.addView(rb);
        }
        rg.check(selectedAgentIndex);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(rg);

        showGlassDialog(newGlassDialog()
                .setTitle("Device Profiles")
                .setView(scroll)
                .setPositiveButton("Apply", (d, w) -> {
                    int checked = rg.getCheckedRadioButtonId();
                    if (checked >= 0 && checked < userAgents.size()) {
                        selectedAgentIndex = checked;
                        webView.getSettings().setUserAgentString(userAgents.get(checked));
                        webView.reload();
                        showToast("Applied: " + deviceNames.get(checked));
                    }
                })
                .setNeutralButton("Custom UA", (d, w) -> showAddCustomAgentDialog())
                .setNegativeButton("Back", null));
    }

    private void showAddCustomAgentDialog() {
        LinearLayout layout = new LinearLayout(this);
        layout.setOrientation(LinearLayout.VERTICAL);
        layout.setPadding(dp(20), dp(12), dp(20), dp(4));

        EditText nameEt = createStyledInput("Device Name (e.g. Pixel 8 FB)", null, false);
        EditText uaEt = createStyledInput("Mozilla/5.0 (...) AppleWebKit/537.36 ...", null, true);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(10);
        uaEt.setLayoutParams(lp);

        layout.addView(nameEt);
        layout.addView(uaEt);

        showGlassDialog(newGlassDialog()
                .setTitle("Add Custom Agent")
                .setView(layout)
                .setPositiveButton("Save Agent", (d, w) -> {
                    String ua = uaEt.getText().toString().trim();
                    if (!ua.contains("Mozilla/5.0")) {
                        showToast("Invalid User-Agent (must contain Mozilla/5.0)");
                        return;
                    }
                    String name = nameEt.getText().toString().trim();
                    if (name.isEmpty()) name = "Custom Agent " + (deviceNames.size() + 1);
                    addAgent(name, ua);
                    saveCustomAgents();
                    selectedAgentIndex = userAgents.size() - 1;
                    webView.getSettings().setUserAgentString(ua);
                    webView.reload();
                    showToast("Saved Custom Agent: " + name);
                })
                .setNegativeButton("Back", null));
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

    private void showTempMailDialog() {
        showToast("Generating live Temp Mail...");
        networkExecutor.execute(() -> {
            try {
                String jsonStr = httpGet("https://api.guerrillamail.com/ajax.php?f=get_email_address&ip=127.0.0.1&agent=AutoFbPro");
                JSONObject obj = new JSONObject(jsonStr);
                String email = obj.optString("email_addr", "");
                String sid = obj.optString("sid_token", "");
                mainHandler.post(() -> {
                    if (email.isEmpty()) {
                        showToast("Temp Mail API error");
                        return;
                    }
                    tempMailAddr = email;
                    tempMailSid = sid;
                    showGlassDialog(newGlassDialog()
                            .setTitle("Temp Mail (Live)")
                            .setMessage("Address:\n" + email)
                            .setPositiveButton("Use & Copy", (d, w) -> {
                                savedNumber = email;
                                prefs.edit().putString("saved_number", email).apply();
                                copyToClipboard("Temp Mail", email);
                            })
                            .setNeutralButton("Check Inbox", (d, w) -> checkTempMailInbox())
                            .setNegativeButton("Back", null));
                });
            } catch (Exception e) {
                mainHandler.post(() -> showToast("Temp Mail Error: " + e.getMessage()));
            }
        });
    }

    private void checkTempMailInbox() {
        if (tempMailSid.isEmpty()) {
            showToast("Generate Temp Mail first");
            return;
        }
        showToast("Checking live inbox...");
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
                } else {
                    sb.append("No emails yet for:\n").append(tempMailAddr);
                }
                final String otpFinal = foundOtp;
                final String msgFinal = sb.toString().trim();
                mainHandler.post(() -> {
                    AlertDialog.Builder b = newGlassDialog()
                            .setTitle("Live Inbox")
                            .setMessage(msgFinal)
                            .setNeutralButton("Refresh", (d, w) -> checkTempMailInbox())
                            .setNegativeButton("Back", null);
                    if (otpFinal != null) {
                        b.setPositiveButton("Copy OTP (" + otpFinal + ")", (d, w) -> copyToClipboard("OTP", otpFinal));
                    }
                    showGlassDialog(b);
                });
            } catch (Exception e) {
                mainHandler.post(() -> showToast("Inbox Error: " + e.getMessage()));
            }
        });
    }

    private void showNameSetDialog() {
        LinearLayout layout = new LinearLayout(this);
        layout.setOrientation(LinearLayout.VERTICAL);
        layout.setPadding(dp(20), dp(10), dp(20), dp(4));

        RadioGroup rg = new RadioGroup(this);
        String[] modes = {"mixed", "male", "female"};
        String[] labels = {"Mixed (Random)", "Male Only", "Female Only"};
        for (int i = 0; i < modes.length; i++) {
            RadioButton rb = new RadioButton(this);
            rb.setText(labels[i]);
            rb.setId(i);
            styleRadioButton(rb);
            rg.addView(rb);
            if (modes[i].equals(genderMode)) rg.check(i);
        }

        EditText prefixEt = createStyledInput("Optional Prefix (e.g. Md)", namePrefix, false);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(10);
        prefixEt.setLayoutParams(lp);

        layout.addView(rg);
        layout.addView(prefixEt);

        showGlassDialog(newGlassDialog()
                .setTitle("Name Set")
                .setView(layout)
                .setPositiveButton("Apply", (d, w) -> {
                    int idx = rg.getCheckedRadioButtonId();
                    if (idx >= 0 && idx < modes.length) {
                        genderMode = modes[idx];
                    }
                    namePrefix = prefixEt.getText().toString().trim();
                    prefs.edit()
                            .putString("gender_mode", genderMode)
                            .putString("name_prefix", namePrefix)
                            .apply();
                    showToast("Name Set Updated");
                })
                .setNegativeButton("Back", null));
    }

    private void showOutlookDialog() {
        EditText input = createStyledInput("email@hotmail.com|pass|refresh_token|client_id", null, true);
        showGlassDialog(newGlassDialog()
                .setTitle("Outlook Code")
                .setView(wrapDialogView(input))
                .setPositiveButton("Get Latest Mail", (d, w) -> {
                    String line = input.getText().toString().trim();
                    String[] parts = line.split("\\|");
                    if (parts.length < 4) {
                        showToast("Format: email|pass|refresh_token|client_id");
                        return;
                    }
                    String refreshToken = parts[2].trim();
                    String clientId = parts[3].trim();
                    showToast("Fetching Outlook code...");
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
                                if (codeOut != null) {
                                    copyToClipboard("Outlook Code", codeOut);
                                    showGlassDialog(newGlassDialog()
                                            .setTitle("Outlook Code: " + codeOut)
                                            .setMessage(previewOut)
                                            .setPositiveButton("OK", null));
                                } else {
                                    showGlassDialog(newGlassDialog()
                                            .setTitle("Latest Inbox")
                                            .setMessage(previewOut)
                                            .setPositiveButton("OK", null));
                                }
                            });
                        } catch (Exception e) {
                            mainHandler.post(() -> showToast("Outlook Error: " + e.getMessage()));
                        }
                    });
                })
                .setNegativeButton("Back", null));
    }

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

    private void showHelpDialog() {
        showGlassDialog(newGlassDialog()
                .setTitle("Help & Support")
                .setMessage("• Tap top-right 19-20Auto fb floating button to open Menu & Settings.\n"
                        + "• Tap START AUTO CREATE to auto-fill Facebook signup fields.\n"
                        + "• Use Login Cookies, Temp Mail, 2FA OTP & Proxy from Settings.")
                .setPositiveButton("OK", null));
    }

    private void toggleDesktopMode() {
        isDesktopMode = !isDesktopMode;
        if (isDesktopMode) {
            webView.getSettings().setUserAgentString(
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
            webView.loadUrl("https://www.facebook.com");
            if (btnDesktop != null) btnDesktop.setText("Desktop Mode (ON)");
            showToast("Desktop Mode ON");
        } else {
            webView.getSettings().setUserAgentString(userAgents.get(selectedAgentIndex));
            webView.loadUrl(TARGET_URL);
            if (btnDesktop != null) btnDesktop.setText("Desktop Mode (OFF)");
            showToast("Mobile Mode ON");
        }
    }

    private void showClearDialog() {
        showGlassDialog(newGlassDialog()
                .setTitle("All Clear")
                .setMessage("আপনি কি নিশ্চিত যে আপনি সমস্ত কুকিজ, ক্যাশে, নম্বর এবং পাসওয়ার্ড মুছে ফেলতে চান?")
                .setPositiveButton("ALL CLEAR", (d, w) -> {
                    cookieManager.removeAllCookies(null);
                    cookieManager.flush();
                    webView.clearCache(true);
                    savedNumber = "";
                    savedPassword = "";
                    prefs.edit().clear().apply();
                    webView.reload();
                    showToast("Cleared all data");
                })
                .setNegativeButton("Cancel", null));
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
            showToast(label + " Copied");
        }
    }

    private void showToast(String msg) {
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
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
        mainHandler.removeCallbacksAndMessages(null);
        networkExecutor.shutdownNow();
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
