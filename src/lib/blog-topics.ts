/* ============================================================
   blog-topics — نقشهٔ خوشه‌ای وبلاگ (هاب‌های موضوعی)
   ------------------------------------------------------------
   هر مقالهٔ فارسی یک هاب اصلی دارد تا کاربر و خزنده از فهرست
   تخت ۸۲ مقاله به مسیر موضوعی برسد (SEO ساختاری + SXO).

   منبع چیدمان: «نقشه محتوایی و برنامه بازنویسی» (۱۰ هاب، دسامبر ۲۰۲۶)
   + تحقیق کلمات کلیدی. ترتیب slugs داخل هر هاب = مسیر خواندن
   پیشنهادی (از شناخت/علائم به تصمیم و هزینه).

   قاعده: هر اسلاگ فقط در یک هاب می‌آید (۸۲ = جمع ۱۰ هاب).
   مقالهٔ تازه‌ای که ایجنت روزانه منتشر می‌کند و در این جدول نیست
   با classifyTopic() بر اساس کلیدواژه‌های عنوان/اسلاگ به نزدیک‌ترین
   هاب می‌رود تا هیچ مقاله‌ای بی‌خوشه نماند.
   ============================================================ */

export interface BlogTopic {
  /** اسلاگ مسیر: /blog/topics/<slug> */
  slug: string;
  /** برچسب کوتاه برای چیپ‌های /blog و مسیر مقاله */
  label: string;
  /** H1 صفحهٔ هاب */
  h1: string;
  /** <title> هاب (بدون برند؛ برند در صفحه اضافه می‌شود) */
  title: string;
  /** meta description ۱۲۰–۱۶۰ کاراکتر */
  description: string;
  /** پاسخ مستقیم ابتدای هاب — ۴۰ تا ۶۰ کلمه (AEO) */
  intro: string;
  /** صفحهٔ خدمت مکمل (پل تبدیل) */
  landing: { href: string; label: string };
  /** اسلاگ مقاله‌ها به ترتیب مسیر خواندن */
  slugs: string[];
}

export const BLOG_TOPICS: BlogTopic[] = [
  {
    slug: "orthognathic-surgery",
    label: "جراحی اصلاحی فک",
    h1: "راهنمای جراحی اصلاحی فک و انواع آن",
    title: "جراحی اصلاحی فک؛ انواع و مقایسه روش‌ها",
    description:
      "از نشانه‌های نیاز به جراحی فک و سن مناسب تا جراحی فک بالا (لی فورت)، فک پایین (BSSO)، بایمکس و برنامه‌ریزی سه‌بعدی؛ راهنمای مقایسه روش‌های ارتوگناتیک.",
    intro:
      "جراحی اصلاحی فک (ارتوگناتیک) برای اصلاح ناهنجاری‌های اسکلتی فک انجام می‌شود، نه فقط زیبایی چهره. تصمیم درست بر اساس معاینه، رادیوگرافی و هماهنگی با ارتودنسی گرفته می‌شود و نوع عمل — تک‌فک یا دو فک — به محل مشکل بستگی دارد.",
    landing: { href: "/jaw-surgery", label: "صفحه جراحی فک (ارتوگناتیک)" },
    slugs: [
      "jaw-surgery-signs",
      "jaw-asymmetry",
      "jaw-surgery-age",
      "lefort-osteotomy-guide",
      "bsso-lower-jaw-surgery",
      "3d-jaw-surgery-simulation",
      "jaw-surgery-before-after",
      "jaw-surgery-statistics",
      "women-jaw-surgery",
      "jaw-surgery-nose-breathing",
      "sleep-apnea-mma-surgery",
    ],
  },
  {
    slug: "orthodontics-and-jaw",
    label: "ارتودنسی و جراحی فک",
    h1: "ارتودنسی در مسیر درمان ناهماهنگی فک",
    title: "ارتودنسی و جراحی فک؛ ترتیب درمان",
    description:
      "تفاوت ناهماهنگی دندانی و اسکلتی، ترتیب ارتودنسی قبل و بعد از جراحی فک، کلاس ۲ و ۳ اسکلتال و زمان ارزیابی کودکان — راهنمای تخصصی مسیر درمان.",
    intro:
      "خیلی از مشکلات بایت با ارتودنسی تنها قابل حل‌اند و فقط موارد اسکلتی به جراحی فک نیاز دارند. تشخیص این مرز کار معاینه است؛ در موارد نیازمند جراحی، ارتودنسی پیش از عمل و گاهی بعد از آن بخشی از طرح درمان است و ترتیب درست درمان نتیجه را تعیین می‌کند.",
    landing: { href: "/jaw-surgery", label: "صفحه جراحی فک و ارتوگناتیک" },
    slugs: [
      "jaw-surgery-orthodontics",
      "jaw-surgery-without-orthodontics",
      "skeletal-class-2-3",
      "kids-jaw-surgery",
      "mouth-protrusion",
      "gummy-smile-treatment",
    ],
  },
  {
    slug: "jaw-surgery-recovery",
    label: "مراقبت و نقاهت",
    h1: "راهنمای مراقبت و بهبودی بعد از جراحی فک",
    title: "مراقبت بعد از جراحی فک؛ تغذیه و علائم",
    description:
      "تقویم روزبه‌روز نقاهت بعد از جراحی فک: تغذیه، خواب، ورم و درد، بهداشت دهان، حرف زدن، بازگشت به کار و علائم هشداری که باید به پزشک گزارش شود.",
    intro:
      "بیشتر نتیجهٔ جراحی فک در دو تا چهار هفتهٔ اول با رعایت درست مراقبت ساخته می‌شود. تغذیهٔ مرحله‌ای، زاویهٔ خواب، کمپرس سرد و بهداشت دهان روند تورم و درد را قابل پیش‌بینی می‌کند؛ دستور اختصاصی پزشک بر هر راهنمای عمومی اولویت دارد.",
    landing: { href: "/surgery-care", label: "پروتکل مراقبت‌های قبل و بعد جراحی" },
    slugs: [
      "jaw-surgery-recovery-care",
      "jaw-surgery-patient-journey",
      "jaw-surgery-nutrition",
      "jaw-surgery-sleeping",
      "jaw-surgery-brushing-hygiene",
      "jaw-surgery-swelling-timeline",
      "jaw-surgery-pain",
      "jaw-surgery-complications",
      "jaw-surgery-return-to-work",
      "jaw-exercises-physio",
      "jaw-surgery-speaking",
    ],
  },
  {
    slug: "dental-implants",
    label: "ایمپلنت دندان",
    h1: "راهنمای ایمپلنت دندان و بازسازی استخوان",
    title: "ایمپلنت دندان؛ انواع، مراحل و مراقبت",
    description:
      "ایمپلنت دندان، ایمپلنت فوری و گایدشده، All-on-4، سینوس لیفت و ایمپلنت زایگوماتیک؛ انتخاب برند، شرایط دیابت و سالمندان، عمر ایمپلنت و عوارض و مراقبت آن.",
    intro:
      "ایمپلنت دندان جایگزین ثابت ریشهٔ دندان از دست‌رفته است و امروز حتی در استخوان کم‌تر هم با سینوس لیفت یا ایمپلنت زایگوماتیک قابل انجام است. موفقیت و عمر ایمپلنت به کیفیت استخوان، بیماری‌های زمینه‌ای مثل دیابت و به‌ویژه بهداشت و پیگیری بعد از درمان وابسته است.",
    landing: { href: "/dental-implant", label: "صفحه ایمپلنت دندان در تهران" },
    slugs: [
      "implant-vs-bridge",
      "best-implant-brands",
      "implant-diabetes",
      "implant-for-seniors",
      "immediate-implant-guide",
      "guided-implant-surgery",
      "full-mouth-implants",
      "all-on-4-implants-guide",
      "jaw-bone-loss",
      "sinus-lift-implant-guide",
      "zygomatic-implant-guide",
      "after-implant-care",
      "implant-lifespan",
      "dental-implant-complications",
    ],
  },
  {
    slug: "tmj-and-jaw-pain",
    label: "مفصل فک و درد فک",
    h1: "مفصل فک (TMJ)؛ درد، کلیک و قفل شدن فک",
    title: "درد مفصل فک (TMJ)؛ علت، کلیک و درمان",
    description:
      "درد مفصل فک، کلیک و قفل شدن فک، درد فک و گوش و دندان‌قروچه؛ علت‌ها، اسپلینت و فیزیوتراپی، آرتروسنتز و جراحی تعویض مفصل فک را بشناسید.",
    intro:
      "درد جلوی گوش هنگام جویدن، کلیک یا قفل شدن فک می‌تواند از اختلال مفصل یا عضلات فک باشد، اما معاینه برای تشخیص علت لازم است. کلیک بی‌درد به‌تنهایی معمولاً درمان نمی‌خواهد؛ درمان معمولاً با روش‌های محافظه‌کارانه مثل اسپلینت و فیزیوتراپی شروع می‌شود.",
    landing: { href: "/services", label: "فهرست خدمات تخصصی" },
    slugs: [
      "tmj-pain-treatment",
      "jaw-surgery-ear-pain",
      "jaw-locking",
      "bruxism-night-guard",
      "tmj-physiotherapy-exercises",
      "tmj-joint-prosthesis",
    ],
  },
  {
    slug: "facial-aesthetics",
    label: "زیبایی صورت و چانه",
    h1: "زیبایی صورت، چانه و خط فک",
    title: "چانه و زیبایی صورت؛ پروتز، فیلر و V-Line",
    description:
      "جنیوپلاستی و پروتز چانه، جراحی V-Line و زاویه فک، بوتاکس ماستر، فیلر فک، پروتز گونه و کانتورینگ صورت؛ مقایسه روش‌ها و انتخاب بر اساس معیارهای واقعی.",
    intro:
      "جراحی‌های زیبایی چانه و صورت برای اصلاح فرم، تناسب و تقارن انجام می‌شوند و انتخاب میان جنیوپلاستی، پروتز، فیلر یا بوتاکس به استخوان، بافت نرم و هدف نهایی هر فرد بستگی دارد. معاینه و آنالیز نیمرخ صورت مبنای انتخاب است؛ نتیجهٔ هر روش هم زمان‌بندی و محدودیت‌های خودش را دارد.",
    landing: { href: "/chin-surgery", label: "صفحه جراحی چانه و جنیوپلاستی" },
    slugs: [
      "facial-contouring",
      "profilometry-face-analysis",
      "chin-genderization",
      "cheek-implant-cost",
      "v-line-jaw-reduction",
      "jaw-botox-masseter",
      "jaw-filler-vs-surgery",
    ],
  },
  {
    slug: "eyelid-surgery",
    label: "جراحی پلک",
    h1: "جراحی پلک (بلفاروپلاستی) و مراقبت",
    title: "بلفاروپلاستی؛ انواع، هزینه و مراقبت پلک",
    description:
      "بلفاروپلاستی یا جراحی زیبایی پلک: تفاوت پلک بالا و پایین، شرایط کاندید، تفاوت با بوتاکس و فیلر، مراقبت بعد از عمل و عوامل مؤثر بر هزینه.",
    intro:
      "بلفاروپلاستی جراحی اصلاح پوست یا چربی اضافهٔ پلک است؛ در پلک بالا ممکن است پوست اضافه میدان دید را محدود کند و در پلک پایین هدف کاهش پف است. همهٔ موارد افتادگی با این عمل برطرف نمی‌شوند و اگر افتادگی از عضلهٔ بالابرنده یا خشکی چشم باشد، ارزیابی چشم‌پزشکی لازم است.",
    landing: { href: "/services", label: "فهرست خدمات تخصصی" },
    slugs: [
      "blepharoplasty-pillar",
      "blepharoplasty-upper-lower",
      "blepharoplasty-cost-1405",
      "blepharoplasty-aftercare",
    ],
  },
  {
    slug: "oral-maxillofacial-conditions",
    label: "بیماری‌ها و آسیب‌ها",
    h1: "بیماری‌ها، تومورها و آسیب‌های فک و صورت",
    title: "کیست، تومور و شکستگی فک؛ علائم و درمان",
    description:
      "کیست و تومور فک، علائم سرطان دهان و فک، شکستگی فک و صورت، شکاف لب و کام و دندان عقل نهفته؛ علائم هشدار، تشخیص و مسیر درمان تخصصی.",
    intro:
      "کیست، تومور و تومورهای خوش‌خیم فک اغلب ابتدا بی‌علامت‌اند و در تصویربرداری کشف می‌شوند، در حالی که شکستگی فک نیاز به ارزیابی فوری دارد. در هر ضایعهٔ بافت نرم یا استخوانی که التیام نمی‌یابد، معاینه و در صورت صلاحدید نمونه‌برداری، مسیر تشخیص قطعی است.",
    landing: { href: "/jaw-surgery", label: "صفحه جراحی فک و صورت" },
    slugs: [
      "jaw-cysts-tumors",
      "jaw-cancer-signs",
      "jaw-fracture-surgery",
      "fracture-diet-healing",
      "cleft-lip-palate-surgery",
      "wisdom-tooth-surgery-cost-1405",
    ],
  },
  {
    slug: "treatment-costs",
    label: "هزینه‌ها و بیمه",
    h1: "هزینه، بیمه و برنامه پرداخت درمان‌ها",
    title: "هزینه جراحی فک و ایمپلنت ۱۴۰۵ + بیمه",
    description:
      "جدول و تحلیل هزینه جراحی فک، بایمکس، جنیوپلاستی، لی فورت، ایمپلنت دندان و زایگوماتیک در ۱۴۰۵، هزینه بیهوشی، پوشش بیمه و پرداخت اقساطی.",
    intro:
      "هزینهٔ جراحی فک و ایمپلنت در ۱۴۰۵ به نوع عمل، برند پروتز و اقلام بسته (بیهوشی، بستری، ارتودنسی) بستگی دارد و تعرفه نهایی پس از معاینه اعلام می‌شود. بیمه تکمیلی بخشی از هزینهٔ درمانی را تحت شرایطی پوشش می‌دهد و برای مبالغ بالا، پرداخت مرحله‌ای قابل توافق است.",
    landing: { href: "/costs", label: "جدول تعرفه‌های مطب (۱۴۰۵)" },
    slugs: [
      "jaw-surgery-cost-1405",
      "bimax-surgery-cost-1405",
      "lefort-osteotomy-cost",
      "bsso-surgery-cost",
      "genioplasty-cost",
      "anesthesia-cost-jaw-surgery",
      "jaw-surgery-insurance",
      "dental-implant-cost-1405",
      "zygomatic-implant-cost-1405",
      "implant-installments",
      "implant-cost-trend",
    ],
  },
  {
    slug: "consultation-and-access",
    label: "انتخاب جراح و مشاوره",
    h1: "انتخاب جراح، مشاوره و سفر درمانی",
    title: "انتخاب جراح فک و مشاوره آنلاین",
    description:
      "معیارهای انتخاب جراح فک و صورت، تفاوت جراح فک و صورت با جراح پلاستیک، چک‌لیست مشاوره، مشاورهٔ آنلاین و راهنمای بیماران شهرستانی و خارجی.",
    intro:
      "برای انتخاب جراح فک و صورت به‌جای تکیه بر عنوان «بهترین»، بورد تخصصی، تجربهٔ جراح در موارد مشابه و شفافیت طرح درمان و هزینه را بررسی کنید. مشاورهٔ حضوری یا آنلاین با رادیوگرافی، چک‌لیست پرسش و انتظارات واقع‌بینانه از نتیجه پیش از تصمیم نهایی لازم است.",
    landing: { href: "/best-jaw-surgeon-tehran", label: "معرفی دکتر حامد کرمانی و مسیر مراجعه" },
    slugs: [
      "best-jaw-surgeon-tehran",
      "maxillofacial-vs-plastic-surgeon",
      "jaw-surgery-consultation-checklist",
      "online-jaw-consultation",
      "tehran-provincial-patients",
      "international-patients-faq",
    ],
  },
];

const TOPIC_SLUG_TO_TOPIC = new Map<string, string>();
for (const t of BLOG_TOPICS) {
  for (const s of t.slugs) TOPIC_SLUG_TO_TOPIC.set(s, t.slug);
}

export function getTopic(slug: string): BlogTopic | undefined {
  return BLOG_TOPICS.find((t) => t.slug === slug);
}

/* ترتیب قواعد مهم است: اول موضوع‌های پرتکرارِ جدید، آخر پیش‌فرض. */
const CLASSIFY_RULES: { topic: string; re: RegExp }[] = [
  { topic: "treatment-costs", re: /(هزینه|قیمت|تعرفه|بیمه|اقساط|بودجه|cost|price|installment)/ },
  { topic: "eyelid-surgery", re: /(بلفارو|پلک|blepharo|پتوز)/ },
  { topic: "tmj-and-jaw-pain", re: /(مفصل|tmj|tmd|قفل|کلیک|بروکسیسم|دندان ?قروچ|دندان ?قروقه|گوش|bruxism|lock)/ },
  { topic: "dental-implants", re: /(ایمپلنت|implant|سینوس|sinus|زایگومات|zygomat|all-on|استخوان فک|بازسازی استخوان)/ },
  { topic: "orthodontics-and-jaw", re: /(ارتودنسی|ارتوسرجری|orthodont|اسکلتال|class|پروتروژن|دهان جلو|لبخند لثه|gummy|کودک|نوجوان|kids)/ },
  { topic: "jaw-surgery-recovery", re: /(مراقبت|بعد از|نقاهت|روند بهبود|تورم|ورم|تغذیه|خواب|بهداشت|بازگشت به|ورزش|حرف زدن|recovery|after|pain|swelling|nutrition)/ },
  { topic: "facial-aesthetics", re: /(چانه|ژنیو|جنیو|genioplasty|زیبایی|کانتور|contour|گونه|cheek|v-line|زاویه فک|بوتاکس|فیلر|filler|پروفایل|profil)/ },
  { topic: "oral-maxillofacial-conditions", re: /(شکستگی|fracture|کیست|cyst|تومور|tumor|سرطان|cancer|شکاف|cleft|دندان عقل|عقل نهفته|wisdom|تروما|آسیب|بیماری)/ },
  { topic: "consultation-and-access", re: /(بهترین|best|مشاوره|consult|شهرستان|خارجی|بیماران|سفر|گردشگری)/ },
];

/**
 * هاب اصلی یک مقاله:
 * ۱) نگاشت دقیق ۸۲ مقالهٔ موجود؛ ۲) برای مقالهٔ تازه، طبقه‌بندی کلیدواژه‌ای.
 */
export function classifyTopic(slug: string, title = ""): BlogTopic {
  const mapped = TOPIC_SLUG_TO_TOPIC.get(slug);
  if (mapped) return getTopic(mapped)!;
  const hay = `${slug} ${title}`.toLowerCase();
  for (const r of CLASSIFY_RULES) {
    if (r.re.test(hay)) return getTopic(r.topic)!;
  }
  return BLOG_TOPICS[0];
}

export function topicHref(slug: string): string {
  return `/blog/topics/${slug}`;
}

/* تعداد کل اسلاگ‌های نگاشت‌شده (برای تست پوشش در scripts) */
export const TOTAL_TOPIC_SLUGS = TOPIC_SLUG_TO_TOPIC.size;
