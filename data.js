/* =====================================================================
   AI CLAN — data.js
   ---------------------------------------------------------------------
   ✏️ EDIT ME — همه‌ی محتوا و اطلاعات سایت فقط در همین فایل است.
   بعد از تغییر فقط ذخیره کن و صفحه را رفرش کن؛ فایل دیگری لازم نیست.
   ✏️ ALL site content lives here — edit ONLY this file,
   then save + refresh the browser. Nothing else needs changing.
===================================================================== */

const SITE_DATA = {

  /* ------------------------------------------------ branding ------ */

  // نام کوتاه انجمن — در عنوان تب مرورگر و فوتر استفاده می‌شود
  siteName: "ai_clan",

  // لوگوی ASCII بالای صفحه.
  // اسم عوض شد؟ خروجی جدید بگیر از: https://patorjk.com/software/taag
  // (فونت: ANSI Shadow) و متن زیر را با خروجی جدید جایگزین کن.
  asciiLogo: ` █████╗ ██╗   ██████╗██╗     █████╗ ███╗   ██╗
██╔══██╗██║   ██╔════╝██║    ██╔══██╗████╗  ██║
███████║██║   ██║     ██║    ██████║██╔██╗ ██║
██╔══██║██║   ██║     ██║    ██╔══██║██║╚██╗██║
██║  ██║██║   ╚█████╗ ██████╗██║  ██║██║ ╚████║
╚═╝  ╚═╝╚═╝    ╚════╝ ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝`,

  // یک خط درباره‌ی انجمن (با افکت تایپ شدن نمایش داده می‌شود)
  tagline: "a student community exploring artificial intelligence — talks, workshops & hands-on builds.",

  // متن نوار عنوان پنجره (چپ / راست)
  titlebar: "ai_clan@web:~/association",
  titlebarRight: "bash — 80×24",

  /* ------------------------------------------------ welcome box --- */

  // بخش «کی هستیم و چیکار می‌کنیم».
  // هر آیتم = یک خط دستور (cmd) + یک پاراگراف (text).
  // داخل text می‌توانی از HTML ساده مثل <strong>...</strong> هم استفاده کنی.
  about: [
    {
      cmd: "> whoami",
      text: "we are <strong>ai_clan</strong>, a student association for artificial intelligence at the Allameh Tabataba'i University — a small clan of people who like teaching machines and helping each other level up.",
    },
    {
      cmd: "> cat mission.txt",
      text: "we run weekly talks, paper-reading circles, hands-on workshops and project nights. we share roadmaps, opportunities and everything we learn along the way.",
    },
    {
      cmd: "> open --members",
      text: "everyone is welcome: total beginners, the curious and the obsessed. no experience required — just show up.",
    },
  ],

  /* ------------------------------------------------ contact ------- */

  // راه‌های ارتباطی فوتر. label را کوتاه نگه دار تا زیر هم بنشینند.
  contacts: [
    { label: "email",    value: "amirali.firouzi@atu.ac.ir", href: "mailto:amirali.firouzi@atu.ac.ir" },
    { label: "telegram", value: "@Amiiiiiiiiiiraliii",          href: "https://t.me/Amiiiiiiiiiiraliii" },
    { label: "github",   value: "ai_clan",           href: "https://github.com/AmiraliFirouzi/ai-clan" },
    { label: "linkedin",   value: "ai_clan",           href: "https://www.linkedin.com/company/ai-clan" },
  ],
  joinNote: "everyone welcome — no experience required, just curiosity.",

  /* ------------------------------------------------ events -------- */

  // لیست ایونت‌ها — اضافه/کم کردن فقط با همین آرایه.
  // خودکار: ترتیب تاریخ، بج NEXT، شمارش معکوس، اسکرول و محو شدن.
  // date    : "YYYY-MM-DD"
  // time    : "HH:MM"  (24 ساعته، زمان شروع — برای شمارش معکوس)
  // title   : عنوان کوتاه روی نوار
  // summary : متنی که با زدن + باز می‌شود
  events: [
    {
      date: "2026-11-24",
      time: "12:00",
      title: "meet and great",
      summary: 'First session of <b>AI Clan</b>: <a href="https://www.linkedin.com/in/sobhan-dehghani/" target="_blank">Sobhan Dehghani</a> introduced the club, and <a href="https://www.linkedin.com/in/amirali-firouzi-2b714335a/" target="_blank"><b>Amirali Firouzi</b></a> presented the paper <a href="https://www.alphaxiv.org/abs/2610.31642" target="_blank"><b>A FIX FOR SOFTMAX AND CROSS-ENTROPY</b></a>. <a href="https://github.com/AmiraliFirouzi/ai-clan/tree/main/Event%20files/2026-11-24" target="_blank">Slides, notes & resources</a>',
    },
         {
      date: "2026-12-01",
      time: "12:00",
      title: "paper review",
      summary: '<b>Second session of AI Clan</b>: <a href="https://www.linkedin.com/in/hamidreza-farhadipour-897aba284/" target="_blank"><b>Hamidreza Farhadipour</b></a> presented the paper <a href="https://www.jmlr.org/papers/volume25/23-0446/23-0446.pdf" target="_blank"><b>Data Thinning for Convolution-Closed Distributions</b></a>. <a href="https://github.com/AmiraliFirouzi/ai-clan/tree/main/Event%20files/2026-12-1" target="_blank">Slides, notes &amp; resources</a>',
    }
  ],
};
