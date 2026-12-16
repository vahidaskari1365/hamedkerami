/* اجرای محلی گیت‌های publish روی مقالهٔ seeds (قبل از push) — mirror src/lib/agents/publish.ts */
import { BLOG_ARTICLES } from "../src/lib/blog-articles";
import { countWords, repeatedSentences, selfRepeatedSentences } from "../src/lib/agents/uniqueness";

const slug = process.argv[2];
if (!slug) { console.error("usage: bun scripts/my-gate-check.ts <slug>"); process.exit(1); }
const draft = BLOG_ARTICLES.find((a) => a.slug === slug);
if (!draft) { console.error("slug not found in seeds:", slug); process.exit(1); }

const body = draft.body;
const words = countWords(body);
const answerLine = body.split("\n").find((l) => l.trimStart().startsWith(">")) ?? "";
const answerWords = countWords(answerLine.replace(/^>\s?/, ""));
const faqCount = (body.match(/^### .+؟/gm) || []).length;
const qHeadings = (body.match(/^#{2,3} .+؟/gm) || []).length;
const numbers = (body.match(/[۰-۹0-9]+/g) || []).length;
const BOFU = ["/costs", "/appointment", "/contact", "/jaw-surgery", "/chin-surgery", "/dental-implant", "/implant-pasdaran", "/gallery", "/surgery-care"];
const allLinks = body.match(/\]\((\/[^)]+)\)/g) || [];
const bofuLinks = allLinks.filter((m) => BOFU.some((b) => m.includes(b))).length;
const internalLinks = allLinks.length;
const bolds = (body.match(/\*\*[^*]+\*\*/g) || []).length;
const phone = (body.match(/۰۹۳۸-۲۰۸۰۲۷۰/g) || []).length;
const brand = (body.match(/دکتر حامد کرمانی|کرانیوفاسیال/g) || []).length;
const h2 = (body.match(/^## /gm) || []).length;
const forbidden = ["در دنیای امروز", "شایان ذکر است", "لازم به ذکر است", "به طور کلی می‌توان گفت", "بدون شک", "با پیشرفت فناوری"].filter((f) => body.includes(f));
const badPatterns = body.match(/`|\$\{|!\[|https?:\/\//g) || [];

const others = BLOG_ARTICLES.filter((a) => a.slug !== slug).map((a) => a.body);
const dup = repeatedSentences(body, others);
const selfDup = selfRepeatedSentences(body);

const fails: string[] = [];
if (words < 1500) fails.push(`words=${words} (<1500)`);
if (answerWords < 25 || answerWords > 90) fails.push(`answerWords=${answerWords} (25-90)`);
if (faqCount < 4) fails.push(`faq=${faqCount} (<4)`);
if (qHeadings < 2) fails.push(`qHeadings=${qHeadings} (<2)`);
if (numbers < 3) fails.push(`numbers=${numbers} (<3)`);
if (bofuLinks < 1) fails.push(`bofu=${bofuLinks} (<1)`);
if (internalLinks < 4) fails.push(`internal=${internalLinks} (<4)`);
if (bolds < 2) fails.push(`bolds=${bolds} (<2)`);
if (phone < 2) fails.push(`phone=${phone} (<2)`);
if (brand < 3) fails.push(`brand=${brand} (<3)`);
if (h2 < 6) fails.push(`h2=${h2} (<6)`);
if (forbidden.length) fails.push(`forbidden: ${forbidden.join(", ")}`);
if (badPatterns.length) fails.push(`badPatterns=${badPatterns.length}`);
if (dup.length) fails.push(`dupWithOthers: ${dup.slice(0, 3).join(" | ")}`);
if (selfDup.length) fails.push(`selfRepeated: ${selfDup.slice(0, 3).join(" | ")}`);

console.log("— آمار:", { words, answerWords, faqCount, qHeadings, numbers, bofuLinks, internalLinks, bolds, phone, brand, h2 });
if (fails.length) { console.log("✗ FAILED:", fails.join(" ; ")); process.exit(2); }
console.log("✔ ALL GATES PASS");
