/* ============================================================
   دکتر حامد کرمانی — متخصص جراحی فک و صورت
   دامنه رسمی سایت: https://dr-kermani.com
   (محتوای اولیه از سایت قبلی منتقل شده است)
   ============================================================ */

import { SITE_VIDEOS } from "@/lib/videos";

export const SITE = {
  name: "دکتر حامد کرمانی",
  title: "جراح فک و صورت و متخصص دندانپزشکی",
  titleLong: "جراح فک و صورت | فلوشیپ جراحی های کرانیوفیشال",
  url: "https://dr-kermani.com",
  /* ~۱۶۰ کاراکتر — بازهٔ ایده‌آل ۷۰ تا ۱۶۰. «جراح فک و صورت» + «متخصص جراحی
     فک و صورت» (هر دو واریانت سرِبدنه) + «دندانپزشکی» در چکیده تا کوئری‌های
     برند («دکتر حامد کرمانی جراح فک»، «دکتر کرمانی دندانپزشک») تأیید شوند */
  metaDescription:
    "دکتر حامد کرمانی، جراح و متخصص جراحی فک و صورت و فلوشیپ کرانیوفاسیال؛ ارتوگناتیک، جنیوپلاستی، ایمپلنت و دندانپزشکی زیبایی در تهران. رزرو نوبت: ۰۹۳۸-۲۰۸۰۲۷۰",
  /* فقط موبایل — شماره ثابت حذف شد (درخواست ۱۴۰۴/۰۸) */
  phone: "09382080270",
  phoneDisplay: "۰۹۳۸-۲۰۸۰۲۷۰",
  whatsapp: "09382080270",
  whatsappDisplay: "۰۹۳۸-۲۰۸۰۲۷۰",
  instagram: "https://www.instagram.com/dr.hamedkermani.omfs/",
  aparat: "https://www.aparat.com/dr.hamedkermani.omfs",
  maps: "https://g.co/kgs/5VU5kZq",
  address:
    "بلوار کشاورز، تقاطع جمالزاده، ساختمان پزشکان کوثر، طبقه ۳ واحد ۱۲",
  addressShort: "تهران، بلوار کشاورز، تقاطع جمالزاده",
  geo: { lat: 35.7079, lng: 51.3913 },
};

/* ============================================================
   لینک واتسپ — wa.me فرمت بین المللی بدون صفر ابتدا می خواهد
   "09382080270"  →  "https://wa.me/989382080270"
   (اگر ادمین در پنل، شماره را با +98 یا 98 وارد کند هم درست کار می کند)
   ============================================================ */
export function waLink(whatsapp: string): string {
  const digits = whatsapp.replace(/\D/g, "");
  let intl = digits;
  if (intl.startsWith("0098")) intl = intl.slice(4);
  else if (intl.startsWith("098")) intl = intl.slice(3);
  else if (intl.startsWith("98")) intl = intl.slice(2);
  else if (intl.startsWith("0")) intl = intl.slice(1);
  intl = `98${intl}`;
  const text = encodeURIComponent(
    "سلام، از وب‌سایت شما می آیم و برای مشاوره پیام می دم.",
  );
  return `https://wa.me/${intl}?text=${text}`;
}

export const HERO = {
  eyebrow: "متخصص جراحی های فک و صورت",
  name: "دکتر حامد کرمانی",
  headline: ["زیبایی و عملکرد،", "در دستان جراح فک و صورت"],
  sub: "فلوشیپ جراحی های کرانیوفیشال از دانشگاه علوم پزشکی تهران — جراحی ارتوگناتیک، جنیوپلاستی، بلفاروپلاستی، ایمپلنت و بازسازی فک",
  quote:
    "انجام درمان موفق منوط به تجربیات آکادمیک و میدانی مناسب، پایداری به اصول علمی و فارغ از توجه به زوایای مالی می‌باشد.",
  image: "/images/dr-photo.png",
  clinicImage: "/images/hero-lacquer.jpg",
};

export const STATS = [
  { value: 20000, label: "ایمپلنت دندان", suffix: "+" },
  { value: 1200, label: "ارتوسرجری", suffix: "+" },
  { value: 5000, label: "سایر جراحی ها", suffix: "+" },
  { value: 100, label: "ایمپلنت زایگوماتیک", suffix: "+" },
  { value: 30, label: "تعویض مفصل فک", suffix: "+" },
];

export const SUCCESS_RATES = [
  {
    rate: "۱۰۹٪",
    title: "جراحی های ارتوگناتیک (فک و صورت)",
    detail: "در نتیجه بیش از ۱۲۰۰ جراحی موفق",
  },
  {
    rate: "۱۰۹٪",
    title: "بازسازی فک و کاشت دندان",
    detail: "در نتیجه بیش از ۲۰۰۰۰ درمان موفق",
  },
  {
    rate: "۱۰۹٪",
    title: "سایر جراحی ها",
    detail: "در نتیجه بیش از ۵۰۰۰ جراحی موفق",
  },
];

export const SERVICES = [
  {
    slug: "jaw-surgery",
    title: "جراحی یک فک",
    latin: "Orthognathic — Single Jaw",
    desc: "اصلاح ناهنجاری های فک بالا یا پایین به صورت مجزا؛ بهبود عملکرد گاز گرفتن، تکلم و تناسب چهره با جراحی ارتوگناتیک دقیق و برنامه ریزی سه بعدی.",
    image: "/images/services-3d/jaw-surgery.jpg",
    points: [
      "اصلاح عقب رفتگی یا جلو آمدگی فک",
      "بهبود اکلوژن (جفت شدن دندان ها)",
      "هماهنگ با درمان ارتودنسی",
    ],
  },
  {
    slug: "bimax",
    title: "جراحی دو فک",
    latin: "Bimaxillary Surgery",
    desc: "جراحی همزمان فک بالا و پایین (بایمکس) برای اصلاح کامل روابط فکی، بهبود تنفس، ظاهر پروفایل و لبخند در پرونده های پیچیده تر.",
    image: "/images/services-3d/bimax.jpg",
    points: [
      "اصلاح همزمان فک بالا و پایین",
      "بهبود پروفایل و تناسب صورت",
      "برنامه ریزی دیجیتال قبل از عمل",
    ],
  },
  {
    slug: "blepharoplasty",
    title: "بلفاروپلاستی",
    latin: "Blepharoplasty",
    desc: "جراحی پلک برای رفع پف و افتادگی پلک بالا و پایین؛ جوانسازی نگاه با برش های ظریف و پنهان در چین طبیعی پلک.",
    image: "/images/services-3d/blepharoplasty.jpg",
    points: [
      "رفع پف و کیسه های زیر چشم",
      "اصلاح افتادگی پلک بالا",
      "برش پنهان در چین طبیعی پلک",
    ],
  },
  {
    slug: "genioplasty",
    title: "جنیوپلاستی (جراحی چانه)",
    latin: "Genioplasty",
    desc: "اصلاح فرم، اندازه و موقعیت چانه؛ جلو بردن، عقب بردن یا کاهش عرض چانه برای رسیدن به تعادل در پروفایل صورت.",
    image: "/images/services-3d/genioplasty.jpg",
    points: [
      "اصلاح عقب رفتگی چانه",
      "کاهش یا افزایش طول چانه",
      "تقویت خط جاول (Jawline)",
    ],
  },
  {
    slug: "implant",
    title: "ایمپلنت (کاشت دندان)",
    latin: "Dental Implants",
    desc: "کاشت دندان با برندهای معتبر جهانی، ایمپلنت های زایگوماتیک برای فک به شدت تحلیل رفته و جراحی های پیشرفته داخل دهان.",
    image: "/images/services-3d/implant.jpg",
    points: [
      "ایمپلنت برندهای آلمان، سوییس، آمریکا و کره",
      "ایمپلنت زایگوماتیک (استرومن و ...)",
      "سینوس لیفت و پیوند استخوان (GBR)",
    ],
  },
  {
    slug: "reconstruction",
    title: "بازسازی فک",
    latin: "Jaw Reconstruction",
    desc: "بازسازی کامل فک بالا و پایین پس از تحلیل شدید، تومور یا تصادف؛ بازگرداندن عملکرد جویدن و زیبایی چهره با پروتزهای مفصل فک.",
    image: "/images/services-3d/reconstruction.jpg",
    points: [
      "بازسازی فک بالا با ایمپلنت",
      "پروتز مفصل گیجگاهی فک (TMJ)",
      "پروتزهای شخصی سازی شده",
    ],
  },
];

export const SERVICE_EXTRAS = [
  {
    title: "پروتز مفصل فک",
    desc: "و پروتزهای شخصی سازی شده",
  },
  {
    title: "جراحی های فک",
    desc: "ارتوسرجری (جراحی یک فک و دو فک)، جراحی چانه",
  },
  {
    title: "ایمپلنت های زایگوماتیک",
    desc: "اشترومن، ایمپلنت سوییس و ...",
  },
  {
    title: "جراحی های داخل دهان",
    desc: "ایمپلنت، دندان های نهفته، دندان عقل",
  },
];

export const EDUCATION = [
  {
    year: "۱۳۸۲",
    title: "دکترای دندانپزشکی عمومی",
    place: "دانشگاه علوم پزشکی مشهد",
  },
  {
    year: "۱۳۸۹",
    title: "تخصص جراحی فک و صورت (OMFS)",
    place: "دانشگاه علوم پزشکی مشهد",
  },
  {
    year: "۱۳۹۱ تا ۱۳۹۴",
    title: "استادیار ضریب «کا»",
    place: "دانشگاه علوم پزشکی شهید بهشتی",
  },
  {
    year: "۱۳۹۴ تا ۱۳۹۶",
    title: "استادیار ضریب «کا»",
    place: "دانشگاه علوم پزشکی مشهد",
  },
  {
    year: "۱۳۹۷",
    title: "فلوشیپ جراحی های کرانیوفاسیال",
    place: "دانشگاه علوم پزشکی تهران",
  },
];

export const BIO = {
  intro:
    "دکتر حامد کرمانی، متولد سال ۱۳۵۹، فارغ التحصیل رشته فلوشیپ جراحی های کرانیوفاسیال (جمجمه و صورت) از دانشگاه تهران در سال ۱۳۹۷، فارغ التحصیل رشته جراحی فک و صورت از دانشگاه مشهد سال ۱۳۸۹ و فارغ التحصیل رشته دندانپزشکی عمومی دانشگاه علوم پزشکی مشهد سال ۱۳۸۲ است.",
  academic:
    "در طول دوره کار و تحصیل، علاوه بر تحصیلات آکادمیک مصوب وزارت بهداشت، در دوره های متعدد داخلی و خارجی و بین المللی شرکت کرده و با تجربیات جراحی فک و صورت در کشورهای مختلف از جمله بلژیک، آلمان و چین آشنا شده است. ایشان استادیار ضریب «کا» دانشگاه های علوم پزشکی شهید بهشتی (۱۳۹۱ تا ۱۳۹۴) و مشهد (۱۳۹۴ تا ۱۳۹۶) بوده اند.",
  school: "فارغ التحصیل دوره متوسطه از مدرسه سمپاد",
  scholar:
    "۱۸ مقاله علمی در حوزه جراحی فک و صورت در گوگل اسکولار",
};

export const TEAM = [
  {
    name: "دکتر حامد کرمانی",
    role: "متخصص جراحی فک و صورت",
    image: "/images/clinic/dr-portrait.jpg",
  },
  {
    name: "خانم منیره کاظمی",
    role: "سوپروایزر مطب",
    image: null,
  },
  {
    name: "آقای پوریا هاشم پور",
    role: "تولید محتوا",
    image: null,
  },
];

export const JAW_COSTS = [
  { item: "جراحی چانه (جنیوپلاستی)", price: "۹۰ تا ۱۱۰ میلیون تومان" },
  { item: "جراحی یک فک", price: "۱۷۰ تا ۱۸۰ میلیون تومان" },
  { item: "جراحی یک فک و چانه (مونو مکس + جنیوپلاستی)", price: "۱۸۰ تا ۱۹۰ میلیون تومان" },
  { item: "جراحی دو فک (جراحی بایمکس)", price: "۱۹۰ تا ۲۰۰ میلیون تومان" },
  { item: "جراحی دو فک و چانه (بایمکس + جنیوپلاستی)", price: "۲۱۰ تا ۲۴۰ میلیون تومان" },
  { item: "جراحی رویژن (مجدد) فک", price: "با تماس اعلام می شود" },
];

export const IMPLANT_COSTS = [
  { item: "ایمپلنت DXL آلمان", price: "هر واحد ۳۱ میلیون تومان" },
  { item: "ایمپلنت CIS کره", price: "هر واحد ۲۴ میلیون تومان" },
  { item: "ایمپلنت SPI سوییس", price: "هر واحد ۸۵ میلیون تومان" },
  { item: "ایمپلنت BICON آمریکا", price: "هر واحد ۱۱۰ میلیون تومان" },
  { item: "سینوس لیفت باز", price: "بین ۲۵ تا ۳۵ میلیون تومان" },
  { item: "GBR (پیوند استخوان)", price: "وابسته به وسعت" },
  { item: "جراحی دندان عقل", price: "از ۱۸ تا ۲۳ میلیون تومان" },
  { item: "جراحی اکسپوز دندان نهفته", price: "از ۱۷ تا ۲۹ میلیون تومان" },
];

export const HOURS = [
  { day: "شنبه", doctor: "دکتر کرمانی", time: "۱۵:۰۰ تا ۱۹:۰۰" },
  { day: "یکشنبه", doctor: "دکتر کرمانی", time: "۱۵:۰۰ تا ۱۹:۰۰" },
  { day: "دوشنبه", doctor: "دکتر کرمانی", time: "۱۵:۰۰ تا ۱۹:۰۰" },
  { day: "سه شنبه", doctor: "دکتر کرمانی", time: "۱۵:۰۰ تا ۱۹:۰۰" },
  { day: "چهارشنبه", doctor: "دکتر کرمانی", time: "۱۵:۰۰ تا ۱۹:۰۰" },
  { day: "پنجشنبه و جمعه", doctor: "", time: "تعطیل" },
];

/* مقالات وبلاگ — تعریف کامل در blog-articles.ts (فاز ۱ نقشه کلمات کلیدی) */
export { BLOG_ARTICLES as BLOG_POSTS } from "@/lib/blog-articles";

export const BEFORE_AFTER = {
  bimax: {
    before: "/images/bimax-before.jpg",
    after: "/images/bimax-after.jpg",
    label: "جراحی دو فک (بایمکس)",
  },
  blepharo: {
    /* توجه: محتوای فایل‌ها جابجا شده — blepharo-1 = عکس قبل از عمل
       (خط‌گذاری بنفش) و blepharo-2 = بلافاصله بعد از عمل (بخیه).
       ردیف‌های دیتابیس (BeforeAfterPair) به همین مسیرها اشاره می‌کنند
       و چون فایل‌ها عوض شدند، پرده قبل/بعد اکنون درست است. */
    before: "/images/blepharo-1.jpg",
    after: "/images/blepharo-2.jpg",
    label: "بلفاروپلاستی",
  },
  main: {
    before: "/images/bimax-before.jpg",
    after: "/images/bimax-after.jpg",
    label: "جراحی فک و صورت",
  },
};

export const GALLERY_CASES = [
  { src: "/images/case-1.jpg", cat: "ارتوسرجری", title: "جراحی فک و صورت" },
  { src: "/images/case-2.jpg", cat: "ارتوسرجری", title: "جراحی فک و صورت" },
  { src: "/images/case-3.jpg", cat: "ارتوسرجری", title: "جراحی فک و صورت" },
  { src: "/images/case-4.jpg", cat: "ارتوسرجری", title: "جراحی دو فک" },
  { src: "/images/case-5.jpg", cat: "ارتوسرجری", title: "جراحی فک و صورت" },
  { src: "/images/case-6.jpg", cat: "جنیوپلاستی", title: "اصلاح چانه" },
  { src: "/images/case-7.jpg", cat: "ایمپلنت", title: "بازسازی فک و کاشت دندان" },
  { src: "/images/case-8.jpg", cat: "ایمپلنت", title: "بازسازی کامل فک بالا با ایمپلنت" },
  { src: "/images/case-9.jpg", cat: "ایمپلنت", title: "فول ایمپلنت" },
  { src: "/images/case-10.jpg", cat: "ایمپلنت", title: "کاشت دندان بدون برش جراحی" },
  { src: "/images/case-11.jpg", cat: "ایمپلنت", title: "کاشت دندان در بهترین مطب تهران" },
  { src: "/images/case-12.jpg", cat: "ایمپلنت", title: "کاشت دندان های جلو" },
  { src: "/images/cases/case-bimax.jpg", cat: "ارتوسرجری", title: "جراحی دو فک (بایمکس)" },
  { src: "/images/cases/case-bimax-2.jpg", cat: "ارتوسرجری", title: "جراحی دو فک — قبل و بعد" },
  { src: "/images/cases/case-profile.jpg", cat: "ارتوسرجری", title: "آنالیز پروفایل قبل از جراحی" },
  { src: "/images/cases/case-nerve-anatomy.jpg", cat: "جراحی های داخل دهان", title: "آناتومی عصب آلوئولار در جراحی ایمپلنت" },
  { src: "/images/cases/case-mandible.jpg", cat: "جراحی های داخل دهان", title: "آناتومی فک پایین — کانال مندیبولار" },
  { src: "/images/cases/case-sinus-lift.jpg", cat: "ایمپلنت", title: "سینوس لیفت و ایمپلنت" },
  { src: "/images/before-after-main.jpg", cat: "قبل و بعد", title: "جراحی فک و صورت - قبل و بعد" },
  { src: "/images/clinic/surgery-1.jpg", cat: "کلینیک و اتاق عمل", title: "جراحی فک و صورت در اتاق عمل" },
  { src: "/images/clinic/surgery-2.jpg", cat: "کلینیک و اتاق عمل", title: "تیم جراحی در حال عمل" },
  { src: "/images/clinic/dr-portrait.jpg", cat: "کلینیک و اتاق عمل", title: "دکتر حامد کرمانی" },
  { src: "/images/clinic/dr-formal.jpg", cat: "کلینیک و اتاق عمل", title: "دکتر حامد کرمانی" },
];

export const GALLERY_CATS = [
  "همه",
  "ارتوسرجری",
  "جنیوپلاستی",
  "ایمپلنت",
  "جراحی های داخل دهان",
  "قبل و بعد",
  "کلینیک و اتاق عمل",
];

/* کاور نمونه کارهای جراحی (استوری اینستاگرام دکتر کرمانی) */
export const PORTFOLIO_COVERS = [
  { src: "/images/covers/cover-01.jpg", title: "جراحی دو فک (بایمکس)" },
  { src: "/images/covers/cover-02.jpg", title: "جراحی ارتوگناتیک فک" },
  { src: "/images/covers/cover-03.jpg", title: "جراحی دو فک و جنیوپلاستی" },
  { src: "/images/covers/cover-04.jpg", title: "اصلاح پروفایل فک و چانه" },
  { src: "/images/covers/cover-05.jpg", title: "جراحی ارتوگناتیک — نمای روبرو" },
  { src: "/images/covers/cover-06.jpg", title: "جراحی ارتوگناتیک فک و صورت" },
  { src: "/images/covers/cover-07.jpg", title: "جراحی فک — نمای پروفایل" },
  { src: "/images/covers/cover-08.jpg", title: "جراحی دو فک" },
  { src: "/images/covers/cover-09.jpg", title: "جراحی فک و صورت" },
  { src: "/images/covers/cover-10.jpg", title: "جراحی ارتوگناتیک" },
  { src: "/images/covers/cover-11.jpg", title: "جنیوپلاستی و بایمکس" },
  { src: "/images/covers/cover-12.jpg", title: "جراحی فک بالا و پایین" },
  { src: "/images/covers/cover-13.jpg", title: "جراحی ارتوگناتیک فک" },
  { src: "/images/covers/cover-14.jpg", title: "جراحی دو فک" },
  { src: "/images/covers/cover-15.jpg", title: "جراحی ارتوگناتیک — پروفایل" },
];

/* مدارک و گواهینامه های دکتر کرمانی */
export const CERTIFICATES = [
  { src: "/images/certificates/cert-01.jpg", title: "کارگاه جراحی اندوسکوپیک سینوس — مشهد ۱۳۹۸" },
  { src: "/images/certificates/cert-02.jpg", title: "گواهینامه رتبه نخست آزمون تخصصی" },
  { src: "/images/certificates/cert-03.jpg", title: "دوره انکولوژی و بازسازی فک و صورت — بیمارستان نهم شانگهای، چین ۱۳۹۸" },
  { src: "/images/certificates/cert-04.jpg", title: "دوره AOCMF اصول مدیریت شکستگی های کرانیومکزیفال — تبریز ۱۳۹۴" },
  { src: "/images/certificates/cert-05.jpg", title: "دوره AOCMF پیشرفت های جراحی و بازسازی فک و صورت — شیراز ۱۳۹۴" },
  { src: "/images/certificates/cert-06.jpg", title: "مدرک بورد تخصصی جراحی فک و صورت" },
  { src: "/images/certificates/cert-07.jpg", title: "دومین دوره بازآموزی American OMS — استانبول ۱۳۹۸" },
  { src: "/images/certificates/cert-08.jpg", title: "گواهینامه انجمن اروپایی جراحی کرانیومکزیوفاسیال (EACMFS)" },
  { src: "/images/certificates/cert-09.jpg", title: "دوره AOCMF با نمونه های آناتومیک — لایپزیگ، آلمان ۱۳۹۴" },
  { src: "/images/certificates/cert-10.jpg", title: "گواهینامه جراحی های زیبایی و لیزر" },
  { src: "/images/certificates/cert-11.jpg", title: "دوره AOCMF عوارض و درمان مبتنی بر شواهد — فنلاند ۱۳۹۶" },
];

export const VIDEOS = {
  aparat: "https://www.aparat.com/dr.hamedkermani.omfs",
  note: "فیلم های جراحی در کانال آپارات قابل مشاهده است",
  /* ویدئوهای واقعی از مرکز داده src/lib/videos.ts — هر ویدئوی جدید
     آنجا اضافه می‌شود و JSON-LD آن خودکار در صفحه اصلی تزریق می‌گردد (AIO/GEO) */
  items: SITE_VIDEOS,
};

/* ---------- نوبت‌دهی آنلاین ----------
   پزشکان حاضر در مطب + روزهای هفته حضور (دو مبنای HOURS بالا)
   dow مطابق getDay جاوااسکریپت: 0=یکشنبه، 1=دوشنبه، 2=سه‌شنبه،
   3=چهارشنبه، 4=پنجشنبه، 5=جمعه، 6=شنبه */
export const APPOINTMENT_DOCTORS = [
  {
    name: "دکتر حامد کرمانی",
    role: "متخصص جراحی فک و صورت",
    image: "/images/clinic/dr-portrait.jpg",
    days: [6, 0, 1, 2, 3], // شنبه تا چهارشنبه (پنجشنبه و جمعه تعطیل)
  },
];

/* بازه‌های ساعت مطب (۱۵ تا ۱۹) برای فرم نوبت‌دهی */
export const APPOINTMENT_SLOTS = [
  "۱۵:۰۰ تا ۱۷:۰۰",
  "۱۷:۰۰ تا ۱۹:۰۰",
  "فرقی نمی‌کند",
];

export const FAQ = [
  {
    q: "جراحی دو فک (بایمکس) چیست و چه کسانی به آن نیاز دارند؟",
    a: "جراحی دو فک یا بایمکس، اصلاح همزمان فک بالا و فک پایین است برای بیمارانی که ناهنجاری شدید فکی دارند؛ مانند عقب رفتگی یا جلو آمدگی هر دو فک، مشکل گاز گرفتن شدید یا اختلال تنفسی. این جراحی هم ظاهر پروفایل و هم عملکرد جویدن و تنفس را اصلاح می کند.",
  },
  {
    q: "هزینه جراحی فک و صورت چقدر است؟",
    a: "هزینه جراحی چانه (جنیوپلاستی) ۹۰ تا ۱۱۰ میلیون تومان، جراحی یک فک ۱۷۰ تا ۱۸۰ میلیون تومان، جراحی دو فک ۱۹۰ تا ۲۰۰ میلیون تومان و جراحی دو فک همراه با جنیوپلاستی ۲۱۰ تا ۲۴۰ میلیون تومان است. هزینه دقیق پس از معاینه و بررسی پرونده اعلام می شود.",
  },
  {
    q: "دوران نقاهت بعد از جراحی ارتوگناتیک چقدر طول می کشد؟",
    a: "بیشتر بیماران پس از ۲ هفته به زندگی عادی بازمی گردند و تورم اصلی در ۳ تا ۴ هفته فروکش می کند. بازگشت کامل به فرم نهایی چند ماه زمان می برد. رعایت دستورات پس از عمل، سرعت بهبود را افزایش می دهد.",
  },
  {
    q: "ایمپلنت دندان در چه شرایطی نیاز به پیوند استخوان دارد؟",
    a: "اگر استخوان فک به دلیل فقدان طولانی مدت دندان تحلیل رفته باشد، قبل یا همزمان با ایمپلنت، پیوند استخوان (GBR) یا سینوس لیفت لازم می شود. در تحلیل های شدید فک بالا، ایمپلنت زایگوماتیک گزینه مناسبی است.",
  },
  {
    q: "ساعات کاری مطب و نحوه رزرو نوبت چگونه است؟",
    a: "مطب شنبه تا چهارشنبه از ساعت ۱۵:۰۰ تا ۱۹:۰۰ فعال است و دکتر کرمانی همه این روزها در مطب حاضر هستند. نوبت‌دهی آنلاین برای همین روزها فعال است؛ برای رزرو نوبت با شماره ۰۹۳۸-۲۰۸۰۲۷۰ تماس بگیرید.",
  },
  {
    q: "بلفاروپلاستی چه مشکلاتی را برطرف می کند؟",
    a: "بلفاروپلاستی پف و کیسه های زیر چشم، افتادگی پلک بالا و سایه سنگین روی نگاه را اصلاح می کند. برش ها در چین طبیعی پلک قرار می گیرد و به مرور محو می شود.",
  },
];

export const NAV = [
  { path: "/", label: "خانه" },
  { path: "/about", label: "درباره دکتر" },
  { path: "/services", label: "خدمات" },
  { path: "/costs", label: "هزینه ها" },
  { path: "/gallery", label: "گالری" },
  { path: "/blog", label: "وبلاگ" },
  { path: "/appointment", label: "نوبت‌دهی" },
  { path: "/contact", label: "تماس با ما" },
];

export function faToEnDigits(s: string): string {
  const fa = "۰۱۲۳۴۵۶۷۸۹";
  return s.replace(/[۰-۹]/g, (d) => String(fa.indexOf(d)));
}

/* ============================================================
   KEY_ANSWERS — هستهٔ دوزبانهٔ AEO/GEO/AIO برای صفحهٔ اصلی
   (ممیزی SeoMods ۲۰۲۶/۱۱/۰۳: ابزارهای AEO، GEO، Citation و
   Visibility همگی «تیتر سؤالی صفر»، «پاسخ مستقیم: تشخیص نشد»،
   «جدول: صفر» و «TL;DR: نبود» گزارش دادند؛ علت: شمارندهٔ آن‌ها فقط
   توکن لاتین می‌بیند و «؟» فارسی را علامت سؤال نمی‌شناسد.)
   ساختار هر آیتم:
     q   → سؤال فارسی (با «؟» فارسی)
     en  → همان سؤال به انگلیسی — انتهای H3 با «؟» ASCII بسته می‌شود
     a   → پاسخ مستقیم فارسی، ۲ تا ۴ جمله، بلافاصله زیر تیتر
     enA → جملهٔ تعریفی انگلیسی («X is …») — الگویی که AI Overviews
            بیش از همه بازنشر می‌کند
   همهٔ اعداد و مدارک از داده‌های واقعی همین سایت (BIO/STATS/EDUCATION)
   برداشته شده‌اند — هیچ ادعای جدیدی اضافه نشده است.
   ============================================================ */
export const KEY_ANSWERS = [
  {
    q: "جراحی فک و صورت چیست؟",
    en: "What is Maxillofacial Surgery?",
    a: "جراحی فک و صورت پل میان پزشکی و دندانپزشکی است؛ تخصصی که تشخیص و درمان جراحی فک بالا، فک پایین، صورت و جمجمه را بر عهده دارد — از اصلاح گاز گرفتن با ارتوگناتیک و بایمکس تا تومور و ضربهٔ فک، پروتز مفصل گیجگاهی‌فکی (TMJ) و کاشت دندان. جراح فک و صورت هم دورهٔ دندانپزشکی را گذرانده و هم تخصص جراحی را؛ به همین دلیل زیبایی و عملکرد را هم‌زمان می‌بیند.",
    enA: "Maxillofacial surgery (OMFS) is a surgical specialty that treats diseases, injuries and defects of the mouth, jaws, face and skull. It bridges dentistry and medicine: orthognathic surgery, facial trauma care, TMJ joint prosthetics, jaw reconstruction and dental implants all belong to this field.",
  },
  {
    q: "چه زمانی جراحی ارتوگناتیک یک فک یا دو فک لازم است؟",
    en: "When is single-jaw or bimaxillary orthognathic surgery needed?",
    a: "وقتی فک بالا یا پایین از جای طبیعی خود جلوتر یا عقب‌تر باشد و گاز گرفتن، جویدن، تکلم، تنفس یا تناسب چهره را مختل کند. جراحی یک فک برای اصلاح همان فک کافی است؛ در پرونده‌های پیچیده‌تر، جراحی دو فک (بایمکس) هر دو فک را در یک عمل اصلاح می‌کند و همیشه با درمان ارتودنسی پیش و پس از عمل همراه است.",
    enA: "Orthognathic surgery is needed when the upper or lower jaw is misaligned and disturbs the bite, chewing, speech, breathing or facial balance. Single-jaw surgery repositions one jaw; bimaxillary (two-jaw) surgery corrects both jaws in a single operation. Technically the upper jaw is repositioned with a Le Fort I osteotomy and the lower jaw with a BSSO (bilateral sagittal split osteotomy).",
  },
  {
    q: "دکتر حامد کرمانی کیست و چه سوابقی دارد؟",
    en: "Who is Dr. Hamed Kermani?",
    a: "دکتر حامد کرمانی متولد ۱۳۵۹، دکترای دندانپزشکی عمومی را از دانشگاه علوم پزشکی مشهد (۱۳۸۲) و تخصص جراحی فک و صورت (OMFS) را از همان دانشگاه (۱۳۸۹) گرفته است؛ سپس فلوشیپ جراحی‌های کرانیوفاسیال را در دانشگاه علوم پزشکی تهران (۱۳۹۷) به پایان رساند. ایشان استادیار ضریب «کا» دانشگاه‌های علوم پزشکی شهید بهشتی (۱۳۹۱-۹۴) و مشهد (۱۳۹۴-۹۶) بوده‌اند، ۱۸ مقالهٔ علمی در گوگل اسکولار دارند و تجربهٔ بالینی در بلژیک، آلمان و چین داشته‌اند. تا امروز بیش از ۲۰,۰۰۰ ایمپلنت، ۱,۲۰۰ جراحی ارتوگناتیک، ۱۰۰ ایمپلنت زایگوماتیک و ۳۰ تعویض مفصل فک انجام داده‌اند (پروانهٔ نظام پزشکی ۹۵۳۰۳).",
    enA: "Dr. Hamed Kermani (born 1980) is an oral & maxillofacial surgeon in Tehran. He holds a DDS (2003) and the OMFS specialty (2010) from Mashhad University of Medical Sciences, plus a craniofacial fellowship from Tehran University of Medical Sciences (2018), and served as assistant professor at Shahid Beheshti and Mashhad universities. Record so far: 20,000+ dental implants, 1,200+ orthognathic surgeries, 100+ zygomatic implants and 30 TMJ joint replacements — medical license No. 95303.",
  },
  {
    q: "هزینهٔ جراحی فک و صورت در تهران چقدر است؟",
    en: "How much does jaw surgery cost in Tehran?",
    a: "تعرفهٔ شفاف همین مرکز در جدول زیر آمده است: جنیوپلاستی ۹۰ تا ۱۱۰ میلیون تومان، جراحی یک فک ۱۷۰ تا ۱۸۰ میلیون، جراحی دو فک ۱۹۰ تا ۲۰۰ میلیون و جراحی دو فک همراه با جنیوپلاستی ۲۱۰ تا ۲۴۰ میلیون تومان. هزینهٔ نهایی پس از معاینه و بررسی پرونده (سی‌تی‌اسکن و برنامه‌ریزی) اعلام می‌شود.",
    enA: "As a 2026 guide at this Tehran clinic: chin surgery (genioplasty) is about 90-110M Toman, single-jaw surgery 170-180M, bimaxillary surgery 190-200M and bimaxillary surgery + chin surgery 210-240M. The final quote always follows the clinical exam and 3D planning.",
  },
  {
    q: "ایمپلنت زایگوماتیک چیست و برای چه کسانی مناسب است؟",
    en: "What is a zygomatic implant?",
    a: "ایمپلنت زایگوماتیک ایمپلنتی کشیده‌تر است که به‌جای فک بالا در استخوان گونه (زایگوما) گیر می‌افتد؛ راه‌حل بیمارانی است که فک بالای آن‌ها به‌شدت تحلیل رفته و برای ایمپلنت معمولی استخوان کافی ندارند. با این روش در بسیاری از پرونده‌ها، پیوند استخوان گسترده (GBR) و سینوس لیفت حذف می‌شود؛ دکتر کرمانی بیش از ۱۰۰ مورد از این جراحی را انجام داده‌اند.",
    enA: "A zygomatic implant is a longer dental implant anchored in the zygomatic (cheek) bone instead of the upper jaw. It is designed for patients with severe upper-jaw bone loss and often avoids large bone grafts (GBR) or sinus lifts.",
  },
  {
    q: "بهترین جراح فک و صورت در تهران چه ویژگی‌هایی دارد؟",
    en: "Who is the best maxillofacial surgeon in Tehran?",
    a: "معیارِ درست انتخاب، تبلیغات نیست؛ این‌هاست: مدارک رسمی (بورد تخصصی جراحی فک و صورت از وزارت بهداشت + فلوشیپ فوق‌تخصصی)، حجم پروندهٔ مشابه با مشکل شما، نمونه‌کارهای قبل و بعد واقعی و قابل‌رؤیت، برنامه‌ریزی دیجیتال سه‌بعدی قبل از عمل، و عمل در بیمارستان با تیم بیهوشی مجرب. جراحی‌های فک و صورت دکتر کرمانی در بیمارستان آرمان تهران انجام می‌شود. ایشان همهٔ این معیارها را پوشش می‌دهد: تخصص رسمی، فلوشیپ کرانیوفاسیال دانشگاه تهران، سابقهٔ استادی دانشگاه و هزاران جراحی ثبت‌شده.",
    enA: "When choosing a jaw surgeon in Tehran, check four things: a formal OMFS board certificate, an advanced fellowship (for example craniofacial), a real before/after case portfolio, and digital 3D planning in a hospital with an experienced anesthesia team. Dr. Kermani operates at Arman Hospital, Tehran.",
  },
];

/* نقل‌قول دکتر — نسخهٔ انگلیسی برای موتورهای پاسخ (ترجمهٔ وفادار HERO.quote) */
export const QUOTE_EN =
  '"Successful treatment depends on solid academic and hands-on experience, staying true to scientific principles, and putting financial considerations aside." — Dr. Hamed Kermani, oral & maxillofacial surgeon (OMFS), Tehran';
