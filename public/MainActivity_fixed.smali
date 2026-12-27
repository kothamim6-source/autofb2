.class public Lcom/cookies/tool/fb/MainActivity;
.super Landroidx/appcompat/app/AppCompatActivity;
.source "MainActivity.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/cookies/tool/fb/MainActivity$100000002;,
        Lcom/cookies/tool/fb/MainActivity$100000003;,
        Lcom/cookies/tool/fb/MainActivity$100000004;,
        Lcom/cookies/tool/fb/MainActivity$100000005;,
        Lcom/cookies/tool/fb/MainActivity$100000006;,
        Lcom/cookies/tool/fb/MainActivity$100000007;,
        Lcom/cookies/tool/fb/MainActivity$100000008;,
        Lcom/cookies/tool/fb/MainActivity$100000009;,
        Lcom/cookies/tool/fb/MainActivity$100000010;,
        Lcom/cookies/tool/fb/MainActivity$100000011;,
        Lcom/cookies/tool/fb/MainActivity$100000012;,
        Lcom/cookies/tool/fb/MainActivity$100000013;,
        Lcom/cookies/tool/fb/MainActivity$100000014;,
        Lcom/cookies/tool/fb/MainActivity$100000015;,
        Lcom/cookies/tool/fb/MainActivity$100000016;,
        Lcom/cookies/tool/fb/MainActivity$100000017;,
        Lcom/cookies/tool/fb/MainActivity$100000018;,
        Lcom/cookies/tool/fb/MainActivity$100000019;,
        Lcom/cookies/tool/fb/MainActivity$100000020;,
        Lcom/cookies/tool/fb/MainActivity$100000021;,
        Lcom/cookies/tool/fb/MainActivity$100000022;,
        Lcom/cookies/tool/fb/MainActivity$100000023;,
        Lcom/cookies/tool/fb/MainActivity$100000024;,
        Lcom/cookies/tool/fb/MainActivity$100000025;,
        Lcom/cookies/tool/fb/MainActivity$100000027;,
        Lcom/cookies/tool/fb/MainActivity$100000028;,
        Lcom/cookies/tool/fb/MainActivity$100000030;,
        Lcom/cookies/tool/fb/MainActivity$100000031;,
        Lcom/cookies/tool/fb/MainActivity$100000032;,
        Lcom/cookies/tool/fb/MainActivity$100000033;,
        Lcom/cookies/tool/fb/MainActivity$100000034;,
        Lcom/cookies/tool/fb/MainActivity$100000035;,
        Lcom/cookies/tool/fb/MainActivity$100000036;,
        Lcom/cookies/tool/fb/MainActivity$100000037;
    }
.end annotation


# instance fields
.field private autoCretStep:I

.field private autoHandler:Landroid/os/Handler;

.field private final bdFirstNames:[Ljava/lang/String;

.field private final bdLastNames:[Ljava/lang/String;

.field private btnDesktop:Landroid/widget/Button;

.field private cookieManager:Landroid/webkit/CookieManager;

.field private currentAgent:Ljava/lang/String;

.field private currentAgentIndex:I

.field private defaultAgentCount:I

.field private deviceNames:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private isAutoCretActive:Z

.field private isDesktopMode:Z

.field private numberDialog:Landroidx/appcompat/app/AlertDialog;

.field private prefs:Landroid/content/SharedPreferences;

.field private pwDialog:Landroidx/appcompat/app/AlertDialog;

.field private random:Ljava/util/Random;

.field private savedNumber:Ljava/lang/String;

.field private savedPassword:Ljava/lang/String;

.field private userAgents:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private webView:Landroid/webkit/WebView;


# direct methods
.method public constructor <init>()V
    .registers 54

    .line 1577
    move-object/from16 v0, p0

    invoke-direct/range {p0 .. p0}, Landroidx/appcompat/app/AppCompatActivity;-><init>()V

    const/4 v1, 0x0

    iput-boolean v1, v0, Lcom/cookies/tool/fb/MainActivity;->isDesktopMode:Z

    const-string v2, ""

    iput-object v2, v0, Lcom/cookies/tool/fb/MainActivity;->currentAgent:Ljava/lang/String;

    const/4 v3, -0x1

    iput v3, v0, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    iput-object v2, v0, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    iput-object v2, v0, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    iput-boolean v1, v0, Lcom/cookies/tool/fb/MainActivity;->isAutoCretActive:Z

    new-instance v2, Landroid/os/Handler;

    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    move-result-object v3

    invoke-direct {v2, v3}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    iput-object v2, v0, Lcom/cookies/tool/fb/MainActivity;->autoHandler:Landroid/os/Handler;

    new-instance v2, Ljava/util/Random;

    invoke-direct {v2}, Ljava/util/Random;-><init>()V

    iput-object v2, v0, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    iput v1, v0, Lcom/cookies/tool/fb/MainActivity;->autoCretStep:I

    const/16 v2, 0xd

    iput v2, v0, Lcom/cookies/tool/fb/MainActivity;->defaultAgentCount:I

    const/4 v1, 0x0

    move-object v2, v1

    check-cast v2, Landroidx/appcompat/app/AlertDialog;

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->numberDialog:Landroidx/appcompat/app/AlertDialog;

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->pwDialog:Landroidx/appcompat/app/AlertDialog;

    const-string v3, "Rahim"

    const-string v4, "Karim"

    const-string v5, "Abdul"

    const-string v6, "Mohammad"

    const-string v7, "Nurul"

    const-string v8, "Fazlul"

    const-string v9, "Shafiqul"

    const-string v10, "Mahbubur"

    const-string v11, "Golam"

    const-string v12, "Amirul"

    const-string v13, "Kamal"

    const-string v14, "Jamal"

    const-string v15, "Sajjad"

    const-string v16, "Rafiqul"

    const-string v17, "Tariqul"

    const-string v18, "Habibur"

    const-string v19, "Mizanur"

    const-string v20, "Shamsur"

    const-string v21, "Badrul"

    const-string v22, "Nasir"

    const-string v23, "Fatima"

    const-string v24, "Ayesha"

    const-string v25, "Khadija"

    const-string v26, "Roksana"

    const-string v27, "Nasrin"

    const-string v28, "Shahana"

    const-string v29, "Taslima"

    const-string v30, "Rina"

    const-string v31, "Rahima"

    const-string v32, "Josna"

    const-string v33, "Tanvir"

    const-string v34, "Sakib"

    const-string v35, "Tamim"

    const-string v36, "Mashrafe"

    const-string v37, "Shakib"

    const-string v38, "Mushfiqur"

    const-string v39, "Mahmudullah"

    const-string v40, "Liton"

    const-string v41, "Soumya"

    const-string v42, "Mustafizur"

    const-string v43, "Sadia"

    const-string v44, "Jannatul"

    const-string v45, "Farzana"

    const-string v46, "Nusrat"

    const-string v47, "Tishma"

    const-string v48, "Mehjabin"

    const-string v49, "Sabrina"

    const-string v50, "Srabonti"

    const-string v51, "Sharmin"

    const-string v52, "Mousumi"

    filled-new-array/range {v3 .. v52}, [Ljava/lang/String;

    move-result-object v1

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->bdFirstNames:[Ljava/lang/String;

    const-string v2, "Uddin"

    const-string v3, "Mia"

    const-string v4, "Kader"

    const-string v5, "Ali"

    const-string v6, "Islam"

    const-string v7, "Haque"

    const-string v8, "Rahman"

    const-string v9, "Mustafa"

    const-string v10, "Hossain"

    const-string v11, "Ahmed"

    const-string v12, "Khan"

    const-string v13, "Sarkar"

    const-string v14, "Begum"

    const-string v15, "Aktar"

    const-string v16, "Khatun"

    const-string v17, "Parvin"

    const-string v18, "Razia"

    const-string v19, "Jahan"

    const-string v20, "Ara"

    const-string v21, "Banu"

    const-string v22, "Chowdhury"

    const-string v23, "Siddique"

    const-string v24, "Mahmud"

    const-string v25, "Hasan"

    const-string v26, "Karim"

    const-string v27, "Rahim"

    const-string v28, "Miah"

    const-string v29, "Bhuiyan"

    const-string v30, "Mondol"

    const-string v31, "Sheikh"

    const-string v32, "Rahman"

    const-string v33, "Hossain"

    const-string v34, "Ahmed"

    const-string v35, "Khan"

    const-string v36, "Islam"

    const-string v37, "Uddin"

    const-string v38, "Mia"

    const-string v39, "Ali"

    const-string v40, "Hassan"

    const-string v41, "Iqbal"

    const-string v42, "Islam"

    const-string v43, "Ferdous"

    const-string v44, "Ria"

    const-string v45, "Imrose"

    const-string v46, "Aktar"

    const-string v47, "Rahman"

    const-string v48, "Parvin"

    const-string v49, "Nargis"

    const-string v50, "Islam"

    const-string v51, "Aktar"

    filled-new-array/range {v2 .. v51}, [Ljava/lang/String;

    move-result-object v1

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->bdLastNames:[Ljava/lang/String;

    return-void
.end method

.method static synthetic access$1000036(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->performAutoCretAutomation()V

    return-void
.end method

.method static synthetic access$1000038(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->resetAutoCretButton()V

    return-void
.end method

.method static synthetic access$1000039(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;I)V
    .registers 3

    invoke-direct {p0, p1, p2}, Lcom/cookies/tool/fb/MainActivity;->showPremiumToast(Ljava/lang/String;I)V

    return-void
.end method

.method static synthetic access$1000045(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showOtpDialog()V

    return-void
.end method

.method static synthetic access$1000046(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)Ljava/lang/String;
    .registers 2

    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->generateTOTP(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$1000050(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->saveCustomAgents()V

    return-void
.end method

.method static synthetic access$1000052(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)Z
    .registers 2

    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->isValidUserAgent(Ljava/lang/String;)Z

    move-result p0

    return p0
.end method

.method static synthetic access$1000053(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)Ljava/lang/String;
    .registers 2

    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->getUserAgentError(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$1000054(Lcom/cookies/tool/fb/MainActivity;)Landroid/graphics/drawable/GradientDrawable;
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->getSelectedBackground()Landroid/graphics/drawable/GradientDrawable;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$1000055(Lcom/cookies/tool/fb/MainActivity;)Landroid/graphics/drawable/GradientDrawable;
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->getNormalBackground()Landroid/graphics/drawable/GradientDrawable;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$1000060(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showAgentDialog()V

    return-void
.end method

.method static synthetic access$1000065(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showAddAgentDialog()V

    return-void
.end method

.method static synthetic access$1000069(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showClearDialog()V

    return-void
.end method

.method static synthetic access$1000073(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showNumberSetDialog()V

    return-void
.end method

.method static synthetic access$1000077(Lcom/cookies/tool/fb/MainActivity;)V
    .registers 1

    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->showPwSetDialog()V

    return-void
.end method

.method static synthetic access$1000080(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)V
    .registers 2

    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->showToastSafe(Ljava/lang/String;)V

    return-void
.end method

.method static synthetic access$1000081(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .registers 3

    invoke-direct {p0, p1, p2}, Lcom/cookies/tool/fb/MainActivity;->extractValue(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$1000082(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;Ljava/lang/String;)V
    .registers 3

    invoke-direct {p0, p1, p2}, Lcom/cookies/tool/fb/MainActivity;->copyToClipboard(Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method static synthetic access$L1000000(Lcom/cookies/tool/fb/MainActivity;)Landroid/webkit/WebView;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    return-object p0
.end method

.method static synthetic access$L1000001(Lcom/cookies/tool/fb/MainActivity;)Landroid/webkit/CookieManager;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->cookieManager:Landroid/webkit/CookieManager;

    return-object p0
.end method

.method static synthetic access$L1000002(Lcom/cookies/tool/fb/MainActivity;)Landroid/widget/Button;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->btnDesktop:Landroid/widget/Button;

    return-object p0
.end method

.method static synthetic access$L1000003(Lcom/cookies/tool/fb/MainActivity;)Z
    .registers 1

    iget-boolean p0, p0, Lcom/cookies/tool/fb/MainActivity;->isDesktopMode:Z

    return p0
.end method

.method static synthetic access$L1000004(Lcom/cookies/tool/fb/MainActivity;)Ljava/lang/String;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgent:Ljava/lang/String;

    return-object p0
.end method

.method static synthetic access$L1000005(Lcom/cookies/tool/fb/MainActivity;)I
    .registers 1

    iget p0, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    return p0
.end method

.method static synthetic access$L1000006(Lcom/cookies/tool/fb/MainActivity;)Landroid/content/SharedPreferences;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    return-object p0
.end method

.method static synthetic access$L1000007(Lcom/cookies/tool/fb/MainActivity;)Ljava/util/List;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    return-object p0
.end method

.method static synthetic access$L1000008(Lcom/cookies/tool/fb/MainActivity;)Ljava/util/List;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    return-object p0
.end method

.method static synthetic access$L1000009(Lcom/cookies/tool/fb/MainActivity;)Ljava/lang/String;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    return-object p0
.end method

.method static synthetic access$L1000010(Lcom/cookies/tool/fb/MainActivity;)Ljava/lang/String;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    return-object p0
.end method

.method static synthetic access$L1000011(Lcom/cookies/tool/fb/MainActivity;)Z
    .registers 1

    iget-boolean p0, p0, Lcom/cookies/tool/fb/MainActivity;->isAutoCretActive:Z

    return p0
.end method

.method static synthetic access$L1000012(Lcom/cookies/tool/fb/MainActivity;)Landroid/os/Handler;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->autoHandler:Landroid/os/Handler;

    return-object p0
.end method

.method static synthetic access$L1000014(Lcom/cookies/tool/fb/MainActivity;)I
    .registers 1

    iget p0, p0, Lcom/cookies/tool/fb/MainActivity;->autoCretStep:I

    return p0
.end method

.method static synthetic access$L1000015(Lcom/cookies/tool/fb/MainActivity;)Landroidx/appcompat/app/AlertDialog;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->numberDialog:Landroidx/appcompat/app/AlertDialog;

    return-object p0
.end method

.method static synthetic access$L1000016(Lcom/cookies/tool/fb/MainActivity;)Landroidx/appcompat/app/AlertDialog;
    .registers 1

    iget-object p0, p0, Lcom/cookies/tool/fb/MainActivity;->pwDialog:Landroidx/appcompat/app/AlertDialog;

    return-object p0
.end method

.method static synthetic access$S1000000(Lcom/cookies/tool/fb/MainActivity;Landroid/webkit/WebView;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    return-void
.end method

.method static synthetic access$S1000001(Lcom/cookies/tool/fb/MainActivity;Landroid/webkit/CookieManager;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->cookieManager:Landroid/webkit/CookieManager;

    return-void
.end method

.method static synthetic access$S1000002(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/Button;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->btnDesktop:Landroid/widget/Button;

    return-void
.end method

.method static synthetic access$S1000003(Lcom/cookies/tool/fb/MainActivity;Z)V
    .registers 2

    iput-boolean p1, p0, Lcom/cookies/tool/fb/MainActivity;->isDesktopMode:Z

    return-void
.end method

.method static synthetic access$S1000004(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgent:Ljava/lang/String;

    return-void
.end method

.method static synthetic access$S1000005(Lcom/cookies/tool/fb/MainActivity;I)V
    .registers 2

    iput p1, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    return-void
.end method

.method static synthetic access$S1000006(Lcom/cookies/tool/fb/MainActivity;Landroid/content/SharedPreferences;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    return-void
.end method

.method static synthetic access$S1000007(Lcom/cookies/tool/fb/MainActivity;Ljava/util/List;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    return-void
.end method

.method static synthetic access$S1000008(Lcom/cookies/tool/fb/MainActivity;Ljava/util/List;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    return-void
.end method

.method static synthetic access$S1000009(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    return-void
.end method

.method static synthetic access$S1000010(Lcom/cookies/tool/fb/MainActivity;Ljava/lang/String;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    return-void
.end method

.method static synthetic access$S1000011(Lcom/cookies/tool/fb/MainActivity;Z)V
    .registers 2

    iput-boolean p1, p0, Lcom/cookies/tool/fb/MainActivity;->isAutoCretActive:Z

    return-void
.end method

.method static synthetic access$S1000012(Lcom/cookies/tool/fb/MainActivity;Landroid/os/Handler;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->autoHandler:Landroid/os/Handler;

    return-void
.end method

.method static synthetic access$S1000014(Lcom/cookies/tool/fb/MainActivity;I)V
    .registers 2

    iput p1, p0, Lcom/cookies/tool/fb/MainActivity;->autoCretStep:I

    return-void
.end method

.method static synthetic access$S1000015(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->numberDialog:Landroidx/appcompat/app/AlertDialog;

    return-void
.end method

.method static synthetic access$S1000016(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V
    .registers 2

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->pwDialog:Landroidx/appcompat/app/AlertDialog;

    return-void
.end method

.method private escapeJsString(Ljava/lang/String;)Ljava/lang/String;
    .registers 4

    if-nez p1, :cond_nonnull

    const-string v0, ""

    return-object v0

    :cond_nonnull
    const-string v0, "\\"

    const-string v1, "\\\\"

    invoke-virtual {p1, v0, v1}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object p1

    const-string v0, "\'"

    const-string v1, "\\\'"

    invoke-virtual {p1, v0, v1}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object p1

    const-string v0, "\r"

    const-string v1, "\\r"

    invoke-virtual {p1, v0, v1}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object p1

    const-string v0, "\n"

    const-string v1, "\\n"

    invoke-virtual {p1, v0, v1}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method private base32Decode(Ljava/lang/String;)[B
    .registers 10

    .line 783
    const/4 v0, 0x0

    :try_start_1
    if-nez p1, :cond_b32_ok

    return-object v0

    :cond_b32_ok
    const-string v1, "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

    .line 784
    const-string v2, "[=\\s-]"

    const-string v3, ""

    invoke-virtual {p1, v2, v3}, Ljava/lang/String;->replaceAll(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    .line 785
    sget-object v2, Ljava/util/Locale;->US:Ljava/util/Locale;

    invoke-virtual {p1, v2}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object p1

    .line 786
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 787
    invoke-virtual {p1}, Ljava/lang/String;->toCharArray()[C

    move-result-object p1

    const/4 v3, 0x0

    const/4 v4, 0x0

    .line 792
    :goto_1a
    array-length v5, p1

    if-lt v4, v5, :cond_5f

    .line 794
    new-instance p1, Ljava/util/ArrayList;

    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 795
    const/4 v1, 0x0

    :goto_23
    add-int/lit8 v4, v1, 0x8

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    move-result v5

    if-le v4, v5, :cond_4b

    .line 799
    invoke-interface {p1}, Ljava/util/List;->size()I

    move-result v1

    new-array v1, v1, [B

    .line 800
    nop

    :goto_32
    invoke-interface {p1}, Ljava/util/List;->size()I

    move-result v2

    if-lt v3, v2, :cond_39

    .line 803
    return-object v1

    .line 801
    :cond_39
    invoke-interface {p1, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/Byte;

    move-object v4, v2

    check-cast v4, Ljava/lang/Byte;

    invoke-virtual {v2}, Ljava/lang/Byte;->byteValue()B

    move-result v2

    aput-byte v2, v1, v3

    .line 800
    add-int/lit8 v3, v3, 0x1

    goto :goto_32

    .line 796
    :cond_4b
    invoke-virtual {v2, v1, v4}, Ljava/lang/StringBuilder;->substring(II)Ljava/lang/String;

    move-result-object v1

    .line 797
    const/4 v5, 0x2

    invoke-static {v1, v5}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;I)I

    move-result v1

    int-to-byte v1, v1

    new-instance v5, Ljava/lang/Byte;

    invoke-direct {v5, v1}, Ljava/lang/Byte;-><init>(B)V

    invoke-interface {p1, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 795
    move v1, v4

    goto :goto_23

    .line 787
    :cond_5f
    aget-char v5, p1, v4

    .line 788
    invoke-virtual {v1, v5}, Ljava/lang/String;->indexOf(I)I

    move-result v5

    .line 789
    if-gez v5, :cond_6b

    move-object p1, v0

    check-cast p1, [B

    return-object v0

    .line 790
    :cond_6b
    invoke-static {v5}, Ljava/lang/Integer;->toBinaryString(I)Ljava/lang/String;

    move-result-object v5

    .line 791
    :goto_6f
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    move-result v6

    const/4 v7, 0x5

    if-lt v6, v7, :cond_7c

    .line 792
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    add-int/lit8 v4, v4, 0x1

    goto :goto_1a

    .line 791
    :cond_7c
    new-instance v6, Ljava/lang/StringBuffer;

    invoke-direct {v6}, Ljava/lang/StringBuffer;-><init>()V

    const-string v7, "0"

    invoke-virtual {v6, v7}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v6

    invoke-virtual {v6, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v5

    invoke-virtual {v5}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v5
    :try_end_8f
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_8f} :catch_90

    goto :goto_6f

    .line 803
    :catch_90
    move-exception p1

    .line 805
    move-object p1, v0

    check-cast p1, [B

    return-object v0
.end method

.method private copyToClipboard(Ljava/lang/String;Ljava/lang/String;)V
    .registers 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1565
    const-string v0, "clipboard"

    invoke-virtual {p0, v0}, Lcom/cookies/tool/fb/MainActivity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/content/ClipboardManager;

    if-eqz v0, :cond_clip_ret

    .line 1566
    invoke-static {p1, p2}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    move-result-object p1

    .line 1567
    invoke-virtual {v0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    :cond_clip_ret
    return-void
.end method

.method private extractValue(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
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
    .line 1554
    const-string v0, ";"

    invoke-virtual {p1, v0}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    move-result-object p1

    .line 1555
    const/4 v0, 0x0

    .line 1558
    :goto_7
    array-length v1, p1

    if-lt v0, v1, :cond_d

    .line 1561
    const-string p1, "Not Found"

    return-object p1

    .line 1555
    :cond_d
    aget-object v1, p1, v0

    .line 1556
    invoke-virtual {v1}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v1

    .line 1557
    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    invoke-virtual {v2, p2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    const-string v3, "="

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v1, v2}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_37

    .line 1558
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    move-result p1

    add-int/lit8 p1, p1, 0x1

    invoke-virtual {v1, p1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p1

    return-object p1

    :cond_37
    add-int/lit8 v0, v0, 0x1

    goto :goto_7
.end method

.method private findCurrentAgentIndex()V
    .registers 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 877
    const/4 v0, -0x1

    iput v0, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    .line 878
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgent:Ljava/lang/String;

    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_2b

    .line 879
    const/4 v0, 0x0

    :goto_c
    iget-object v1, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    invoke-interface {v1}, Ljava/util/List;->size()I

    move-result v1

    if-lt v0, v1, :cond_15

    goto :goto_2b

    .line 880
    :cond_15
    iget-object v1, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    invoke-interface {v1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Ljava/lang/String;

    iget-object v2, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgent:Ljava/lang/String;

    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_28

    .line 881
    iput v0, p0, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    .line 882
    goto :goto_2b

    .line 879
    :cond_28
    add-int/lit8 v0, v0, 0x1

    goto :goto_c

    :cond_2b
    :goto_2b
    return-void
.end method

.method private generateTOTP(Ljava/lang/String;)Ljava/lang/String;
    .registers 11

    .line 757
    const-string v0, "HmacSHA1"

    const/4 v1, 0x0

    :try_start_3
    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->base32Decode(Ljava/lang/String;)[B

    move-result-object p1

    .line 758
    if-nez p1, :cond_d

    move-object p1, v1

    check-cast p1, Ljava/lang/String;

    return-object v1

    .line 759
    :cond_d
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v2

    const/16 v4, 0x3e8

    int-to-long v4, v4

    div-long/2addr v2, v4

    .line 760
    const/16 v4, 0x1e

    int-to-long v4, v4

    div-long/2addr v2, v4

    .line 761
    const/16 v4, 0x8

    new-array v5, v4, [B

    .line 762
    const/4 v6, 0x7

    :goto_1e
    const/16 v7, 0xff

    if-gez v6, :cond_6a

    .line 766
    invoke-static {v0}, Ljavax/crypto/Mac;->getInstance(Ljava/lang/String;)Ljavax/crypto/Mac;

    move-result-object v2

    .line 767
    new-instance v3, Ljavax/crypto/spec/SecretKeySpec;

    invoke-direct {v3, p1, v0}, Ljavax/crypto/spec/SecretKeySpec;-><init>([BLjava/lang/String;)V

    invoke-virtual {v2, v3}, Ljavax/crypto/Mac;->init(Ljava/security/Key;)V

    .line 768
    invoke-virtual {v2, v5}, Ljavax/crypto/Mac;->doFinal([B)[B

    move-result-object p1

    .line 769
    array-length v0, p1

    const/4 v2, 0x1

    sub-int/2addr v0, v2

    aget-byte v0, p1, v0

    and-int/lit8 v0, v0, 0xf

    .line 770
    aget-byte v3, p1, v0

    and-int/lit8 v3, v3, 0x7f

    shl-int/lit8 v3, v3, 0x18

    add-int/lit8 v5, v0, 0x1

    aget-byte v5, p1, v5

    and-int/2addr v5, v7

    shl-int/lit8 v5, v5, 0x10

    or-int/2addr v3, v5

    add-int/lit8 v5, v0, 0x2

    aget-byte v5, p1, v5

    and-int/2addr v5, v7

    shl-int/lit8 v4, v5, 0x8

    or-int/2addr v3, v4

    add-int/lit8 v0, v0, 0x3

    aget-byte p1, p1, v0

    and-int/2addr p1, v7

    or-int/2addr p1, v3

    .line 774
    const v0, 0xf4240

    rem-int/2addr p1, v0

    .line 775
    const-string v0, "%06d"

    new-array v2, v2, [Ljava/lang/Object;

    new-instance v3, Ljava/lang/Integer;

    invoke-direct {v3, p1}, Ljava/lang/Integer;-><init>(I)V

    const/4 p1, 0x0

    aput-object v3, v2, p1

    sget-object p1, Ljava/util/Locale;->US:Ljava/util/Locale;

    invoke-static {p1, v0, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object p1

    return-object p1

    .line 763
    :cond_6a
    int-to-long v7, v7

    and-long/2addr v7, v2

    long-to-int v8, v7

    int-to-byte v7, v8

    aput-byte v7, v5, v6
    :try_end_70
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_70} :catch_74

    .line 764
    shr-long/2addr v2, v4

    .line 762
    add-int/lit8 v6, v6, -0x1

    goto :goto_1e

    .line 775
    :catch_74
    move-exception p1

    .line 777
    move-object p1, v1

    check-cast p1, Ljava/lang/String;

    return-object v1
.end method

.method private getNormalBackground()Landroid/graphics/drawable/GradientDrawable;
    .registers 4

    .line 932
    new-instance v0, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v0}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 933
    const-string v1, "#2C2C2E"

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    invoke-virtual {v0, v1}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 934
    const/16 v1, 0xc

    int-to-float v1, v1

    invoke-virtual {v0, v1}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 935
    const-string v1, "#444444"

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    const/4 v2, 0x1

    invoke-virtual {v0, v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 936
    return-object v0
.end method

.method private getSelectedBackground()Landroid/graphics/drawable/GradientDrawable;
    .registers 4

    .line 924
    new-instance v0, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v0}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 925
    const-string v1, "#1E3A5F"

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    invoke-virtual {v0, v1}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 926
    const/16 v1, 0xc

    int-to-float v1, v1

    invoke-virtual {v0, v1}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 927
    const-string v1, "#00BCD4"

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    const/4 v2, 0x3

    invoke-virtual {v0, v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 928
    return-object v0
.end method

.method private getUserAgentError(Ljava/lang/String;)Ljava/lang/String;
    .registers 6

    .line 906
    if-eqz p1, :cond_9b

    invoke-virtual {p1}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    move-result v0

    if-eqz v0, :cond_e

    goto/16 :goto_9b

    .line 907
    :cond_e
    invoke-virtual {p1}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p1

    .line 908
    const-string v0, "Mozilla/5.0"

    invoke-virtual {p1, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_1d

    const-string p1, "ভুল! \'Mozilla/5.0\' দিয়ে শুরু হতে হবে"

    return-object p1

    .line 909
    :cond_1d
    const-string v0, "AppleWebKit"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_28

    const-string p1, "ভুল! \'AppleWebKit\' থাকতে হবে"

    return-object p1

    .line 910
    :cond_28
    const-string v0, "Safari"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_33

    const-string p1, "ভুল! \'Safari\' থাকতে হবে"

    return-object p1

    .line 911
    :cond_33
    const-string v0, "Android"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    const/4 v1, 0x0

    if-nez v0, :cond_6e

    const-string v0, "iPhone"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const-string v0, "iPad"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const-string v0, "Windows"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const-string v0, "Macintosh"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const-string v0, "Linux"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const-string v0, "CPU OS"

    invoke-virtual {p1, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_6e

    const/4 v0, 0x0

    goto :goto_6f

    :cond_6e
    const/4 v0, 0x1

    .line 912
    :goto_6f
    if-nez v0, :cond_74

    const-string p1, "ভুল! বৈধ প্ল্যাটফর্ম থাকতে হবে"

    return-object p1

    .line 913
    :cond_74
    nop

    .line 914
    invoke-virtual {p1}, Ljava/lang/String;->toCharArray()[C

    move-result-object p1

    const/4 v0, 0x0

    .line 917
    :goto_7a
    array-length v2, p1

    if-lt v1, v2, :cond_85

    .line 919
    if-eqz v0, :cond_82

    const-string p1, "ভুল! বন্ধনী অসম্পূর্ণ"

    return-object p1

    .line 920
    :cond_82
    const-string p1, ""

    return-object p1

    .line 914
    :cond_85
    aget-char v2, p1, v1

    .line 915
    const/16 v3, 0x28

    if-ne v2, v3, :cond_8d

    add-int/lit8 v0, v0, 0x1

    .line 916
    :cond_8d
    const/16 v3, 0x29

    if-ne v2, v3, :cond_93

    add-int/lit8 v0, v0, -0x1

    .line 917
    :cond_93
    if-gez v0, :cond_98

    const-string p1, "ভুল! বন্ধনী mismatch"

    return-object p1

    :cond_98
    add-int/lit8 v1, v1, 0x1

    goto :goto_7a

    .line 906
    :cond_9b
    :goto_9b
    const-string p1, "User-Agent খালি!"

    return-object p1
.end method

.method private isValidUserAgent(Ljava/lang/String;)Z
    .registers 8

    .line 889
    const/4 v0, 0x0

    if-eqz p1, :cond_90

    invoke-virtual {p1}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    move-result v1

    if-eqz v1, :cond_f

    goto/16 :goto_90

    .line 890
    :cond_f
    invoke-virtual {p1}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p1

    .line 891
    const-string v1, "Mozilla/5.0"

    invoke-virtual {p1, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v1

    if-nez v1, :cond_1c

    return v0

    .line 892
    :cond_1c
    const-string v1, "AppleWebKit"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_25

    return v0

    .line 893
    :cond_25
    const-string v1, "Safari"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_2e

    return v0

    .line 894
    :cond_2e
    const-string v1, "Android"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    const/4 v2, 0x1

    if-nez v1, :cond_69

    const-string v1, "iPhone"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const-string v1, "iPad"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const-string v1, "Windows"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const-string v1, "Macintosh"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const-string v1, "Linux"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const-string v1, "CPU OS"

    invoke-virtual {p1, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v1

    if-nez v1, :cond_69

    const/4 v1, 0x0

    goto :goto_6a

    :cond_69
    const/4 v1, 0x1

    .line 895
    :goto_6a
    if-nez v1, :cond_6d

    return v0

    .line 896
    :cond_6d
    nop

    .line 897
    invoke-virtual {p1}, Ljava/lang/String;->toCharArray()[C

    move-result-object p1

    const/4 v1, 0x0

    const/4 v3, 0x0

    .line 900
    :goto_74
    array-length v4, p1

    if-lt v1, v4, :cond_7c

    .line 902
    if-eqz v3, :cond_7a

    goto :goto_7b

    :cond_7a
    const/4 v0, 0x1

    :goto_7b
    return v0

    .line 897
    :cond_7c
    aget-char v4, p1, v1

    .line 898
    const/16 v5, 0x28

    if-ne v4, v5, :cond_84

    add-int/lit8 v3, v3, 0x1

    .line 899
    :cond_84
    const/16 v5, 0x29

    if-ne v4, v5, :cond_8a

    add-int/lit8 v3, v3, -0x1

    .line 900
    :cond_8a
    if-gez v3, :cond_8d

    return v0

    :cond_8d
    add-int/lit8 v1, v1, 0x1

    goto :goto_74

    .line 889
    :cond_90
    :goto_90
    return v0
.end method

.method private loadCustomAgents()V
    .registers 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 841
    const-string v0, "\\|\\|"

    const-string v1, ""

    :try_start_4
    iget-object v2, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    const-string v3, "custom_device_names"

    invoke-interface {v2, v3, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 842
    iget-object v3, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    const-string v4, "custom_user_agents"

    invoke-interface {v3, v4, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    .line 843
    invoke-virtual {v2}, Ljava/lang/String;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_52

    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_52

    .line 844
    invoke-virtual {v2, v0}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    move-result-object v2

    .line 845
    invoke-virtual {v1, v0}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;

    move-result-object v0

    .line 846
    const/4 v1, 0x0

    :goto_29
    array-length v3, v2

    if-ge v1, v3, :cond_52

    array-length v3, v0

    if-lt v1, v3, :cond_30

    goto :goto_52

    .line 847
    :cond_30
    aget-object v3, v2, v1

    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_4e

    aget-object v3, v0, v1

    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_4e

    .line 848
    iget-object v3, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    aget-object v4, v2, v1

    invoke-interface {v3, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 849
    iget-object v3, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    aget-object v4, v0, v1

    invoke-interface {v3, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z
    :try_end_4e
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4e} :catch_51

    .line 846
    :cond_4e
    add-int/lit8 v1, v1, 0x1

    goto :goto_29

    :catch_51
    move-exception v0

    :cond_52
    :goto_52
    return-void
.end method

.method private loadDefaultAgents()V
    .registers 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 811
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Update Msgnr-580"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 812
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.49.91]"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 813
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Update FB-580"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 814
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Linux; Android 13; Pixel 7 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36 [FBAN/FB4A;FBAV/580.0.0.51.74]"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 815
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Update Lite-532"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 816
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Linux; Android 12; SM-A525F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Mobile Safari/537.36 [FBAN/FBLite;FBAV/532.0.0.0.62]"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 817
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "SM J3 Msgnr-138"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 818
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Linux; Android 7.0; SM-J320FN) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Mobile Safari/537.36"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 819
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "iP 5S Msngr-138"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 820
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (iPhone; CPU iPhone OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 821
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "iP_messenger_209"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 822
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (iPhone; CPU iPhone OS 15_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6.6 Mobile/15E148 Safari/604.1"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 823
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "iphon_lite-488"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 824
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (iPhone; CPU iPhone OS 14_8_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 825
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "iP_official_566"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 826
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 827
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Samsung official"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 828
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 829
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Windows-7 fb"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 830
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Windows NT 6.1; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 831
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v1, "Windows-10 fb"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 832
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v1, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 833
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v2, "Default Android"

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 834
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    const-string v2, "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36"

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 835
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    const-string v2, "Default Desktop"

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 836
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    invoke-interface {v0}, Ljava/util/List;->size()I

    move-result v0

    iput v0, p0, Lcom/cookies/tool/fb/MainActivity;->defaultAgentCount:I

    return-void
.end method

.method private performAutoCretAutomation()V
    .registers 166
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 353
    move-object/from16 v1, p0

    iget-object v2, v1, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    if-nez v2, :cond_ac_wv_ok

    const-string v2, "WebView not ready"

    invoke-direct {v1, v2}, Lcom/cookies/tool/fb/MainActivity;->showToastSafe(Ljava/lang/String;)V

    invoke-direct {v1}, Lcom/cookies/tool/fb/MainActivity;->resetAutoCretButton()V

    const/4 v2, 0x0

    iput-boolean v2, v1, Lcom/cookies/tool/fb/MainActivity;->isAutoCretActive:Z

    return-void

    :cond_ac_wv_ok
    const-string v2, "      all[i].click();"

    const-string v3, "    var text = (all[i].textContent || all[i].value || \'\').toLowerCase().trim();"

    const-string v4, "  var all = document.querySelectorAll(\'button, [role=\"button\"], input[type=\"submit\"]\');"

    const-string v5, "    return true;"

    const-string v6, "    el.dispatchEvent(new Event(\'change\', {bubbles: true}));"

    const-string v7, "  if(el) {"

    const-string v8, "    }"

    const-string v9, "      return true;"

    const-string v10, "  for(var i=0; i<all.length; i++) {"

    const-string v11, "setTimeout(function() {"

    const-string v12, "}"

    const-string v13, "  return false;"

    const-string v14, "  }"

    const-string v15, "\');"

    move-object/from16 v16, v15

    :try_start_20
    iget-object v15, v1, Lcom/cookies/tool/fb/MainActivity;->bdFirstNames:[Ljava/lang/String;

    move-object/from16 v17, v11

    iget-object v11, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    move-object/from16 v18, v8

    array-length v8, v15

    invoke-virtual {v11, v8}, Ljava/util/Random;->nextInt(I)I

    move-result v8

    aget-object v8, v15, v8

    .line 354
    iget-object v11, v1, Lcom/cookies/tool/fb/MainActivity;->bdLastNames:[Ljava/lang/String;

    iget-object v15, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    move-object/from16 v19, v9

    array-length v9, v11

    invoke-virtual {v15, v9}, Ljava/util/Random;->nextInt(I)I

    move-result v9

    aget-object v9, v11, v9

    .line 355
    iget-object v11, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    const/16 v15, 0x1f

    invoke-virtual {v11, v15}, Ljava/util/Random;->nextInt(I)I

    move-result v11

    add-int/lit16 v11, v11, 0x7b2

    .line 356
    iget-object v15, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    move/from16 v20, v11

    const/16 v11, 0xc

    invoke-virtual {v15, v11}, Ljava/util/Random;->nextInt(I)I

    move-result v11

    add-int/lit8 v11, v11, 0x1

    .line 357
    iget-object v15, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    move/from16 v21, v11

    const/16 v11, 0x1c

    invoke-virtual {v15, v11}, Ljava/util/Random;->nextInt(I)I

    move-result v11

    add-int/lit8 v11, v11, 0x1

    .line 358
    iget-object v15, v1, Lcom/cookies/tool/fb/MainActivity;->random:Ljava/util/Random;

    invoke-virtual {v15}, Ljava/util/Random;->nextBoolean()Z

    move-result v15

    if-eqz v15, :cond_69

    const-string v15, "2"

    goto :goto_6b

    :cond_69
    const-string v15, "1"

    .line 360
    :goto_6b
    move-object/from16 v22, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move/from16 v23, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v24, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v25, v3

    const-string v3, "✅ Name: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v11, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    const-string v3, " "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v15, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v2

    const v3, 0x7f02006f

    invoke-direct {v1, v2, v3}, Lcom/cookies/tool/fb/MainActivity;->showPremiumToast(Ljava/lang/String;I)V

    .line 362
    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v26, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v27, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v28, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v29, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v30, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v31, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v32, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v33, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v34, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v35, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v36, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v37, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v38, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v39, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v40, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v41, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v42, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v43, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v44, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v45, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v46, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v47, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v48, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v49, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v50, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v51, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v52, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v53, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v54, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v55, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v56, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v57, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v58, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v59, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v60, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v61, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v62, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v63, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v64, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v65, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v66, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v67, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v68, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v69, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v70, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v71, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v72, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v73, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v74, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V
    :try_end_21b
    .catch Ljava/lang/Exception; {:try_start_20 .. :try_end_21b} :catch_d25

    :try_start_21b
    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v75, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v76, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v77, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v78, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v79, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v80, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v81, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v82, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v83, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v84, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v85, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v86, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v87, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v88, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v89, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v90, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v91, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v92, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v93, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v94, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v95, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v96, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v97, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v98, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v99, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v100, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v101, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v102, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v103, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v104, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v105, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v106, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v107, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v108, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v109, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v110, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v111, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v112, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v113, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v114, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v115, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v116, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v117, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v118, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v119, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v120, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v121, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v122, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v123, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v124, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v125, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v126, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v127, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v128, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v129, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v130, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v131, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v132, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v133, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v134, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v135, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v136, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v137, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v138, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v139, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v140, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v141, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v142, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v143, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v144, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v145, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v146, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v147, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v148, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v149, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v150, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v151, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v152, v9

    new-instance v9, Ljava/lang/StringBuffer;

    invoke-direct {v9}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v153, v2

    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v154, v10

    new-instance v10, Ljava/lang/StringBuffer;

    invoke-direct {v10}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v155, v1

    new-instance v1, Ljava/lang/StringBuffer;

    invoke-direct {v1}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v156, v4

    new-instance v4, Ljava/lang/StringBuffer;

    invoke-direct {v4}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v157, v3

    new-instance v3, Ljava/lang/StringBuffer;

    invoke-direct {v3}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v158, v8

    new-instance v8, Ljava/lang/StringBuffer;

    invoke-direct {v8}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v159, v12

    new-instance v12, Ljava/lang/StringBuffer;

    invoke-direct {v12}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v160, v11

    new-instance v11, Ljava/lang/StringBuffer;

    invoke-direct {v11}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v161, v13

    new-instance v13, Ljava/lang/StringBuffer;

    invoke-direct {v13}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v162, v15

    new-instance v15, Ljava/lang/StringBuffer;

    invoke-direct {v15}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v163, v14

    new-instance v14, Ljava/lang/StringBuffer;

    invoke-direct {v14}, Ljava/lang/StringBuffer;-><init>()V

    move-object/from16 v164, v9

    const-string v9, "(function() {"

    invoke-virtual {v14, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    const-string v14, "console.log(\'=== AUTO CRET 30ms START ===\');"

    invoke-virtual {v9, v14}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v15, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    const-string v14, "function fillInput(selector, value) {"

    invoke-virtual {v9, v14}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v13, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    const-string v13, "  var el = document.querySelector(selector);"

    invoke-virtual {v9, v13}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v11, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9, v7}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v12, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    const-string v11, "    var desc = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, \'value\'); if(!desc || !desc.set) return false;"

    invoke-virtual {v9, v11}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v9

    invoke-virtual {v9}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v8

    const-string v9, "    desc.set.call(el, value);"

    invoke-virtual {v8, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v8

    invoke-virtual {v8}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v8

    invoke-virtual {v3, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v3

    const-string v8, "    el.dispatchEvent(new Event(\'input\', {bubbles: true}));"

    invoke-virtual {v3, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v4, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v3

    invoke-virtual {v3, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v3

    invoke-virtual {v3}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "    el.dispatchEvent(new Event(\'blur\', {bubbles: true}));"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v10, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "    console.log(\'✓ Filled: \' + selector);"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v2, v164

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v2, v163

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v162

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v3, v161

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v160

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v4, v159

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v158

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "function clickNext() {"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v157

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v8, v156

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v9, v155

    invoke-virtual {v9, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v9, v154

    invoke-virtual {v1, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v10, v153

    invoke-virtual {v10, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v10, v25

    invoke-virtual {v1, v10}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v11, v152

    invoke-virtual {v11, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v11, "    if(text.includes(\'next\') || text.includes(\'পরবর্তী\')) {"

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v11, v151

    invoke-virtual {v11, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v11, v24

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v12, v150

    invoke-virtual {v12, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v12, "      console.log(\'✓ Next clicked\');"

    invoke-virtual {v1, v12}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v12, v149

    invoke-virtual {v12, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v12, v19

    invoke-virtual {v1, v12}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v13, v148

    invoke-virtual {v13, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v13, v18

    invoke-virtual {v1, v13}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v14, v147

    invoke-virtual {v14, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v14, v146

    invoke-virtual {v14, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v14, v145

    invoke-virtual {v14, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v14, v144

    invoke-virtual {v14, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v14, "function clickSignUp() {"

    invoke-virtual {v1, v14}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v14, v143

    invoke-virtual {v14, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v142

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v141

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v10}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v140

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "    if(text.includes(\'sign up\') || text.includes(\'নিবন্ধন\')) {"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v139

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v138

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "      console.log(\'✓ Sign Up clicked\');"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v137

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v12}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v136

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v13}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v135

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v134

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "  var forms = document.querySelectorAll(\'form\');"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v133

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "  if(forms.length > 0) { var btn = forms[0].querySelector(\'button[type=\\"submit\\"], input[type=\\"submit\\"]\'); if(btn) { btn.click(); console.log(\'✓ Form submit clicked\'); return true; } }"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v132

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v131

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v130

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "function setSelect(name, value) {"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v129

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v8, "  var el = document.querySelector(\'select[name=\"\' + name + \'\"]\');"

    invoke-virtual {v1, v8}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v8, v128

    invoke-virtual {v8, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v7}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v7, v127

    invoke-virtual {v7, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v7, "    el.value = value;"

    invoke-virtual {v1, v7}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v7, v126

    invoke-virtual {v7, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v125

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v124

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v123

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v122

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v121

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "function clickRadio(value) {"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v120

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "  var radios = document.querySelectorAll(\'input[type=\"radio\"]\');"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v119

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "  for(var i=0; i<radios.length; i++) {"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v118

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "    if(radios[i].value === value) {"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v117

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "      radios[i].click();"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v116

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "      radios[i].dispatchEvent(new Event(\'change\', {bubbles: true}));"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v115

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v12}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v114

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v13}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v113

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v112

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v111

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v110

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v3, v17

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v109

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  fillInput(\'input[name=\"firstname\"]\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v108

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v4, v107

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v106

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v5, v16

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v105

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"lastname\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v104

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v6, v103

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v7, v102

    invoke-virtual {v7, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v7, v101

    invoke-virtual {v7, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v7, "  fillInput(\'input[placeholder*=\"First\"]\', \'"

    invoke-virtual {v1, v7}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v7, v100

    invoke-virtual {v7, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v99

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v98

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  fillInput(\'input[placeholder*=\"Last\"]\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v97

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v96

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v95

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "}, 0);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v94

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "setTimeout(function() { clickNext(); }, 200);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v93

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v92

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  setSelect(\'birthday_day\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v91

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move/from16 v11, v23

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(I)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v90

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v89

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  setSelect(\'birthday_month\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v88

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move/from16 v11, v21

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(I)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v87

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v86

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  setSelect(\'birthday_year\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v85

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move/from16 v11, v20

    invoke-virtual {v1, v11}, Ljava/lang/StringBuffer;->append(I)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v84

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v83

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "}, 400);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v82

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "setTimeout(function() { clickNext(); }, 600);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v81

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "setTimeout(function() { clickRadio(\'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v80

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    move-object/from16 v15, v22

    invoke-virtual {v1, v15}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v79

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "\'); }, 800);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v78

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "setTimeout(function() { clickNext(); }, 1000);"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v77

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v76

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v4, "  fillInput(\'input[name=\"reg_email__\"]\', \'"

    invoke-virtual {v1, v4}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v4, v75

    invoke-virtual {v4, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1
    :try_end_a0b
    .catch Ljava/lang/Exception; {:try_start_21b .. :try_end_a0b} :catch_d21

    move-object/from16 v4, p0

    :try_start_a0d
    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v74

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v73

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[type=\"tel\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v72

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v71

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v70

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"reg_email\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v69

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v68

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v67

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"reg_email_phone__\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v66

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v65

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v64

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[placeholder*=\"Mobile\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v63

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v62

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v61

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[placeholder*=\"Phone\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v60

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v59

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v58

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "}, 1200);"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v57

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "setTimeout(function() { clickNext(); }, 1400);"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v56

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v55

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"reg_passwd__\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v54

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v53

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v52

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"reg_passwd\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v51

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v50

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v49

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[name=\"password\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v48

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v47

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v46

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[type=\"password\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v45

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v44

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v43

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[placeholder*=\"Password\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v42

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v41

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v40

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v6, "  fillInput(\'input[placeholder*=\"New password\"]\', \'"

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v39

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    iget-object v6, v4, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-direct {v4, v6}, Lcom/cookies/tool/fb/MainActivity;->escapeJsString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v6}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v6, v38

    invoke-virtual {v6, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v37

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "}, 1600);"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v36

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v5, "setTimeout(function() { clickSignUp(); }, 1800);"

    invoke-virtual {v1, v5}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v5, v35

    invoke-virtual {v5, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v34

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "  clickSignUp();"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v33

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "  var all = document.querySelectorAll(\'*\');"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v32

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v9}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v31

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "    var text = (all[i].textContent || \'\').trim().toLowerCase();"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v30

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v3, "    if(text === \'sign up\') { all[i].click(); break; }"

    invoke-virtual {v1, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v3, v29

    invoke-virtual {v3, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v2, v28

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v2, "}, 2000);"

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v2, v27

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v2, "console.log(\'=== AUTO CRET 30ms COMPLETE ===\');"

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    move-object/from16 v2, v26

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    const-string v2, "})();"

    invoke-virtual {v1, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    .line 485
    iget-object v2, v4, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v3, Lcom/cookies/tool/fb/MainActivity$100000014;

    invoke-direct {v3, v4}, Lcom/cookies/tool/fb/MainActivity$100000014;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v2, v1, v3}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V

    .line 492
    iget-object v1, v4, Lcom/cookies/tool/fb/MainActivity;->autoHandler:Landroid/os/Handler;

    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000015;

    invoke-direct {v2, v4}, Lcom/cookies/tool/fb/MainActivity$100000015;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    const/16 v3, 0xbb8

    int-to-long v5, v3

    invoke-virtual {v1, v2, v5, v6}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z
    :try_end_d1e
    .catch Ljava/lang/Exception; {:try_start_a0d .. :try_end_d1e} :catch_d1f

    goto :goto_d48

    :catch_d1f
    move-exception v0

    goto :goto_d27

    :catch_d21
    move-exception v0

    move-object/from16 v4, p0

    goto :goto_d27

    :catch_d25
    move-exception v0

    move-object v4, v1

    :goto_d27
    move-object v1, v0

    .line 503
    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    const-string v3, "AutoCret Error: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v1}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v2, v1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-direct {v4, v1}, Lcom/cookies/tool/fb/MainActivity;->showToastSafe(Ljava/lang/String;)V

    .line 504
    invoke-direct/range {p0 .. p0}, Lcom/cookies/tool/fb/MainActivity;->resetAutoCretButton()V

    .line 505
    const/4 v1, 0x0

    iput-boolean v1, v4, Lcom/cookies/tool/fb/MainActivity;->isAutoCretActive:Z

    :goto_d48
    return-void
.end method

.method private resetAutoCretButton()V
    .registers 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 511
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000016;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000016;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {p0, v0}, Lcom/cookies/tool/fb/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method private saveCustomAgents()V
    .registers 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 858
    const-string v0, "||"

    :try_start_2
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 859
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 860
    nop

    .line 861
    iget v3, p0, Lcom/cookies/tool/fb/MainActivity;->defaultAgentCount:I

    move v4, v3

    :goto_11
    iget-object v5, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    invoke-interface {v5}, Ljava/util/List;->size()I

    move-result v5

    if-lt v4, v5, :cond_37

    .line 869
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v3, "custom_device_names"

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-interface {v0, v3, v1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "custom_user_agents"

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-interface {v0, v1, v2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    goto :goto_59

    .line 862
    :cond_37
    if-le v4, v3, :cond_3f

    .line 863
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 864
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 866
    :cond_3f
    iget-object v5, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    invoke-interface {v5, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Ljava/lang/String;

    const-string v6, " "

    invoke-virtual {v5, v0, v6}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 867
    iget-object v5, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    invoke-interface {v5, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v5

    check-cast v5, Ljava/lang/String;

    invoke-virtual {v5, v0, v6}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    :try_end_55
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_55} :catch_58

    .line 861
    add-int/lit8 v4, v4, 0x1

    goto :goto_11

    .line 869
    :catch_58
    move-exception v0

    :goto_59
    return-void
.end method

.method private setButtonAnimation(Landroid/widget/Button;)V
    .registers 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/Button;",
            ")V"
        }
    .end annotation

    if-eqz p1, :cond_anim_ret

    .line 1530
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000037;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000037;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {p1, v0}, Landroid/widget/Button;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    :cond_anim_ret
    return-void
.end method

.method private showAddAgentDialog()V
    .registers 18
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_0
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showAddAgentDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_0
    .catch Ljava/lang/Throwable; {:try_start_ui_0 .. :try_end_ui_0} :catch_ui_0

    :catch_ui_0
    nop

    .line 1095
    move-object/from16 v6, p0

    new-instance v0, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v0, v6}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 1096
    new-instance v1, Landroid/widget/LinearLayout;

    invoke-direct {v1, v6}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1097
    const/4 v2, 0x1

    invoke-virtual {v1, v2}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1098
    const/16 v3, 0x14

    const/16 v4, 0xf

    invoke-virtual {v1, v3, v4, v3, v4}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1099
    const-string v3, "#1C1C1E"

    invoke-static {v3}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v3

    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 1100
    new-instance v3, Landroid/widget/TextView;

    invoke-direct {v3, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1101
    const-string v5, "Add New Agent"

    invoke-virtual {v3, v5}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1102
    const-string v5, "#25D366"

    invoke-static {v5}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v5

    invoke-virtual {v3, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1103
    const/16 v5, 0x10

    int-to-float v5, v5

    invoke-virtual {v3, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1104
    const/4 v5, 0x0

    move-object v7, v5

    check-cast v7, Landroid/graphics/Typeface;

    invoke-virtual {v3, v5, v2}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1105
    const/16 v7, 0x11

    invoke-virtual {v3, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 1106
    const/4 v7, 0x0

    const/16 v8, 0xc

    invoke-virtual {v3, v7, v7, v7, v8}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1107
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1108
    new-instance v3, Landroid/widget/TextView;

    invoke-direct {v3, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1109
    const-string v9, "Device Name:"

    invoke-virtual {v3, v9}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1110
    const-string v9, "#AAAAAA"

    invoke-static {v9}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v10

    invoke-virtual {v3, v10}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1111
    int-to-float v10, v8

    invoke-virtual {v3, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1112
    const/4 v11, 0x5

    invoke-virtual {v3, v7, v7, v7, v11}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1113
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1114
    new-instance v3, Landroid/widget/EditText;

    invoke-direct {v3, v6}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 1115
    const-string v12, "যেমন: My Custom Device"

    invoke-virtual {v3, v12}, Landroid/widget/EditText;->setHint(Ljava/lang/CharSequence;)V

    .line 1116
    const/4 v12, -0x1

    invoke-virtual {v3, v12}, Landroid/widget/EditText;->setTextColor(I)V

    .line 1117
    const-string v13, "#666666"

    invoke-static {v13}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v14

    invoke-virtual {v3, v14}, Landroid/widget/EditText;->setHintTextColor(I)V

    .line 1118
    invoke-virtual {v3, v10}, Landroid/widget/EditText;->setTextSize(F)V

    .line 1119
    new-instance v14, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v14}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 1120
    const-string v15, "#2C2C2E"

    invoke-static {v15}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v5

    invoke-virtual {v14, v5}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 1121
    const/16 v5, 0xa

    int-to-float v8, v5

    invoke-virtual {v14, v8}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1122
    const-string v16, "#444444"

    invoke-static/range {v16 .. v16}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v12

    invoke-virtual {v14, v2, v12}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 1123
    invoke-virtual {v3, v14}, Landroid/widget/EditText;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1124
    invoke-virtual {v3, v4, v5, v4, v5}, Landroid/widget/EditText;->setPadding(IIII)V

    .line 1125
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1126
    new-instance v12, Landroid/widget/TextView;

    invoke-direct {v12, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1127
    const-string v14, "User-Agent String:"

    invoke-virtual {v12, v14}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1128
    invoke-static {v9}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v9

    invoke-virtual {v12, v9}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1129
    invoke-virtual {v12, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1130
    invoke-virtual {v12, v7, v5, v7, v11}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1131
    invoke-virtual {v1, v12}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1132
    new-instance v9, Landroid/widget/EditText;

    invoke-direct {v9, v6}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 1133
    const-string v10, "User-Agent এখানে পেস্ট করুন..."

    invoke-virtual {v9, v10}, Landroid/widget/EditText;->setHint(Ljava/lang/CharSequence;)V

    .line 1134
    const/4 v10, -0x1

    invoke-virtual {v9, v10}, Landroid/widget/EditText;->setTextColor(I)V

    .line 1135
    invoke-static {v13}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v10

    invoke-virtual {v9, v10}, Landroid/widget/EditText;->setHintTextColor(I)V

    .line 1136
    const/16 v10, 0xb

    int-to-float v10, v10

    invoke-virtual {v9, v10}, Landroid/widget/EditText;->setTextSize(F)V

    .line 1137
    new-instance v12, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v12}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 1138
    invoke-static {v15}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v13

    invoke-virtual {v12, v13}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 1139
    invoke-virtual {v12, v8}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1140
    invoke-static/range {v16 .. v16}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v8

    invoke-virtual {v12, v2, v8}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 1141
    invoke-virtual {v9, v12}, Landroid/widget/EditText;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1142
    invoke-virtual {v9, v4, v5, v4, v5}, Landroid/widget/EditText;->setPadding(IIII)V

    .line 1143
    const/4 v4, 0x3

    invoke-virtual {v9, v4}, Landroid/widget/EditText;->setLines(I)V

    .line 1144
    const/16 v4, 0x30

    invoke-virtual {v9, v4}, Landroid/widget/EditText;->setGravity(I)V

    .line 1145
    invoke-virtual {v1, v9}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1146
    new-instance v4, Landroid/widget/LinearLayout;

    invoke-direct {v4, v6}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1147
    invoke-virtual {v4, v7}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1148
    const/16 v5, 0xc

    invoke-virtual {v4, v11, v5, v11, v11}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1149
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v8, 0x50

    int-to-float v11, v2

    invoke-direct {v5, v7, v8, v11}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 1150
    const/4 v8, 0x4

    invoke-virtual {v5, v8, v7, v8, v7}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 1151
    new-instance v8, Landroid/widget/Button;

    invoke-direct {v8, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1152
    const-string v11, "CLOSE"

    invoke-virtual {v8, v11}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1153
    const/4 v11, -0x1

    invoke-virtual {v8, v11}, Landroid/widget/Button;->setTextColor(I)V

    .line 1154
    invoke-virtual {v8, v10}, Landroid/widget/Button;->setTextSize(F)V

    .line 1155
    const/4 v11, 0x0

    invoke-virtual {v8, v11, v2}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1156
    invoke-virtual {v8, v7}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1157
    const v11, 0x7f020070

    invoke-virtual {v8, v11, v7, v7, v7}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1158
    const/4 v11, 0x6

    invoke-virtual {v8, v11}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1159
    new-instance v12, Landroid/graphics/drawable/GradientDrawable;

    sget-object v13, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v14, -0xc4d0

    const v15, -0x33d0da

    filled-new-array {v14, v15}, [I

    move-result-object v14

    invoke-direct {v12, v13, v14}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1160
    const/16 v13, 0xe

    int-to-float v13, v13

    invoke-virtual {v12, v13}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1161
    invoke-virtual {v8, v12}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1162
    invoke-virtual {v8, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1163
    new-instance v12, Landroid/widget/Button;

    invoke-direct {v12, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1164
    const-string v14, "CLEAR"

    invoke-virtual {v12, v14}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1165
    const/4 v14, -0x1

    invoke-virtual {v12, v14}, Landroid/widget/Button;->setTextColor(I)V

    .line 1166
    invoke-virtual {v12, v10}, Landroid/widget/Button;->setTextSize(F)V

    .line 1167
    const/4 v14, 0x0

    invoke-virtual {v12, v14, v2}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1168
    invoke-virtual {v12, v7}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1169
    const v14, 0x7f02007d

    invoke-virtual {v12, v14, v7, v7, v7}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1170
    invoke-virtual {v12, v11}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1171
    new-instance v14, Landroid/graphics/drawable/GradientDrawable;

    sget-object v15, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const/16 v11, -0x6b00

    const v7, -0x338900

    filled-new-array {v11, v7}, [I

    move-result-object v7

    invoke-direct {v14, v15, v7}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1172
    invoke-virtual {v14, v13}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1173
    invoke-virtual {v12, v14}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1174
    invoke-virtual {v12, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1175
    new-instance v7, Landroid/widget/Button;

    invoke-direct {v7, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1176
    const-string v11, "SAVE NOW"

    invoke-virtual {v7, v11}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1177
    const/4 v11, -0x1

    invoke-virtual {v7, v11}, Landroid/widget/Button;->setTextColor(I)V

    .line 1178
    invoke-virtual {v7, v10}, Landroid/widget/Button;->setTextSize(F)V

    .line 1179
    const/4 v10, 0x0

    invoke-virtual {v7, v10, v2}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1180
    const/4 v2, 0x0

    invoke-virtual {v7, v2}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1181
    const v10, 0x7f020074

    invoke-virtual {v7, v10, v2, v2, v2}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1182
    const/4 v2, 0x6

    invoke-virtual {v7, v2}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1183
    new-instance v2, Landroid/graphics/drawable/GradientDrawable;

    sget-object v10, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v11, -0xcb2c67

    const v14, -0xfa6997

    filled-new-array {v11, v14}, [I

    move-result-object v11

    invoke-direct {v2, v10, v11}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1184
    invoke-virtual {v2, v13}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1185
    invoke-virtual {v7, v2}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1186
    invoke-virtual {v7, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1187
    invoke-virtual {v4, v8}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1188
    invoke-virtual {v4, v12}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1189
    invoke-virtual {v4, v7}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1190
    invoke-virtual {v1, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1191
    invoke-virtual {v0, v1}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 1192
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v10

    .line 1193
    invoke-virtual {v10}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v0

    const v1, 0x106000d

    invoke-virtual {v0, v1}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 1194
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000024;

    invoke-direct {v0, v6, v10}, Lcom/cookies/tool/fb/MainActivity$100000024;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v8, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1198
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000025;

    invoke-direct {v0, v6, v3, v9}, Lcom/cookies/tool/fb/MainActivity$100000025;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;Landroid/widget/EditText;)V

    invoke-virtual {v12, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1206
    new-instance v8, Lcom/cookies/tool/fb/MainActivity$100000027;

    move-object v0, v8

    move-object/from16 v1, p0

    move-object v2, v3

    move-object v3, v9

    move-object v4, v7

    move-object v5, v10

    invoke-direct/range {v0 .. v5}, Lcom/cookies/tool/fb/MainActivity$100000027;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;Landroid/widget/EditText;Landroid/widget/Button;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v7, v8}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1230
    invoke-virtual {v10}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void
.end method

.method private showAgentDialog()V
    .registers 22
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_1
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showAgentDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_1
    .catch Ljava/lang/Throwable; {:try_start_ui_1 .. :try_end_ui_1} :catch_ui_1

    :catch_ui_1
    nop

    .line 940
    move-object/from16 v6, p0

    new-instance v7, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v7, v6}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 941
    new-instance v8, Landroid/widget/LinearLayout;

    invoke-direct {v8, v6}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 942
    const/4 v9, 0x1

    invoke-virtual {v8, v9}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 943
    const/16 v10, 0x10

    const/16 v11, 0xc

    const/16 v12, 0x8

    invoke-virtual {v8, v10, v11, v10, v12}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 944
    const-string v0, "#1C1C1E"

    invoke-static {v0}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {v8, v0}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 945
    new-instance v0, Landroid/widget/TextView;

    invoke-direct {v0, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 946
    const-string v1, "User Agent Manager"

    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 947
    const/4 v13, -0x1

    invoke-virtual {v0, v13}, Landroid/widget/TextView;->setTextColor(I)V

    .line 948
    const/16 v1, 0xf

    int-to-float v1, v1

    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 949
    const/4 v14, 0x0

    move-object v1, v14

    check-cast v1, Landroid/graphics/Typeface;

    invoke-virtual {v0, v14, v9}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 950
    const/16 v1, 0x11

    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setGravity(I)V

    .line 951
    const/4 v15, 0x0

    const/4 v5, 0x6

    invoke-virtual {v0, v15, v15, v15, v5}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 952
    invoke-virtual {v8, v0}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 953
    invoke-direct/range {p0 .. p0}, Lcom/cookies/tool/fb/MainActivity;->findCurrentAgentIndex()V

    .line 954
    new-instance v0, Landroid/widget/TextView;

    invoke-direct {v0, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 955
    iget v2, v6, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    if-ltz v2, :cond_7b

    .line 956
    new-instance v2, Ljava/lang/StringBuffer;

    invoke-direct {v2}, Ljava/lang/StringBuffer;-><init>()V

    const-string v3, "✓ Active: "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    iget-object v3, v6, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    iget v4, v6, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    invoke-interface {v3, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Ljava/lang/String;

    invoke-virtual {v2, v3}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    goto :goto_80

    .line 958
    :cond_7b
    const-string v2, "No agent selected (using default)"

    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 960
    :goto_80
    const-string v2, "#00BCD4"

    invoke-static {v2}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v2

    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setTextColor(I)V

    .line 961
    const/16 v2, 0xa

    int-to-float v4, v2

    invoke-virtual {v0, v4}, Landroid/widget/TextView;->setTextSize(F)V

    .line 962
    const/4 v3, 0x2

    invoke-virtual {v0, v14, v3}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 963
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setGravity(I)V

    .line 964
    invoke-virtual {v0, v15, v15, v15, v12}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 965
    invoke-virtual {v8, v0}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 966
    new-instance v2, Landroid/widget/ScrollView;

    invoke-direct {v2, v6}, Landroid/widget/ScrollView;-><init>(Landroid/content/Context;)V

    .line 967
    new-instance v0, Landroid/widget/LinearLayout$LayoutParams;

    int-to-float v1, v9

    invoke-direct {v0, v13, v15, v1}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    invoke-virtual {v2, v0}, Landroid/widget/ScrollView;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 968
    new-instance v0, Landroid/widget/RadioGroup;

    invoke-direct {v0, v6}, Landroid/widget/RadioGroup;-><init>(Landroid/content/Context;)V

    .line 969
    invoke-virtual {v0, v9}, Landroid/widget/RadioGroup;->setOrientation(I)V

    .line 970
    const/4 v3, 0x0

    :goto_b3
    iget-object v5, v6, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    invoke-interface {v5}, Ljava/util/List;->size()I

    move-result v5

    if-lt v3, v5, :cond_1c7

    .line 1019
    invoke-virtual {v2, v0}, Landroid/widget/ScrollView;->addView(Landroid/view/View;)V

    .line 1020
    invoke-virtual {v8, v2}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1021
    new-instance v0, Landroid/widget/LinearLayout;

    invoke-direct {v0, v6}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1022
    invoke-virtual {v0, v15}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1023
    const/4 v2, 0x4

    invoke-virtual {v0, v2, v12, v2, v2}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1024
    new-instance v2, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v3, 0x4b

    invoke-direct {v2, v15, v3, v1}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 1025
    const/4 v1, 0x3

    invoke-virtual {v2, v1, v15, v1, v15}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 1026
    new-instance v1, Landroid/widget/Button;

    invoke-direct {v1, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1027
    const-string v3, "+ ADD"

    invoke-virtual {v1, v3}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1028
    invoke-virtual {v1, v13}, Landroid/widget/Button;->setTextColor(I)V

    .line 1029
    invoke-virtual {v1, v4}, Landroid/widget/Button;->setTextSize(F)V

    .line 1030
    invoke-virtual {v1, v14, v9}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1031
    invoke-virtual {v1, v15}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1032
    new-instance v3, Landroid/graphics/drawable/GradientDrawable;

    sget-object v5, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v10, -0xcb2c67

    const v12, -0xfa6997

    filled-new-array {v10, v12}, [I

    move-result-object v10

    invoke-direct {v3, v5, v10}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1033
    int-to-float v5, v11

    invoke-virtual {v3, v5}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1034
    invoke-virtual {v1, v3}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1035
    invoke-virtual {v1, v2}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1036
    new-instance v3, Landroid/widget/Button;

    invoke-direct {v3, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1037
    const-string v10, "CLOSE"

    invoke-virtual {v3, v10}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1038
    invoke-virtual {v3, v13}, Landroid/widget/Button;->setTextColor(I)V

    .line 1039
    invoke-virtual {v3, v4}, Landroid/widget/Button;->setTextSize(F)V

    .line 1040
    invoke-virtual {v3, v14, v9}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1041
    invoke-virtual {v3, v15}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1042
    new-instance v10, Landroid/graphics/drawable/GradientDrawable;

    sget-object v11, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v12, -0x948d80

    const v15, -0xc8beaf

    filled-new-array {v12, v15}, [I

    move-result-object v12

    invoke-direct {v10, v11, v12}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1043
    invoke-virtual {v10, v5}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1044
    invoke-virtual {v3, v10}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1045
    invoke-virtual {v3, v2}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1046
    new-instance v10, Landroid/widget/Button;

    invoke-direct {v10, v6}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1047
    const-string v11, "SELECT"

    invoke-virtual {v10, v11}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1048
    invoke-virtual {v10, v13}, Landroid/widget/Button;->setTextColor(I)V

    .line 1049
    invoke-virtual {v10, v4}, Landroid/widget/Button;->setTextSize(F)V

    .line 1050
    invoke-virtual {v10, v14, v9}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1051
    const/4 v4, 0x0

    invoke-virtual {v10, v4}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1052
    new-instance v4, Landroid/graphics/drawable/GradientDrawable;

    sget-object v9, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v11, -0x9f5a06

    const v12, -0xda9c15

    filled-new-array {v11, v12}, [I

    move-result-object v11

    invoke-direct {v4, v9, v11}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1053
    invoke-virtual {v4, v5}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1054
    invoke-virtual {v10, v4}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1055
    invoke-virtual {v10, v2}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1056
    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1057
    invoke-virtual {v0, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1058
    invoke-virtual {v0, v10}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1059
    invoke-virtual {v8, v0}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1060
    invoke-virtual {v7, v8}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 1061
    invoke-virtual {v7}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v0

    .line 1062
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v2

    invoke-virtual {v2}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    move-result-object v2

    .line 1063
    invoke-virtual/range {p0 .. p0}, Lcom/cookies/tool/fb/MainActivity;->getResources()Landroid/content/res/Resources;

    move-result-object v4

    invoke-virtual {v4}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    move-result-object v4

    iget v4, v4, Landroid/util/DisplayMetrics;->widthPixels:I

    int-to-double v4, v4

    const-wide v7, 0x3feb333333333333L  # 0.85

    mul-double v4, v4, v7

    double-to-int v4, v4

    iput v4, v2, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 1064
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v4

    invoke-virtual {v4, v2}, Landroid/view/Window;->setAttributes(Landroid/view/WindowManager$LayoutParams;)V

    .line 1065
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v2

    const v4, 0x106000d

    invoke-virtual {v2, v4}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 1066
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000021;

    invoke-direct {v2, v6, v0}, Lcom/cookies/tool/fb/MainActivity$100000021;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v1, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1072
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000022;

    invoke-direct {v1, v6, v0}, Lcom/cookies/tool/fb/MainActivity$100000022;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v3, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1076
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000023;

    invoke-direct {v1, v6, v0}, Lcom/cookies/tool/fb/MainActivity$100000023;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v10, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1091
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void

    .line 971
    :cond_1c7
    nop

    .line 972
    new-instance v15, Landroid/widget/LinearLayout;

    invoke-direct {v15, v6}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 973
    const/4 v5, 0x0

    invoke-virtual {v15, v5}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 974
    invoke-virtual {v15, v10}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 975
    const/4 v10, 0x6

    invoke-virtual {v15, v12, v10, v12, v10}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 976
    new-instance v10, Landroid/widget/LinearLayout$LayoutParams;

    const/4 v11, -0x2

    invoke-direct {v10, v13, v11}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 977
    const/4 v12, 0x2

    invoke-virtual {v10, v5, v12, v5, v12}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 978
    invoke-virtual {v15, v10}, Landroid/widget/LinearLayout;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 979
    iget v5, v6, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    if-ne v3, v5, :cond_1f1

    .line 980
    invoke-direct/range {p0 .. p0}, Lcom/cookies/tool/fb/MainActivity;->getSelectedBackground()Landroid/graphics/drawable/GradientDrawable;

    move-result-object v5

    invoke-virtual {v15, v5}, Landroid/widget/LinearLayout;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_1f8

    .line 982
    :cond_1f1
    invoke-direct/range {p0 .. p0}, Lcom/cookies/tool/fb/MainActivity;->getNormalBackground()Landroid/graphics/drawable/GradientDrawable;

    move-result-object v5

    invoke-virtual {v15, v5}, Landroid/widget/LinearLayout;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 984
    :goto_1f8
    new-instance v5, Landroid/widget/RadioButton;

    invoke-direct {v5, v6}, Landroid/widget/RadioButton;-><init>(Landroid/content/Context;)V

    .line 985
    invoke-static {}, Landroid/view/View;->generateViewId()I

    move-result v10

    invoke-virtual {v5, v10}, Landroid/widget/RadioButton;->setId(I)V

    .line 986
    invoke-virtual {v5, v13}, Landroid/widget/RadioButton;->setTextColor(I)V

    .line 987
    const/16 v10, 0xb

    int-to-float v10, v10

    invoke-virtual {v5, v10}, Landroid/widget/RadioButton;->setTextSize(F)V

    .line 988
    const/4 v11, 0x6

    const/4 v12, 0x0

    invoke-virtual {v5, v12, v12, v11, v12}, Landroid/widget/RadioButton;->setPadding(IIII)V

    .line 989
    invoke-virtual {v5, v12}, Landroid/widget/RadioButton;->setClickable(Z)V

    .line 990
    invoke-virtual {v5, v12}, Landroid/widget/RadioButton;->setFocusable(Z)V

    .line 991
    iget v12, v6, Lcom/cookies/tool/fb/MainActivity;->currentAgentIndex:I

    if-ne v3, v12, :cond_21f

    invoke-virtual {v5, v9}, Landroid/widget/RadioButton;->setChecked(Z)V

    .line 992
    :cond_21f
    new-instance v12, Landroid/widget/TextView;

    invoke-direct {v12, v6}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 993
    iget-object v9, v6, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    invoke-interface {v9, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Ljava/lang/String;

    invoke-virtual {v12, v9}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 994
    invoke-virtual {v12, v13}, Landroid/widget/TextView;->setTextColor(I)V

    .line 995
    invoke-virtual {v12, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 996
    const/4 v9, 0x0

    invoke-virtual {v12, v14, v9}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 997
    new-instance v10, Landroid/widget/LinearLayout$LayoutParams;

    const/4 v11, -0x2

    invoke-direct {v10, v9, v11, v1}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 998
    invoke-virtual {v12, v10}, Landroid/widget/TextView;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 999
    invoke-virtual {v15, v5}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1000
    invoke-virtual {v15, v12}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1001
    new-instance v10, Lcom/cookies/tool/fb/MainActivity$100000020;

    move-object v11, v0

    move-object v0, v10

    move v12, v1

    move-object/from16 v1, p0

    move-object/from16 v17, v2

    move v2, v3

    move/from16 v16, v3

    const/16 v19, 0x2

    move-object v3, v11

    move/from16 v20, v4

    move-object v4, v15

    const/16 v18, 0x6

    invoke-direct/range {v0 .. v5}, Lcom/cookies/tool/fb/MainActivity$100000020;-><init>(Lcom/cookies/tool/fb/MainActivity;ILandroid/widget/RadioGroup;Landroid/widget/LinearLayout;Landroid/widget/RadioButton;)V

    invoke-virtual {v15, v10}, Landroid/widget/LinearLayout;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1017
    invoke-virtual {v11, v15}, Landroid/widget/RadioGroup;->addView(Landroid/view/View;)V

    .line 970
    add-int/lit8 v3, v16, 0x1

    move-object v0, v11

    move v1, v12

    move-object/from16 v2, v17

    move/from16 v4, v20

    const/4 v5, 0x6

    const/4 v9, 0x1

    const/16 v10, 0x10

    const/16 v11, 0xc

    const/16 v12, 0x8

    const/4 v15, 0x0

    goto/16 :goto_b3
.end method

.method private showClearDialog()V
    .registers 15
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_2
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showClearDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_2
    .catch Ljava/lang/Throwable; {:try_start_ui_2 .. :try_end_ui_2} :catch_ui_2

    :catch_ui_2
    nop

    .line 1235
    new-instance v0, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v0, p0}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 1236
    new-instance v1, Landroid/widget/LinearLayout;

    invoke-direct {v1, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1237
    const/4 v2, 0x1

    invoke-virtual {v1, v2}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1238
    const/16 v3, 0x1e

    const/16 v4, 0x19

    invoke-virtual {v1, v3, v4, v3, v4}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1239
    const-string v3, "#1C1C1E"

    invoke-static {v3}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v3

    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 1240
    new-instance v3, Landroid/widget/TextView;

    invoke-direct {v3, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1241
    const-string v5, "ALL CLEAR"

    invoke-virtual {v3, v5}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1242
    const-string v6, "#FF3B30"

    invoke-static {v6}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v7

    invoke-virtual {v3, v7}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1243
    const/16 v7, 0x14

    int-to-float v7, v7

    invoke-virtual {v3, v7}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1244
    const/4 v7, 0x0

    move-object v8, v7

    check-cast v8, Landroid/graphics/Typeface;

    invoke-virtual {v3, v7, v2}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1245
    const/16 v8, 0x11

    invoke-virtual {v3, v8}, Landroid/widget/TextView;->setGravity(I)V

    .line 1246
    const/16 v9, 0xf

    const/4 v10, 0x0

    invoke-virtual {v3, v10, v10, v10, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1247
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1248
    new-instance v3, Landroid/widget/TextView;

    invoke-direct {v3, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1249
    const-string v9, "আপনি কি নিশ্চিত যে আপনি সমস্ত কুকিজ, ক্যাশে, নম্বর এবং পাসওয়ার্ড মুছে ফেলতে চান?"

    invoke-virtual {v3, v9}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1250
    const-string v9, "#E0E0E0"

    invoke-static {v9}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v9

    invoke-virtual {v3, v9}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1251
    const/16 v9, 0xe

    int-to-float v9, v9

    invoke-virtual {v3, v9}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1252
    invoke-virtual {v3, v8}, Landroid/widget/TextView;->setGravity(I)V

    .line 1253
    invoke-virtual {v3, v10, v10, v10, v4}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1254
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1255
    new-instance v3, Landroid/widget/LinearLayout;

    invoke-direct {v3, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1256
    invoke-virtual {v3, v10}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1257
    new-instance v4, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v8, 0x64

    int-to-float v9, v2

    invoke-direct {v4, v10, v8, v9}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 1258
    const/4 v8, 0x5

    invoke-virtual {v4, v8, v10, v8, v10}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 1259
    new-instance v8, Landroid/widget/Button;

    invoke-direct {v8, p0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1260
    const-string v9, "CANCEL"

    invoke-virtual {v8, v9}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1261
    const/4 v9, -0x1

    invoke-virtual {v8, v9}, Landroid/widget/Button;->setTextColor(I)V

    .line 1262
    const/16 v11, 0xc

    int-to-float v11, v11

    invoke-virtual {v8, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1263
    invoke-virtual {v8, v7, v2}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1264
    invoke-virtual {v8, v10}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1265
    const v12, 0x7f020070

    invoke-virtual {v8, v12, v10, v10, v10}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1266
    const/4 v12, 0x6

    invoke-virtual {v8, v12}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1267
    const-string v13, "#333333"

    invoke-static {v13}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v13

    invoke-virtual {v8, v13}, Landroid/widget/Button;->setBackgroundColor(I)V

    .line 1268
    invoke-virtual {v8, v4}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1269
    new-instance v13, Landroid/widget/Button;

    invoke-direct {v13, p0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1270
    invoke-virtual {v13, v5}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1271
    invoke-virtual {v13, v9}, Landroid/widget/Button;->setTextColor(I)V

    .line 1272
    invoke-virtual {v13, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1273
    invoke-virtual {v13, v7, v2}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1274
    invoke-virtual {v13, v10}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1275
    const v2, 0x7f020072

    invoke-virtual {v13, v2, v10, v10, v10}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1276
    invoke-virtual {v13, v12}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1277
    invoke-static {v6}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v2

    invoke-virtual {v13, v2}, Landroid/widget/Button;->setBackgroundColor(I)V

    .line 1278
    invoke-virtual {v13, v4}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1279
    invoke-virtual {v0, v1}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 1280
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v0

    .line 1281
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v2

    const v4, 0x106000d

    invoke-virtual {v2, v4}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 1282
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000028;

    invoke-direct {v2, p0, v0}, Lcom/cookies/tool/fb/MainActivity$100000028;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v8, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1286
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000030;

    invoke-direct {v2, p0, v0}, Lcom/cookies/tool/fb/MainActivity$100000030;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v13, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1313
    invoke-virtual {v3, v8}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1314
    invoke-virtual {v3, v13}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1315
    invoke-virtual {v1, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1316
    invoke-virtual {v0}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void
.end method

.method private showNumberSetDialog()V
    .registers 17
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_3
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showNumberDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_3
    .catch Ljava/lang/Throwable; {:try_start_ui_3 .. :try_end_ui_3} :catch_ui_3

    :catch_ui_3
    nop

    .line 1321
    move-object/from16 v0, p0

    new-instance v1, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v1, v0}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 1322
    new-instance v2, Landroid/widget/LinearLayout;

    invoke-direct {v2, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1323
    const/4 v3, 0x1

    invoke-virtual {v2, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1324
    const/16 v4, 0x14

    const/16 v5, 0xf

    invoke-virtual {v2, v4, v5, v4, v5}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1325
    const-string v4, "#1C1C1E"

    invoke-static {v4}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v4

    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 1326
    new-instance v4, Landroid/widget/TextView;

    invoke-direct {v4, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1327
    const-string v6, "NUMBER SET"

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1328
    const-string v6, "#E91E63"

    invoke-static {v6}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1329
    const/16 v6, 0x10

    int-to-float v6, v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1330
    const/4 v6, 0x0

    move-object v7, v6

    check-cast v7, Landroid/graphics/Typeface;

    invoke-virtual {v4, v6, v3}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1331
    const/16 v7, 0x11

    invoke-virtual {v4, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 1332
    const/16 v7, 0xc

    const/4 v8, 0x0

    invoke-virtual {v4, v8, v8, v8, v7}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1333
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1334
    new-instance v4, Landroid/widget/EditText;

    invoke-direct {v4, v0}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 1335
    const-string v7, "নম্বর এখানে দিন..."

    invoke-virtual {v4, v7}, Landroid/widget/EditText;->setHint(Ljava/lang/CharSequence;)V

    .line 1336
    const/4 v7, -0x1

    invoke-virtual {v4, v7}, Landroid/widget/EditText;->setTextColor(I)V

    .line 1337
    const-string v9, "#666666"

    invoke-static {v9}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v9

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setHintTextColor(I)V

    .line 1338
    const/16 v9, 0xd

    int-to-float v9, v9

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setTextSize(F)V

    .line 1339
    const/4 v9, 0x3

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setInputType(I)V

    .line 1340
    new-instance v9, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v9}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 1341
    const-string v10, "#2C2C2E"

    invoke-static {v10}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v10

    invoke-virtual {v9, v10}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 1342
    const/16 v10, 0xa

    int-to-float v11, v10

    invoke-virtual {v9, v11}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1343
    const-string v11, "#444444"

    invoke-static {v11}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v11

    invoke-virtual {v9, v3, v11}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 1344
    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1345
    invoke-virtual {v4, v5, v10, v5, v10}, Landroid/widget/EditText;->setPadding(IIII)V

    .line 1346
    iget-object v9, v0, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setText(Ljava/lang/CharSequence;)V

    .line 1347
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1348
    new-instance v9, Landroid/widget/LinearLayout;

    invoke-direct {v9, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1349
    invoke-virtual {v9, v8}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1350
    invoke-virtual {v9, v8, v5, v8, v8}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1351
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v10, 0x50

    int-to-float v11, v3

    invoke-direct {v5, v8, v10, v11}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 1352
    const/4 v10, 0x4

    invoke-virtual {v5, v10, v8, v10, v8}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 1353
    new-instance v10, Landroid/widget/Button;

    invoke-direct {v10, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1354
    const-string v11, "CLOSE"

    invoke-virtual {v10, v11}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1355
    invoke-virtual {v10, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1356
    const/16 v11, 0xb

    int-to-float v11, v11

    invoke-virtual {v10, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1357
    invoke-virtual {v10, v6, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1358
    invoke-virtual {v10, v8}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1359
    const v12, 0x7f020070

    invoke-virtual {v10, v12, v8, v8, v8}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1360
    const/4 v12, 0x6

    invoke-virtual {v10, v12}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1361
    new-instance v13, Landroid/graphics/drawable/GradientDrawable;

    sget-object v14, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v15, -0xc4d0

    const v12, -0x33d0da

    filled-new-array {v15, v12}, [I

    move-result-object v12

    invoke-direct {v13, v14, v12}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1362
    const/16 v12, 0xe

    int-to-float v12, v12

    invoke-virtual {v13, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1363
    invoke-virtual {v10, v13}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1364
    invoke-virtual {v10, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1365
    new-instance v13, Landroid/widget/Button;

    invoke-direct {v13, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1366
    const-string v14, "CLEAR"

    invoke-virtual {v13, v14}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1367
    invoke-virtual {v13, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1368
    invoke-virtual {v13, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1369
    invoke-virtual {v13, v6, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1370
    invoke-virtual {v13, v8}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1371
    const v14, 0x7f02007d

    invoke-virtual {v13, v14, v8, v8, v8}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1372
    const/4 v14, 0x6

    invoke-virtual {v13, v14}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1373
    new-instance v14, Landroid/graphics/drawable/GradientDrawable;

    sget-object v15, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const/16 v8, -0x6b00

    const v3, -0x338900

    filled-new-array {v8, v3}, [I

    move-result-object v3

    invoke-direct {v14, v15, v3}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1374
    invoke-virtual {v14, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1375
    invoke-virtual {v13, v14}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1376
    invoke-virtual {v13, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1377
    new-instance v3, Landroid/widget/Button;

    invoke-direct {v3, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1378
    const-string v8, "SET"

    invoke-virtual {v3, v8}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1379
    invoke-virtual {v3, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1380
    invoke-virtual {v3, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1381
    const/4 v7, 0x1

    invoke-virtual {v3, v6, v7}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1382
    const/4 v6, 0x0

    invoke-virtual {v3, v6}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1383
    const v7, 0x7f02007e

    invoke-virtual {v3, v7, v6, v6, v6}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1384
    const/4 v6, 0x6

    invoke-virtual {v3, v6}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1385
    new-instance v6, Landroid/graphics/drawable/GradientDrawable;

    sget-object v7, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v8, -0xcb2c67

    const v11, -0xfa6997

    filled-new-array {v8, v11}, [I

    move-result-object v8

    invoke-direct {v6, v7, v8}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1386
    invoke-virtual {v6, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1387
    invoke-virtual {v3, v6}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1388
    invoke-virtual {v3, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1389
    invoke-virtual {v9, v10}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1390
    invoke-virtual {v9, v13}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1391
    invoke-virtual {v9, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1392
    invoke-virtual {v2, v9}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1393
    invoke-virtual {v1, v2}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 1394
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v1

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->numberDialog:Landroidx/appcompat/app/AlertDialog;

    .line 1395
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v1

    const v2, 0x106000d

    invoke-virtual {v1, v2}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 1396
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000031;

    invoke-direct {v1, v0}, Lcom/cookies/tool/fb/MainActivity$100000031;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v10, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1400
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000032;

    invoke-direct {v1, v0, v4}, Lcom/cookies/tool/fb/MainActivity$100000032;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;)V

    invoke-virtual {v13, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1409
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000033;

    invoke-direct {v1, v0, v4}, Lcom/cookies/tool/fb/MainActivity$100000033;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;)V

    invoke-virtual {v3, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1421
    iget-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->numberDialog:Landroidx/appcompat/app/AlertDialog;

    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void
.end method

.method private showOtpDialog()V
    .registers 18
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_4
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showOtpDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_4
    .catch Ljava/lang/Throwable; {:try_start_ui_4 .. :try_end_ui_4} :catch_ui_4

    :catch_ui_4
    nop

    .line 562
    move-object/from16 v0, p0

    new-instance v1, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v1, v0}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 563
    new-instance v2, Landroid/widget/LinearLayout;

    invoke-direct {v2, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 564
    const/4 v3, 0x1

    invoke-virtual {v2, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 565
    const/16 v4, 0x14

    const/16 v5, 0xf

    invoke-virtual {v2, v4, v5, v4, v5}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 566
    const-string v4, "#1C1C1E"

    invoke-static {v4}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v4

    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 567
    new-instance v4, Landroid/widget/TextView;

    invoke-direct {v4, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 568
    const-string v6, "2FA OTP Generator"

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 569
    const-string v6, "#00BCD4"

    invoke-static {v6}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 570
    const/16 v6, 0x10

    int-to-float v6, v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextSize(F)V

    .line 571
    const/4 v6, 0x0

    move-object v7, v6

    check-cast v7, Landroid/graphics/Typeface;

    invoke-virtual {v4, v6, v3}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 572
    const/16 v7, 0x11

    invoke-virtual {v4, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 573
    const/4 v8, 0x0

    const/16 v9, 0xa

    invoke-virtual {v4, v8, v8, v8, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 574
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 575
    new-instance v4, Landroid/widget/TextView;

    invoke-direct {v4, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 576
    const-string v10, "ঠিক 32 অক্ষরের TOTP Secret Key দিন"

    invoke-virtual {v4, v10}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 577
    const-string v10, "#AAAAAA"

    invoke-static {v10}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v10

    invoke-virtual {v4, v10}, Landroid/widget/TextView;->setTextColor(I)V

    .line 578
    const/16 v10, 0xb

    int-to-float v10, v10

    invoke-virtual {v4, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 579
    invoke-virtual {v4, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 580
    invoke-virtual {v4, v8, v8, v8, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 581
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 582
    new-instance v4, Landroid/widget/EditText;

    invoke-direct {v4, v0}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 583
    const-string v11, "32 অক্ষরের Key এখানে পেস্ট করুন..."

    invoke-virtual {v4, v11}, Landroid/widget/EditText;->setHint(Ljava/lang/CharSequence;)V

    .line 584
    const/4 v11, -0x1

    invoke-virtual {v4, v11}, Landroid/widget/EditText;->setTextColor(I)V

    .line 585
    const-string v12, "#666666"

    invoke-static {v12}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v12

    invoke-virtual {v4, v12}, Landroid/widget/EditText;->setHintTextColor(I)V

    .line 586
    const/16 v12, 0xc

    int-to-float v12, v12

    invoke-virtual {v4, v12}, Landroid/widget/EditText;->setTextSize(F)V

    .line 587
    sget-object v13, Landroid/graphics/Typeface;->MONOSPACE:Landroid/graphics/Typeface;

    invoke-virtual {v4, v13}, Landroid/widget/EditText;->setTypeface(Landroid/graphics/Typeface;)V

    .line 588
    new-instance v13, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v13}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 589
    const-string v14, "#2C2C2E"

    invoke-static {v14}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v14

    invoke-virtual {v13, v14}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 590
    int-to-float v14, v9

    invoke-virtual {v13, v14}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 591
    const-string v14, "#444444"

    invoke-static {v14}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v15

    invoke-virtual {v13, v3, v15}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 592
    invoke-virtual {v4, v13}, Landroid/widget/EditText;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 593
    invoke-virtual {v4, v5, v9, v5, v9}, Landroid/widget/EditText;->setPadding(IIII)V

    .line 594
    invoke-virtual {v4, v3}, Landroid/widget/EditText;->setSingleLine(Z)V

    .line 595
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 596
    new-instance v5, Landroid/widget/TextView;

    invoke-direct {v5, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 597
    const-string v13, "0 / 32 অক্ষর"

    invoke-virtual {v5, v13}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 598
    const-string v13, "#FF9500"

    invoke-static {v13}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v13

    invoke-virtual {v5, v13}, Landroid/widget/TextView;->setTextColor(I)V

    .line 599
    invoke-virtual {v5, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 600
    const/4 v13, 0x5

    invoke-virtual {v5, v13}, Landroid/widget/TextView;->setGravity(I)V

    .line 601
    invoke-virtual {v5, v8, v13, v8, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 602
    invoke-virtual {v2, v5}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 603
    new-instance v15, Landroid/widget/TextView;

    invoke-direct {v15, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 604
    const-string v11, "--- ---"

    invoke-virtual {v15, v11}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 605
    const-string v11, "#555555"

    invoke-static {v11}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v11

    invoke-virtual {v15, v11}, Landroid/widget/TextView;->setTextColor(I)V

    .line 606
    const/16 v11, 0x20

    int-to-float v11, v11

    invoke-virtual {v15, v11}, Landroid/widget/TextView;->setTextSize(F)V

    .line 607
    invoke-virtual {v15, v6, v3}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 608
    invoke-virtual {v15, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 609
    invoke-virtual {v15, v8, v9, v8, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 610
    new-instance v11, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v11}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 611
    const-string v16, "#0D0D0D"

    invoke-static/range {v16 .. v16}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v6

    invoke-virtual {v11, v6}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 612
    invoke-virtual {v11, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 613
    const/4 v6, 0x2

    invoke-static {v14}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v12

    invoke-virtual {v11, v6, v12}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 614
    invoke-virtual {v15, v11}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 615
    invoke-virtual {v2, v15}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 616
    new-instance v6, Landroid/widget/TextView;

    invoke-direct {v6, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 617
    const-string v11, "32 অক্ষরের Key দিলে অটো কোড আসবে"

    invoke-virtual {v6, v11}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 618
    const-string v11, "#888888"

    invoke-static {v11}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v11

    invoke-virtual {v6, v11}, Landroid/widget/TextView;->setTextColor(I)V

    .line 619
    invoke-virtual {v6, v10}, Landroid/widget/TextView;->setTextSize(F)V

    .line 620
    invoke-virtual {v6, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 621
    invoke-virtual {v6, v8, v13, v8, v9}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 622
    invoke-virtual {v2, v6}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 623
    new-instance v7, Landroid/widget/LinearLayout;

    invoke-direct {v7, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 624
    invoke-virtual {v7, v8}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 625
    invoke-virtual {v7, v8, v13, v8, v8}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 626
    new-instance v9, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v11, 0x50

    int-to-float v12, v3

    invoke-direct {v9, v8, v11, v12}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 627
    const/4 v11, 0x4

    invoke-virtual {v9, v11, v8, v11, v8}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 628
    new-instance v11, Landroid/widget/Button;

    invoke-direct {v11, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 629
    const-string v12, "CLOSE"

    invoke-virtual {v11, v12}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 630
    const/4 v12, -0x1

    invoke-virtual {v11, v12}, Landroid/widget/Button;->setTextColor(I)V

    .line 631
    invoke-virtual {v11, v10}, Landroid/widget/Button;->setTextSize(F)V

    .line 632
    const/4 v12, 0x0

    invoke-virtual {v11, v12, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 633
    invoke-virtual {v11, v8}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 634
    const v12, 0x7f020070

    invoke-virtual {v11, v12, v8, v8, v8}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 635
    const/4 v12, 0x6

    invoke-virtual {v11, v12}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 636
    new-instance v13, Landroid/graphics/drawable/GradientDrawable;

    sget-object v14, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v12, -0xc4d0

    const v8, -0x33d0da

    filled-new-array {v12, v8}, [I

    move-result-object v8

    invoke-direct {v13, v14, v8}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 640
    const/16 v8, 0xe

    int-to-float v8, v8

    invoke-virtual {v13, v8}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 641
    invoke-virtual {v11, v13}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 642
    invoke-virtual {v11, v9}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 643
    new-instance v12, Landroid/widget/Button;

    invoke-direct {v12, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 644
    const-string v13, "PASTE"

    invoke-virtual {v12, v13}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 645
    const/4 v13, -0x1

    invoke-virtual {v12, v13}, Landroid/widget/Button;->setTextColor(I)V

    .line 646
    invoke-virtual {v12, v10}, Landroid/widget/Button;->setTextSize(F)V

    .line 647
    const/4 v10, 0x0

    invoke-virtual {v12, v10, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 648
    const/4 v3, 0x0

    invoke-virtual {v12, v3}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 649
    const v10, 0x7f020071

    invoke-virtual {v12, v10, v3, v3, v3}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 650
    const/4 v3, 0x6

    invoke-virtual {v12, v3}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 651
    new-instance v3, Landroid/graphics/drawable/GradientDrawable;

    sget-object v10, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v13, -0xcb2c67

    const v14, -0xfa6997

    filled-new-array {v13, v14}, [I

    move-result-object v13

    invoke-direct {v3, v10, v13}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 655
    invoke-virtual {v3, v8}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 656
    invoke-virtual {v12, v3}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 657
    invoke-virtual {v12, v9}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 658
    invoke-virtual {v7, v11}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 659
    invoke-virtual {v7, v12}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 660
    invoke-virtual {v2, v7}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 661
    invoke-virtual {v1, v2}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 662
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v1

    .line 663
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v2

    const v3, 0x106000d

    invoke-virtual {v2, v3}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 664
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000017;

    invoke-direct {v2, v0, v5, v15, v6}, Lcom/cookies/tool/fb/MainActivity$100000017;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/TextView;Landroid/widget/TextView;Landroid/widget/TextView;)V

    invoke-virtual {v4, v2}, Landroid/widget/EditText;->addTextChangedListener(Landroid/text/TextWatcher;)V

    .line 714
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000018;

    invoke-direct {v2, v0, v1}, Lcom/cookies/tool/fb/MainActivity$100000018;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroidx/appcompat/app/AlertDialog;)V

    invoke-virtual {v11, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 718
    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000019;

    invoke-direct {v2, v0, v4}, Lcom/cookies/tool/fb/MainActivity$100000019;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;)V

    invoke-virtual {v12, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 752
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void
.end method

.method private showPremiumToast(Ljava/lang/String;I)V
    .registers 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "I)V"
        }
    .end annotation

    :try_start_ui_5
    invoke-static {p0, p1, p2}, Lcom/cookies/tool/fb/ModernUiHelper;->showNotification(Landroid/app/Activity;Ljava/lang/String;I)V

    return-void
    :try_end_ui_5
    .catch Ljava/lang/Throwable; {:try_start_ui_5 .. :try_end_ui_5} :catch_ui_5

    :catch_ui_5
    nop

    .line 528
    :try_start_4
    new-instance v0, Landroid/widget/LinearLayout;

    invoke-direct {v0, p0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 529
    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 530
    const/16 v2, 0x10

    invoke-virtual {v0, v2}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 531
    const/16 v3, 0xe

    const/16 v4, 0x14

    invoke-virtual {v0, v4, v3, v4, v3}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 532
    new-instance v3, Landroid/graphics/drawable/GradientDrawable;

    sget-object v4, Landroid/graphics/drawable/GradientDrawable$Orientation;->LEFT_RIGHT:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v5, -0xe3e3e2

    const v6, -0xd3d3d2

    filled-new-array {v5, v6}, [I

    move-result-object v5

    invoke-direct {v3, v4, v5}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 536
    int-to-float v2, v2

    invoke-virtual {v3, v2}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 537
    const/4 v2, 0x2

    const v4, -0xbbbbbc

    invoke-virtual {v3, v2, v4}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 538
    invoke-virtual {v0, v3}, Landroid/widget/LinearLayout;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 539
    new-instance v2, Landroid/widget/ImageView;

    invoke-direct {v2, p0}, Landroid/widget/ImageView;-><init>(Landroid/content/Context;)V

    .line 540
    invoke-virtual {v2, p2}, Landroid/widget/ImageView;->setImageResource(I)V

    .line 541
    new-instance p2, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v3, 0x30

    invoke-direct {p2, v3, v3}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    invoke-virtual {v2, p2}, Landroid/widget/ImageView;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 542
    const/16 p2, 0xc

    invoke-virtual {v2, v1, v1, p2, v1}, Landroid/widget/ImageView;->setPadding(IIII)V

    .line 543
    new-instance p2, Landroid/widget/TextView;

    invoke-direct {p2, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 544
    invoke-virtual {p2, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 545
    const/4 v3, -0x1

    invoke-virtual {p2, v3}, Landroid/widget/TextView;->setTextColor(I)V

    .line 546
    const/16 v3, 0xd

    int-to-float v3, v3

    invoke-virtual {p2, v3}, Landroid/widget/TextView;->setTextSize(F)V

    .line 547
    const/4 v3, 0x0

    move-object v4, v3

    check-cast v4, Landroid/graphics/Typeface;

    const/4 v4, 0x1

    invoke-virtual {p2, v3, v4}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 548
    invoke-virtual {v0, v2}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 549
    invoke-virtual {v0, p2}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 550
    new-instance p2, Landroid/widget/Toast;

    invoke-virtual {p0}, Lcom/cookies/tool/fb/MainActivity;->getApplicationContext()Landroid/content/Context;

    move-result-object v2

    invoke-direct {p2, v2}, Landroid/widget/Toast;-><init>(Landroid/content/Context;)V

    .line 551
    const/16 v2, 0x51

    const/16 v3, 0x96

    invoke-virtual {p2, v2, v1, v3}, Landroid/widget/Toast;->setGravity(III)V

    .line 552
    invoke-virtual {p2, v4}, Landroid/widget/Toast;->setDuration(I)V

    .line 553
    invoke-virtual {p2, v0}, Landroid/widget/Toast;->setView(Landroid/view/View;)V

    .line 554
    invoke-virtual {p2}, Landroid/widget/Toast;->show()V
    :try_end_88
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_88} :catch_89

    goto :goto_8d

    :catch_89
    move-exception p2

    .line 556
    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->showToastSafe(Ljava/lang/String;)V

    :goto_8d
    return-void
.end method

.method private showPwSetDialog()V
    .registers 17
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    :try_start_ui_6
    invoke-static/range {p0 .. p0}, Lcom/cookies/tool/fb/ModernUiHelper;->showPasswordDialog(Landroid/app/Activity;)V

    return-void
    :try_end_ui_6
    .catch Ljava/lang/Throwable; {:try_start_ui_6 .. :try_end_ui_6} :catch_ui_6

    :catch_ui_6
    nop

    .line 1426
    move-object/from16 v0, p0

    new-instance v1, Landroidx/appcompat/app/AlertDialog$Builder;

    invoke-direct {v1, v0}, Landroidx/appcompat/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 1427
    new-instance v2, Landroid/widget/LinearLayout;

    invoke-direct {v2, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1428
    const/4 v3, 0x1

    invoke-virtual {v2, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1429
    const/16 v4, 0x14

    const/16 v5, 0xf

    invoke-virtual {v2, v4, v5, v4, v5}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1430
    const-string v4, "#1C1C1E"

    invoke-static {v4}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v4

    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->setBackgroundColor(I)V

    .line 1431
    new-instance v4, Landroid/widget/TextView;

    invoke-direct {v4, v0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 1432
    const-string v6, "PW SET"

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 1433
    const-string v6, "#9C27B0"

    invoke-static {v6}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 1434
    const/16 v6, 0x10

    int-to-float v6, v6

    invoke-virtual {v4, v6}, Landroid/widget/TextView;->setTextSize(F)V

    .line 1435
    const/4 v6, 0x0

    move-object v7, v6

    check-cast v7, Landroid/graphics/Typeface;

    invoke-virtual {v4, v6, v3}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1436
    const/16 v7, 0x11

    invoke-virtual {v4, v7}, Landroid/widget/TextView;->setGravity(I)V

    .line 1437
    const/16 v7, 0xc

    const/4 v8, 0x0

    invoke-virtual {v4, v8, v8, v8, v7}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 1438
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1439
    new-instance v4, Landroid/widget/EditText;

    invoke-direct {v4, v0}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 1440
    const-string v7, "পাসওয়ার্ড এখানে দিন..."

    invoke-virtual {v4, v7}, Landroid/widget/EditText;->setHint(Ljava/lang/CharSequence;)V

    .line 1441
    const/4 v7, -0x1

    invoke-virtual {v4, v7}, Landroid/widget/EditText;->setTextColor(I)V

    .line 1442
    const-string v9, "#666666"

    invoke-static {v9}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v9

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setHintTextColor(I)V

    .line 1443
    const/16 v9, 0xd

    int-to-float v9, v9

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setTextSize(F)V

    .line 1444
    const/16 v9, 0x81

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setInputType(I)V

    .line 1445
    new-instance v9, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v9}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 1446
    const-string v10, "#2C2C2E"

    invoke-static {v10}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v10

    invoke-virtual {v9, v10}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 1447
    const/16 v10, 0xa

    int-to-float v11, v10

    invoke-virtual {v9, v11}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1448
    const-string v11, "#444444"

    invoke-static {v11}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v11

    invoke-virtual {v9, v3, v11}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 1449
    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1450
    invoke-virtual {v4, v5, v10, v5, v10}, Landroid/widget/EditText;->setPadding(IIII)V

    .line 1451
    iget-object v9, v0, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    invoke-virtual {v4, v9}, Landroid/widget/EditText;->setText(Ljava/lang/CharSequence;)V

    .line 1452
    invoke-virtual {v2, v4}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1453
    new-instance v9, Landroid/widget/LinearLayout;

    invoke-direct {v9, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 1454
    invoke-virtual {v9, v8}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 1455
    invoke-virtual {v9, v8, v5, v8, v8}, Landroid/widget/LinearLayout;->setPadding(IIII)V

    .line 1456
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    const/16 v10, 0x50

    int-to-float v11, v3

    invoke-direct {v5, v8, v10, v11}, Landroid/widget/LinearLayout$LayoutParams;-><init>(IIF)V

    .line 1457
    const/4 v10, 0x4

    invoke-virtual {v5, v10, v8, v10, v8}, Landroid/widget/LinearLayout$LayoutParams;->setMargins(IIII)V

    .line 1458
    new-instance v10, Landroid/widget/Button;

    invoke-direct {v10, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1459
    const-string v11, "CLOSE"

    invoke-virtual {v10, v11}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1460
    invoke-virtual {v10, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1461
    const/16 v11, 0xb

    int-to-float v11, v11

    invoke-virtual {v10, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1462
    invoke-virtual {v10, v6, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1463
    invoke-virtual {v10, v8}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1464
    const v12, 0x7f020070

    invoke-virtual {v10, v12, v8, v8, v8}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1465
    const/4 v12, 0x6

    invoke-virtual {v10, v12}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1466
    new-instance v13, Landroid/graphics/drawable/GradientDrawable;

    sget-object v14, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v15, -0xc4d0

    const v12, -0x33d0da

    filled-new-array {v15, v12}, [I

    move-result-object v12

    invoke-direct {v13, v14, v12}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1467
    const/16 v12, 0xe

    int-to-float v12, v12

    invoke-virtual {v13, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1468
    invoke-virtual {v10, v13}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1469
    invoke-virtual {v10, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1470
    new-instance v13, Landroid/widget/Button;

    invoke-direct {v13, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1471
    const-string v14, "CLEAR"

    invoke-virtual {v13, v14}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1472
    invoke-virtual {v13, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1473
    invoke-virtual {v13, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1474
    invoke-virtual {v13, v6, v3}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1475
    invoke-virtual {v13, v8}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1476
    const v14, 0x7f02007d

    invoke-virtual {v13, v14, v8, v8, v8}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1477
    const/4 v14, 0x6

    invoke-virtual {v13, v14}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1478
    new-instance v14, Landroid/graphics/drawable/GradientDrawable;

    sget-object v15, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const/16 v8, -0x6b00

    const v3, -0x338900

    filled-new-array {v8, v3}, [I

    move-result-object v3

    invoke-direct {v14, v15, v3}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1479
    invoke-virtual {v14, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1480
    invoke-virtual {v13, v14}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1481
    invoke-virtual {v13, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1482
    new-instance v3, Landroid/widget/Button;

    invoke-direct {v3, v0}, Landroid/widget/Button;-><init>(Landroid/content/Context;)V

    .line 1483
    const-string v8, "SET"

    invoke-virtual {v3, v8}, Landroid/widget/Button;->setText(Ljava/lang/CharSequence;)V

    .line 1484
    invoke-virtual {v3, v7}, Landroid/widget/Button;->setTextColor(I)V

    .line 1485
    invoke-virtual {v3, v11}, Landroid/widget/Button;->setTextSize(F)V

    .line 1486
    const/4 v7, 0x1

    invoke-virtual {v3, v6, v7}, Landroid/widget/Button;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 1487
    const/4 v6, 0x0

    invoke-virtual {v3, v6}, Landroid/widget/Button;->setAllCaps(Z)V

    .line 1488
    const v7, 0x7f02007e

    invoke-virtual {v3, v7, v6, v6, v6}, Landroid/widget/Button;->setCompoundDrawablesWithIntrinsicBounds(IIII)V

    .line 1489
    const/4 v6, 0x6

    invoke-virtual {v3, v6}, Landroid/widget/Button;->setCompoundDrawablePadding(I)V

    .line 1490
    new-instance v6, Landroid/graphics/drawable/GradientDrawable;

    sget-object v7, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    const v8, -0xcb2c67

    const v11, -0xfa6997

    filled-new-array {v8, v11}, [I

    move-result-object v8

    invoke-direct {v6, v7, v8}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    .line 1491
    invoke-virtual {v6, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 1492
    invoke-virtual {v3, v6}, Landroid/widget/Button;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 1493
    invoke-virtual {v3, v5}, Landroid/widget/Button;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 1494
    invoke-virtual {v9, v10}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1495
    invoke-virtual {v9, v13}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1496
    invoke-virtual {v9, v3}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1497
    invoke-virtual {v2, v9}, Landroid/widget/LinearLayout;->addView(Landroid/view/View;)V

    .line 1498
    invoke-virtual {v1, v2}, Landroidx/appcompat/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroidx/appcompat/app/AlertDialog$Builder;

    .line 1499
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog$Builder;->create()Landroidx/appcompat/app/AlertDialog;

    move-result-object v1

    iput-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->pwDialog:Landroidx/appcompat/app/AlertDialog;

    .line 1500
    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->getWindow()Landroid/view/Window;

    move-result-object v1

    const v2, 0x106000d

    invoke-virtual {v1, v2}, Landroid/view/Window;->setBackgroundDrawableResource(I)V

    .line 1501
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000034;

    invoke-direct {v1, v0}, Lcom/cookies/tool/fb/MainActivity$100000034;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v10, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1505
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000035;

    invoke-direct {v1, v0, v4}, Lcom/cookies/tool/fb/MainActivity$100000035;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;)V

    invoke-virtual {v13, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1514
    new-instance v1, Lcom/cookies/tool/fb/MainActivity$100000036;

    invoke-direct {v1, v0, v4}, Lcom/cookies/tool/fb/MainActivity$100000036;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/EditText;)V

    invoke-virtual {v3, v1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 1526
    iget-object v1, v0, Lcom/cookies/tool/fb/MainActivity;->pwDialog:Landroidx/appcompat/app/AlertDialog;

    invoke-virtual {v1}, Landroidx/appcompat/app/AlertDialog;->show()V

    return-void
.end method

.method private showToastSafe(Ljava/lang/String;)V
    .registers 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    const/4 v0, 0x0

    :try_start_ui_7
    invoke-static {p0, p1, v0}, Lcom/cookies/tool/fb/ModernUiHelper;->showNotification(Landroid/app/Activity;Ljava/lang/String;I)V

    return-void
    :try_end_ui_7
    .catch Ljava/lang/Throwable; {:try_start_ui_7 .. :try_end_ui_7} :catch_ui_7

    :catch_ui_7
    nop

    .line 1549
    const/4 v0, 0x0

    :try_start_6
    invoke-static {p0, p1, v0}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p1

    invoke-virtual {p1}, Landroid/widget/Toast;->show()V
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_d} :catch_e

    goto :goto_f

    :catch_e
    move-exception p1

    :goto_f
    return-void
.end method


# virtual methods
.method public onBackPressed()V
    .registers 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .annotation runtime Ljava/lang/Override;
    .end annotation

    .line 1572
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    if-eqz v0, :cond_e

    invoke-virtual {v0}, Landroid/webkit/WebView;->canGoBack()Z

    move-result v0

    if-eqz v0, :cond_e

    .line 1573
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {v0}, Landroid/webkit/WebView;->goBack()V

    goto :goto_11

    .line 1575
    :cond_e
    invoke-super {p0}, Landroidx/fragment/app/FragmentActivity;->onBackPressed()V

    :goto_11
    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .registers 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/os/Bundle;",
            ")V"
        }
    .end annotation

    .annotation runtime Ljava/lang/Override;
    .end annotation

    .line 84
    invoke-super {p0, p1}, Landroidx/appcompat/app/AppCompatActivity;->onCreate(Landroid/os/Bundle;)V

    .line 85
    const p1, 0x7f04001c

    invoke-virtual {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->setContentView(I)V

    .line 87
    const-string p1, "AgentPrefs"

    const/4 v0, 0x0

    invoke-virtual {p0, p1, v0}, Lcom/cookies/tool/fb/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object p1

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    .line 88
    new-instance p1, Ljava/util/ArrayList;

    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->deviceNames:Ljava/util/List;

    .line 89
    new-instance p1, Ljava/util/ArrayList;

    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->userAgents:Ljava/util/List;

    .line 90
    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->loadDefaultAgents()V

    .line 91
    invoke-direct {p0}, Lcom/cookies/tool/fb/MainActivity;->loadCustomAgents()V

    .line 93
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    const-string v1, "saved_number"

    const-string v2, ""

    invoke-interface {p1, v1, v2}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->savedNumber:Ljava/lang/String;

    .line 94
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->prefs:Landroid/content/SharedPreferences;

    const-string v1, "saved_password"

    invoke-interface {p1, v1, v2}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->savedPassword:Ljava/lang/String;

    .line 97
    const p1, 0x7f0900a1

    const/4 v1, 0x1

    :try_start_40
    invoke-virtual {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object p1

    check-cast p1, Landroid/webkit/WebView;

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    .line 98
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    move-result-object p1

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->cookieManager:Landroid/webkit/CookieManager;

    .line 99
    invoke-virtual {p1, v1}, Landroid/webkit/CookieManager;->setAcceptCookie(Z)V

    .line 100
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->cookieManager:Landroid/webkit/CookieManager;

    iget-object v2, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {p1, v2, v1}, Landroid/webkit/CookieManager;->setAcceptThirdPartyCookies(Landroid/webkit/WebView;Z)V

    .line 102
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    invoke-virtual {p1}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object p1

    .line 103
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    .line 104
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    .line 105
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setDatabaseEnabled(Z)V

    .line 106
    const/4 v2, -0x1

    invoke-virtual {p1, v2}, Landroid/webkit/WebSettings;->setCacheMode(I)V

    .line 107
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    .line 108
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setBuiltInZoomControls(Z)V

    .line 109
    invoke-virtual {p1, v0}, Landroid/webkit/WebSettings;->setDisplayZoomControls(Z)V

    .line 110
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setUseWideViewPort(Z)V

    .line 111
    invoke-virtual {p1, v1}, Landroid/webkit/WebSettings;->setLoadWithOverviewMode(Z)V

    .line 113
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000002;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000002;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    .line 148
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    new-instance v0, Landroid/webkit/WebChromeClient;

    invoke-direct {v0}, Landroid/webkit/WebChromeClient;-><init>()V

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->setWebChromeClient(Landroid/webkit/WebChromeClient;)V

    .line 149
    iget-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->webView:Landroid/webkit/WebView;

    const-string v0, "https://limited.facebook.com"

    invoke-virtual {p1, v0}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    .line 151
    const p1, 0x7f0900a5

    invoke-virtual {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object p1

    check-cast p1, Landroid/widget/Button;

    iput-object p1, p0, Lcom/cookies/tool/fb/MainActivity;->btnDesktop:Landroid/widget/Button;

    .line 152
    const p1, 0x7f0900a6

    invoke-virtual {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object p1

    check-cast p1, Landroid/widget/Button;

    .line 153
    const v0, 0x7f09009d

    invoke-virtual {p0, v0}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v0

    check-cast v0, Landroid/widget/Button;

    .line 154
    const v2, 0x7f09009e

    invoke-virtual {p0, v2}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v2

    check-cast v2, Landroid/widget/Button;

    .line 155
    const v3, 0x7f0900a7

    invoke-virtual {p0, v3}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v3

    check-cast v3, Landroid/widget/Button;

    .line 156
    const v4, 0x7f0900a8

    invoke-virtual {p0, v4}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v4

    check-cast v4, Landroid/widget/Button;

    .line 157
    const v5, 0x7f09009f

    invoke-virtual {p0, v5}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v5

    check-cast v5, Landroid/widget/Button;

    .line 158
    const v6, 0x7f0900a0

    invoke-virtual {p0, v6}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v6

    check-cast v6, Landroid/widget/Button;

    .line 159
    const v7, 0x7f0900a2

    invoke-virtual {p0, v7}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v7

    check-cast v7, Landroid/widget/Button;

    .line 160
    const v8, 0x7f0900a3

    invoke-virtual {p0, v8}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v8

    check-cast v8, Landroid/widget/Button;

    .line 161
    const v9, 0x7f0900a4

    invoke-virtual {p0, v9}, Lcom/cookies/tool/fb/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v9

    check-cast v9, Landroid/widget/Button;

    .line 163
    invoke-direct {p0, v0}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 164
    invoke-direct {p0, v2}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 165
    iget-object v10, p0, Lcom/cookies/tool/fb/MainActivity;->btnDesktop:Landroid/widget/Button;

    invoke-direct {p0, v10}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 166
    invoke-direct {p0, p1}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 167
    invoke-direct {p0, v3}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 168
    invoke-direct {p0, v4}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 169
    invoke-direct {p0, v5}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 170
    invoke-direct {p0, v6}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 171
    invoke-direct {p0, v7}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 172
    invoke-direct {p0, v8}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 173
    invoke-direct {p0, v9}, Lcom/cookies/tool/fb/MainActivity;->setButtonAnimation(Landroid/widget/Button;)V

    .line 175
    new-instance v10, Lcom/cookies/tool/fb/MainActivity$100000003;

    invoke-direct {v10, p0}, Lcom/cookies/tool/fb/MainActivity$100000003;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v0, v10}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 193
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000004;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000004;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v2, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 210
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000005;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000005;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v5, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 227
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000006;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000006;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v6, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 238
    iget-object v0, p0, Lcom/cookies/tool/fb/MainActivity;->btnDesktop:Landroid/widget/Button;

    new-instance v2, Lcom/cookies/tool/fb/MainActivity$100000007;

    invoke-direct {v2, p0}, Lcom/cookies/tool/fb/MainActivity$100000007;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v0, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 268
    new-instance v0, Lcom/cookies/tool/fb/MainActivity$100000008;

    invoke-direct {v0, p0}, Lcom/cookies/tool/fb/MainActivity$100000008;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {p1, v0}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 279
    new-instance p1, Lcom/cookies/tool/fb/MainActivity$100000009;

    invoke-direct {p1, p0}, Lcom/cookies/tool/fb/MainActivity$100000009;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v3, p1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 291
    new-instance p1, Lcom/cookies/tool/fb/MainActivity$100000010;

    invoke-direct {p1, p0}, Lcom/cookies/tool/fb/MainActivity$100000010;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v4, p1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 302
    new-instance p1, Lcom/cookies/tool/fb/MainActivity$100000011;

    invoke-direct {p1, p0, v7}, Lcom/cookies/tool/fb/MainActivity$100000011;-><init>(Lcom/cookies/tool/fb/MainActivity;Landroid/widget/Button;)V

    invoke-virtual {v7, p1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 323
    new-instance p1, Lcom/cookies/tool/fb/MainActivity$100000012;

    invoke-direct {p1, p0}, Lcom/cookies/tool/fb/MainActivity$100000012;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v8, p1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 334
    new-instance p1, Lcom/cookies/tool/fb/MainActivity$100000013;

    invoke-direct {p1, p0}, Lcom/cookies/tool/fb/MainActivity$100000013;-><init>(Lcom/cookies/tool/fb/MainActivity;)V

    invoke-virtual {v9, p1}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V
    :try_end_177
    .catch Ljava/lang/Exception; {:try_start_40 .. :try_end_177} :catch_178

    goto :goto_197

    :catch_178
    move-exception p1

    .line 346
    new-instance v0, Ljava/lang/StringBuffer;

    invoke-direct {v0}, Ljava/lang/StringBuffer;-><init>()V

    const-string v2, "Init Error: "

    invoke-virtual {v0, v2}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object v0

    invoke-virtual {p1}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {v0, p1}, Ljava/lang/StringBuffer;->append(Ljava/lang/String;)Ljava/lang/StringBuffer;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-static {p0, p1, v1}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p1

    invoke-virtual {p1}, Landroid/widget/Toast;->show()V

    :goto_197
    :try_start_fmc
    invoke-static {p0}, Lcom/cookies/tool/fb/FloatingMenuController;->attach(Landroid/app/Activity;)V
    :try_end_fmc
    .catch Ljava/lang/Throwable; {:try_start_fmc .. :try_end_fmc} :catch_fmc

    goto :goto_fmc_done

    :catch_fmc
    nop

    :goto_fmc_done
    return-void
.end method

.method protected onDestroy()V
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
.end method
