import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-chrome";
import { JsonLdScript, breadcrumbLd } from "@/components/schema";
import { getPublishedPosts } from "@/lib/blog-posts";
import { BLOG_TOPICS, topicHref } from "@/lib/blog-topics";
import { SITE } from "@/lib/data";

export const revalidate = 300;

const URL_PATH = "/blog/topics";

export const metadata: Metadata = {
  title: { absolute: `موضوع‌های وبلاگ | ${SITE.name}` },
  description:
    "همهٔ مقالات جراحی فک و صورت به تفکیک موضوع: جراحی فک، ارتودنسی، ایمپلنت، مفصل فک، زیبایی صورت، جراحی پلک، بیماری‌ها، هزینه‌ها و انتخاب جراح.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    title: "موضوع‌های وبلاگ جراحی فک و صورت",
    description: "مقالات تخصصی دکتر حامد کرمانی به تفکیک موضوع و مسیر درمان.",
    url: `${SITE.url}${URL_PATH}`,
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
};

export default async function BlogTopicsIndexPage() {
  const posts = await getPublishedPosts();
  const have = new Set(posts.map((p) => p.slug));
  const topics = BLOG_TOPICS.map((t) => ({
    ...t,
    count: t.slugs.filter((s) => have.has(s)).length,
  }));

  const url = `${SITE.url}${URL_PATH}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: "موضوع‌های وبلاگ جراحی فک و صورت",
        description: "فهرست هاب‌های موضوعی مقالات دکتر حامد کرمانی",
        inLanguage: "fa-IR",
        isPartOf: { "@id": `${SITE.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: topics.length,
          itemListElement: topics.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE.url}${topicHref(t.slug)}`,
            name: t.h1,
          })),
        },
      },
    ],
  };

  return (
    <SiteShell>
      <JsonLdScript data={ld} />
      <JsonLdScript
        data={breadcrumbLd([
          { name: "وبلاگ", path: "/blog" },
          { name: "موضوع‌ها", path: URL_PATH },
        ])}
      />

      <header className="bg-ink pb-14 pt-32 text-white sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-white/50">
            <Link href="/" className="transition hover:text-teal">خانه</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="transition hover:text-teal">وبلاگ</Link>
            <span aria-hidden>/</span>
            <span className="text-white/80">موضوع‌ها</span>
          </nav>
          <h1 className="mt-6 text-2xl font-black leading-[1.5] sm:text-4xl sm:leading-[1.5]">
            موضوع‌های وبلاگ جراحی فک و صورت
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base sm:leading-9">
            مقالات تخصصی به ده هاب موضوعی تقسیم شده‌اند. برای شروع، موضوع نزدیک به نیاز خود را
            انتخاب کنید تا مقاله‌ها را به ترتیب مرحله‌ی تصمیم بخوانید.
          </p>
        </div>
      </header>

      <section className="bg-bone py-14 sm:py-16" aria-label="فهرست موضوع‌ها">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ul className="grid gap-5 sm:grid-cols-2">
            {topics.map((t) => (
              <li key={t.slug}>
                <Link
                  href={topicHref(t.slug)}
                  className="group flex h-full flex-col rounded-2xl bg-card p-6 ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-1 hover:ring-teal/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-black text-ink transition-colors group-hover:text-teal-2 sm:text-lg">
                      {t.h1}
                    </h2>
                    <span className="shrink-0 rounded-full bg-teal/10 px-3 py-1 text-[11px] font-bold text-teal-3">
                      {t.count.toLocaleString("fa-IR")} مقاله
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-7 text-foreground/60">{t.description}</p>
                  <span className="mt-4 text-xs font-bold text-teal-2">مشاهدهٔ مقاله‌های موضوع ←</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
