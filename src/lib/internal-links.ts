import { classifyTopic } from "@/lib/blog-topics";
import type { BlogArticle } from "@/lib/blog-posts";

/* ============================================================
   internal-links — موتور لینک‌سازی داخلی خوشه‌ای (Topic Clusters)
   ------------------------------------------------------------
   مشکل قبلی (ممیزی ۲۰۲۶/۱۲): «مقالات مرتبط» هر صفحه فقط ۳ مقالهٔ
   جدیدترین بود — یعنی ~۸۰ مقاله همه به همان ۳ صفحه لینک می‌دادند،
   بدون ارتباط موضوعی؛ و صفحات خدمت (money pages) تقریباً هیچ
   لینک متنی‌ای از مقاله‌ها نمی‌گرفتند.

   حالا:
   ۱) مقالات مرتبط = هم‌خوشه‌ای‌ها (طبق نقشهٔ هاب blog-topics) با
      ترتیب «مسیر مطالعه»، مکمل با جدیدترین‌ها تا سقف ۶ تا.
   ۲) readingPath: مقالهٔ قبلی/بعدی در مسیر مطالعهٔ همان هاب —
      برای لینک prev/next داخل متن.
   ۳) هر مقاله در باند «ادامهٔ مسیر» به هاب موضوعی + صفحهٔ خدمتِ
      همان خوشه لینک می‌شود (شتاب‌دهندهٔ اتوریتی صفحات money).
   ============================================================ */

/** مقالات مرتبط موضوعی: اول هم‌خوشه‌ای‌ها، بعد بقیه؛ سقف limit */
export function relatedByTopic(
  slug: string,
  all: BlogArticle[],
  limit = 6,
): BlogArticle[] {
  const topic = classifyTopic(slug);
  const hubSet = new Set(topic.slugs);
  const inHub = topic.slugs
    .filter((s) => s !== slug)
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is BlogArticle => Boolean(p));
  const rest = all.filter((p) => p.slug !== slug && !hubSet.has(p.slug));
  return [...inHub, ...rest].slice(0, limit);
}

/** مقالهٔ قبلی و بعدی در «مسیر مطالعهٔ» هاب — برای ناوبری داخل مقاله */
export function readingPath(
  slug: string,
  all: BlogArticle[],
): { prev: BlogArticle | null; next: BlogArticle | null } {
  const topic = classifyTopic(slug);
  const idx = topic.slugs.indexOf(slug);
  const pick = (s: string | undefined): BlogArticle | null =>
    s ? (all.find((p) => p.slug === s) ?? null) : null;
  return {
    prev: idx > 0 ? pick(topic.slugs[idx - 1]) : null,
    next: idx >= 0 && idx < topic.slugs.length - 1 ? pick(topic.slugs[idx + 1]) : null,
  };
}

/** شمارهٔ گام مقاله در مسیر مطالعهٔ هاب (۱-مبنا) — برای نمایش «گام ۳ از ۱۱» */
export function stepInPath(slug: string): { step: number; total: number } {
  const topic = classifyTopic(slug);
  const idx = topic.slugs.indexOf(slug);
  return { step: idx >= 0 ? idx + 1 : 0, total: topic.slugs.length };
}
