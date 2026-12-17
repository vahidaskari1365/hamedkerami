import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-chrome";
import { JsonLdScript, breadcrumbLd } from "@/components/schema";
import { LandingCtaBand } from "@/components/landing/landing-chrome";
import { getPublishedPosts, type BlogArticle } from "@/lib/blog-posts";
import { BLOG_TOPICS, getTopic, topicHref } from "@/lib/blog-topics";
import { SITE } from "@/lib/data";

/* ISR — مثل فهرست وبلاگ؛ مقاله تازه حداکثر ۵ دقیقه بعد در هاب دیده می‌شود */
export const revalidate = 300;

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return BLOG_TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: slug } = await params;
  const t = getTopic(slug);
  if (!t) return {};
  return {
    title: { absolute: `${t.title} | ${SITE.name}` },
    description: t.description,
    alternates: { canonical: topicHref(t.slug) },
    openGraph: {
      type: "website",
      title: t.title,
      description: t.description,
      url: `${SITE.url}${topicHref(t.slug)}`,
      images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
      images: ["/images/og-cover.jpg"],
    },
  };
}

/** ترتیب خروجی: ترتیب مسیر خواندن هاب؛ مقاله‌های تازه (در نگاشت نبودند) ته فهرست */
function orderPosts(topicSlug: string, all: BlogArticle[]): BlogArticle[] {
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const topic = getTopic(topicSlug)!;
  const ordered: BlogArticle[] = [];
  for (const s of topic.slugs) {
    const p = bySlug.get(s);
    if (p) ordered.push(p);
  }
  return ordered;
}

export default async function BlogTopicPage({ params }: Props) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const all = await getPublishedPosts();
  const posts = orderPosts(topic.slug, all);

  const url = `${SITE.url}${topicHref(topic.slug)}`;
  const others = BLOG_TOPICS.filter((t) => t.slug !== topic.slug);

  const listLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: topic.h1,
        description: topic.description,
        inLanguage: "fa-IR",
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#physician` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        name: topic.h1,
        numberOfItems: posts.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE.url}/blog/${p.slug}`,
          name: p.title,
        })),
      },
    ],
  };

  return (
    <SiteShell>
      <JsonLdScript data={listLd} />
      <JsonLdScript
        data={breadcrumbLd([
          { name: "وبلاگ", path: "/blog" },
          { name: topic.label, path: topicHref(topic.slug) },
        ])}
      />

      {/* هدر هاب */}
      <header className="bg-ink pb-14 pt-32 text-white sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-white/50">
            <Link href="/" className="transition hover:text-teal">خانه</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="transition hover:text-teal">وبلاگ</Link>
            <span aria-hidden>/</span>
            <span className="text-white/80">{topic.label}</span>
          </nav>
          <p className="mt-8 text-xs font-bold text-teal">هاب موضوعی · {posts.length.toLocaleString("fa-IR")} مقاله</p>
          <h1 className="mt-3 text-2xl font-black leading-[1.5] sm:text-4xl sm:leading-[1.5]">
            {topic.h1}
          </h1>
          <p
            data-answer
            className="mt-5 max-w-3xl text-sm leading-8 text-white/70 sm:text-base sm:leading-9"
          >
            {topic.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/blog"
              className="rounded-full bg-white/10 px-5 py-2 text-xs font-bold text-white/80 ring-1 ring-white/15 transition hover:bg-white/20"
            >
              همهٔ مقالات وبلاگ
            </Link>
            <Link
              href={topic.landing.href}
              className="rounded-full bg-teal px-5 py-2 text-xs font-bold text-ink transition hover:bg-teal-2"
            >
              {topic.landing.label}
            </Link>
          </div>
        </div>
      </header>

      {/* فهرست مقاله‌های هاب */}
      <section className="bg-bone py-14 sm:py-16" aria-label="مقاله‌های این هاب">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-lg font-black text-ink sm:text-xl">
            مسیر خواندن این موضوع
          </h2>
          <p className="mt-2 text-xs leading-6 text-foreground/55">
            مقاله‌ها به ترتیب مرحله‌ی تصمیم چیده شده‌اند؛ از شناخت علائم تا انتخاب درمان و مراقبت.
          </p>
          {posts.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-card p-6 text-sm leading-7 text-foreground/65 ring-1 ring-ink/10">
              مقاله‌های این موضوع در حال انتشارند؛{" "}
              <Link href="/blog" className="font-bold text-teal-3 hover:opacity-80">
                فهرست همهٔ مقاله‌ها
              </Link>{" "}
              را ببینید.
            </p>
          ) : (
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {posts.map((p, i) => (
              <li key={p.slug} className="h-full">
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-1 hover:ring-teal/40"
                >
                  {p.cover ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={p.cover}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 440px"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold text-teal-3">
                      {(i + 1).toLocaleString("fa-IR")}. {topic.label}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-7 text-ink transition-colors group-hover:text-teal-2">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-7 text-foreground/60">
                      {p.excerpt}
                    </p>
                    <span className="mt-4 text-xs font-bold text-teal-2">خواندن مقاله ←</span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          )}
        </div>
      </section>

      <LandingCtaBand
        title="مشاوره تخصصی با دکتر حامد کرمانی"
        desc="تشخیص دقیق تنها پس از معاینه و تصویربرداری امکان‌پذیر است. برای رزرو نوبت یا ارسال رادیوگرافی در واتسپ با مطب در تماس باشید."
      />

      {/* سایر هاب‌ها — لینک‌دهی متقابل موضوعی */}
      <section className="bg-bone py-14" aria-label="سایر هاب‌های موضوعی">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-lg font-black text-ink sm:text-xl">موضوع‌های دیگر وبلاگ</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={topicHref(t.slug)}
                  className="inline-block rounded-full bg-card px-4 py-2 text-xs font-bold text-foreground/75 ring-1 ring-ink/10 transition hover:text-teal-3 hover:ring-teal/40"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
