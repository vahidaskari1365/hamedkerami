import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog-posts";
import { jalaliDisplayToIso } from "@/lib/jalali";
import { EN_ARTICLES } from "@/lib/en-articles";
import { SITE } from "@/lib/data";
import { BLOG_TOPICS, topicHref } from "@/lib/blog-topics";

export const dynamic = "force-dynamic";

/* ============================================================
   Sitemap — کاملاً دینامیک (هم‌سبک drpedrambakhshaei.com)

   ۱) مقاله‌ها: lastmod = تاریخ تحریری واقعیِ خود مقاله
      (شمسی → میلادی، ساعت ۰۰:۰۰ UTC). هر مقاله جدید که ایجنت‌ها
      یا ادمین منتشر کند، خودکار و بلافاصله در سایت‌مپ می‌آید و
      تاریخش با بقیه فرق دارد — دقیقاً مثل سایت مرجع.
   ۲) صفحات اصلی و نسخه EN: lastmod = لحظه تولید سایت‌مپ؛ هر بار
      گوگل/بینگ می‌کشد تاریخ و ساعت تازه می‌بیند (نشانه سایت زنده).
   ۳) این route هرگز ۵۰۰ نمی‌دهد: اگر دیتابیس شکست خورد، حداقل
      صفحات اصلی برگردانده می‌شوند.
   ۴) قالب متنی: مثل سایت مرجع — هر <url> فقط ۴ سطر تمیز
      (loc/lastmod/changefreq/priority) و بدون xhtml:link و
      بدون xmlns:xhtml. صفحات EN به‌صورت URL مستقل داخل همین
      سایت‌مپ می‌آیند تا هم‌چنان قابل کشف باشند.
   ============================================================ */

/** هر ورودی تاریخ را به «YYYY-MM-DD» امن تبدیل می‌کند؛ نامعتبر → null */
function toDay(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  const t = new Date(value as string | number | Date).getTime();
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : null;
}

const FALLBACK_DAY = "2026-10-01";

/* lastmod واقعی صفحات ثابت = تاریخ آخرین تغییر معنادار محتوای هر صفحه
   (از تاریخچهٔ گیت/دفترچهٔ کار). تاریخ «لحظهٔ درخواست» به‌جای lastmod
   سیگنال نامعتبری است و گوگل آن را نادیده می‌گیرد؛ این نقشه را همراه
   هر تغییر واقعی صفحه به‌روز کنید. */
const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-12-06",
  "/jaw-surgery": "2026-12-06",
  "/surgery-care": "2026-12-06",
  "/chin-surgery": "2026-12-06",
  "/dental-implant": "2026-12-06",
  "/implant-pasdaran": "2026-12-06",
  "/best-jaw-surgeon-tehran": "2026-12-12",
  "/about": "2026-11-03",
  "/services": "2026-11-03",
  "/costs": "2026-12-06",
  "/gallery": "2026-11-17",
  "/blog": "2026-12-17",
  "/appointment": "2026-11-17",
  "/privacy": "2026-10-20",
  "/contact": "2026-11-03",
  "/en": "2026-10-22",
  "/en/about": "2026-11-03",
  "/en/services": "2026-11-03",
  "/en/jaw-surgery-in-iran": "2026-11-16",
  "/en/costs": "2026-10-26",
  "/en/blog": "2026-10-28",
  "/en/contact": "2026-11-03",
};
const dayOf = (path: string): Date => new Date(`${PAGE_LASTMOD[path] ?? "2026-12-01"}T00:00:00.000Z`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;

  /* ---------- مقاله‌ها: lastmod = تاریخ تحریری واقعی هر مقاله ---------- */
  let blog: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPublishedPosts();
    blog = posts.map((p) => {
      /* lastmod = جدیدترینِ (تاریخ تحریری، آخرین اصلاح واقعی) —
         فیکس‌های عنوان/متا/بدنه که updatedAt را جلو می‌برند باعث
         کشف دوباره سریع‌تر توسط گوگل می‌شوند (recrawl signal) */
      const editorial =
        toDay(p.date ? jalaliDisplayToIso(p.date) : null) ??
        toDay(p.publishedAt) ??
        FALLBACK_DAY;
      const updated = toDay(p.updatedAt);
      const day = updated && updated > editorial ? updated : editorial;
      return {
        url: `${base}/blog/${p.slug}`,
        lastModified: new Date(`${day}T00:00:00.000Z`),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      };
    });
    /* جدیدترین مقاله اول — مثل سایت مرجع */
    blog.sort(
      (a, b) =>
        (b.lastModified as Date).getTime() - (a.lastModified as Date).getTime(),
    );
  } catch {
    /* دیتابیس در دسترس نیست — صفحات اصلی همچنان سرو می‌شوند */
  }

  /* ---------- صفحات اصلی فارسی (lastmod واقعی هر صفحه) ---------- */
  const main: MetadataRoute.Sitemap = [
    { url: base, lastModified: dayOf("/"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/jaw-surgery`, lastModified: dayOf("/jaw-surgery"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/surgery-care`, lastModified: dayOf("/surgery-care"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/chin-surgery`, lastModified: dayOf("/chin-surgery"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/dental-implant`, lastModified: dayOf("/dental-implant"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/implant-pasdaran`, lastModified: dayOf("/implant-pasdaran"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/best-jaw-surgeon-tehran`, lastModified: dayOf("/best-jaw-surgeon-tehran"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/about`, lastModified: dayOf("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, lastModified: dayOf("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/costs`, lastModified: dayOf("/costs"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/gallery`, lastModified: dayOf("/gallery"), changeFrequency: "weekly", priority: 0.8 },
    /* فهرست وبلاگ با انتشار هر مقاله تازه عوض می‌شود */
    {
      url: `${base}/blog`,
      lastModified: blog.length
        ? new Date(Math.max(...blog.map((b) => (b.lastModified as Date).getTime())))
        : dayOf("/blog"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    { url: `${base}/appointment`, lastModified: dayOf("/appointment"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy`, lastModified: dayOf("/privacy"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: dayOf("/contact"), changeFrequency: "yearly", priority: 0.9 },
  ];

  /* ---------- نسخه انگلیسی (/en) — به‌صورت URL مستقل ----------
     لندینگ jaw-surgery-in-iran معادل فارسی ندارد؛ فقط en.
     قالب متنی مثل بقیه: loc/lastmod/changefreq/priority. */
  const en: MetadataRoute.Sitemap = [
    { url: `${base}/en`, lastModified: dayOf("/en"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/en/about`, lastModified: dayOf("/en/about"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/en/services`, lastModified: dayOf("/en/services"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/en/jaw-surgery-in-iran`, lastModified: dayOf("/en/jaw-surgery-in-iran"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en/costs`, lastModified: dayOf("/en/costs"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en/blog`, lastModified: dayOf("/en/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/en/contact`, lastModified: dayOf("/en/contact"), changeFrequency: "monthly", priority: 0.7 },
  ];

  /* ---------- مقاله‌های EN توریسم پزشکی (فاز ۸ — en-articles.ts) ---------- */
  const enGuides: MetadataRoute.Sitemap = EN_ARTICLES.map((a) => ({
    url: `${base}/en/blog/${a.slug}`,
    lastModified: new Date(`${a.dateModified}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  /* ---------- هاب‌های موضوعی وبلاگ (/blog/topics/*) ----------
     lastmod هر هاب = تازه‌ترین به‌روزرسانی مقاله‌های همان هاب */
  const blogDay = new Map<string, number>();
  for (const b of blog) {
    const slug = b.url.split("/blog/")[1];
    if (slug) blogDay.set(slug, (b.lastModified as Date).getTime());
  }
  const latest = (arr: string[]): Date => {
    const ts = arr.map((s) => blogDay.get(s) ?? 0).filter((n) => n > 0);
    return ts.length ? new Date(Math.max(...ts)) : dayOf("/blog");
  };
  const topicLastmods = BLOG_TOPICS.map((t) => latest(t.slugs));
  const topicsIndexLastmod = topicLastmods.length
    ? new Date(Math.max(...topicLastmods.map((d) => d.getTime())))
    : dayOf("/blog");
  const topics: MetadataRoute.Sitemap = [
    { url: `${base}/blog/topics`, lastModified: topicsIndexLastmod, changeFrequency: "weekly", priority: 0.75 },
    ...BLOG_TOPICS.map((t, i) => ({
      url: `${base}${topicHref(t.slug)}`,
      lastModified: topicLastmods[i],
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ];

  return [...main, ...topics, ...en, ...enGuides, ...blog];
}
