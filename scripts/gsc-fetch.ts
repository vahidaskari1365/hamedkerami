/* ============================================================
   GSC Fetch — کشیدن خودکار دادهٔ Search Console با سرویس‌اکانت
   اجرا: bun scripts/gsc-fetch.ts (در GitHub Actions یا محلی)
   نیازمندی: secret GSC_SERVICE_ACCOUNT_JSON = محتوای کامل فایل JSON
   کلید سرویس‌اکانت + (اختیاری) GSC_SITE_URL اگر پراپرتی URL-prefix است
   خروجی: data/gsc/latest/{Chart,Queries,Pages,Devices}.csv + manifest.json
   فرمت CSV عیناً همان اکسپورت رسمی است تا gsc-analysis-*.py بدون تغییر بخواند.
   بدون هیچ وابستگی npm — JWT RS256 با node:crypto
   ============================================================ */

import { createSign } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = process.env.GSC_SITE_URL || "sc-domain:dr-kermani.com";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://searchconsole.googleapis.com/webmasters/v3";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const LAG_DAYS = 3; // تأخیر استاندارد دادهٔ GSC
const WINDOW_DAYS = 7; // پنجرهٔ ۷ روزه → پوشش پیوسته با اجرای دوبار در هفته
const OUT_DIR = "data/gsc/latest";

function fail(msg: string): never {
  console.error(`❌ ${msg}`);
  process.exit(1);
}

function isoDate(daysAgo: number): string {
  const d = new Date(Date.now() - daysAgo * 86400_000);
  return d.toISOString().slice(0, 10);
}

function csvEsc(v: string): string {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

function toCsv(header: string, rows: any[], dimIndex: number): string {
  const lines = [header];
  const sorted = [...rows].sort((a, b) => (b.clicks - a.clicks) || (b.impressions - a.impressions));
  for (const r of sorted) {
    const ctr = r.impressions > 0 ? ((100 * r.clicks) / r.impressions).toFixed(2) + "%" : "";
    const pos = r.impressions > 0 && r.position != null ? Number(r.position).toFixed(2) : "";
    lines.push([csvEsc(String(r.keys[dimIndex] ?? "")), String(r.clicks), String(r.impressions), ctr, pos].join(","));
  }
  return lines.join("\n") + "\n";
}

async function getAccessToken(keyJson: { client_email: string; private_key: string }, scope: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const b64url = (s: string) => Buffer.from(s).toString("base64url");
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: keyJson.client_email,
    scope,
    aud: TOKEN_URL,
    exp: now + 3600,
    iat: now,
  }));
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const signature = signer.sign(keyJson.private_key).toString("base64url");
  const assertion = `${header}.${claim}.${signature}`;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!res.ok) {
    throw new Error(`تبادل توکن ناموفق: HTTP ${res.status} — ${(await res.text()).slice(0, 300)}`);
  }
  const j: any = await res.json();
  if (!j.access_token) throw new Error("پاسخ توکن بدون access_token");
  return j.access_token as string;
}

async function queryGsc(token: string, body: Record<string, unknown>): Promise<any[]> {
  const url = `${API}/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const t = (await res.text()).slice(0, 400);
    if (res.status === 403) {
      throw new Error(
        `HTTP 403 — سرویس‌اکانت اجازهٔ دسترسی به پراپرتی ${SITE} ندارد. ` +
        `باید در GSC → تنظیمات → کاربران و مجوزها اضافه شده باشد (چند دقیقه تأخیر طبیعی است)؛ ` +
        `همچنین GSC_SITE_URL باید دقیقاً مطابق نوع پراپرتی باشد (sc-domain:… یا https://…) — ${t}`
      );
    }
    throw new Error(`searchAnalytics HTTP ${res.status} — ${t}`);
  }
  const j: any = await res.json();
  return j.rows ?? [];
}

async function main() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw || raw.trim().length < 50) {
    fail("متغیر GSC_SERVICE_ACCOUNT_JSON تنظیم نشده است (محتوای کامل JSON کلید سرویس‌اکانت).");
  }
  let keyJson: any;
  try {
    keyJson = JSON.parse(raw);
  } catch {
    fail("GSC_SERVICE_ACCOUNT_JSON قابل پارس نیست — باید محتوای خام فایل JSON کلید باشد.");
  }
  if (!keyJson.client_email || !keyJson.private_key) {
    fail("کلید JSON فیلدهای client_email/private_key ندارد — کلید سرویس‌اکانت معتبر بسازید.");
  }

  const endDate = isoDate(LAG_DAYS);
  const startDate = isoDate(LAG_DAYS + WINDOW_DAYS - 1);
  console.log(`GSC fetch: site=${SITE} window=${startDate}..${endDate}`);

  const token = await getAccessToken(keyJson, SCOPE);

  // --- DIAG: دید سرویس‌اکانت از دسترسی‌هایش (موقت — برای رفع 403) ---
  try {
    const svToken = await getAccessToken(keyJson, "https://www.googleapis.com/auth/siteverification");
    const r1 = await fetch("https://www.googleapis.com/siteVerification/v1/webResource", {
      headers: { authorization: `Bearer ${svToken}` },
    });
    const t1 = await r1.text();
    let s1 = t1.slice(0, 120);
    try {
      const j1 = JSON.parse(t1);
      const items = (j1.items ?? []).map((w: any) => `${w.site?.type}:${w.site?.identifier} => ${(w.permissions ?? []).map((p: any) => p.permissionLevel).join("+")}`);
      s1 = `count=${items.length} [${items.join(" | ")}]`;
    } catch { /* غیر JSON */ }
    console.log(`DIAG siteVerification: HTTP ${r1.status} — ${s1}`);
  } catch (e) {
    console.log(`DIAG siteVerification failed: ${e instanceof Error ? e.message : e}`);
  }
  try {
    const r2 = await fetch(`${API}/sites`, { headers: { authorization: `Bearer ${token}` } });
    const t2 = await r2.text();
    let summary = t2.slice(0, 120);
    try {
      const j = JSON.parse(t2);
      const entries = (j.siteEntry ?? []).map((s: any) => `${s.siteUrl} => ${s.permissionLevel}`);
      summary = `count=${entries.length} [${entries.join(" | ")}]`;
    } catch { /* بدنه غیر JSON بود — نسخه خام */ }
    console.log(`DIAG searchconsole sites: HTTP ${r2.status} — ${summary}`);
  } catch (e) {
    console.log(`DIAG searchconsole sites failed: ${e instanceof Error ? e.message : e}`);
  }
  // --- پایان DIAG ---
  const base = { startDate, endDate, rowLimit: 250 };

  const chart = await queryGsc(token, { ...base, dimensions: ["date"] });
  const queries = await queryGsc(token, { ...base, dimensions: ["query"] });
  const pages = await queryGsc(token, { ...base, dimensions: ["page"] });
  const devices = await queryGsc(token, { ...base, dimensions: ["device"] });

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "Chart.csv"), toCsv("Date,Clicks,Impressions,CTR,Position", chart, 0));
  writeFileSync(join(OUT_DIR, "Queries.csv"), toCsv("Top queries,Clicks,Impressions,CTR,Position", queries, 0));
  writeFileSync(join(OUT_DIR, "Pages.csv"), toCsv("Top pages,Clicks,Impressions,CTR,Position", pages, 0));
  writeFileSync(join(OUT_DIR, "Devices.csv"), toCsv("Device,Clicks,Impressions,CTR,Position", devices, 0));

  const tot = (rows: any[]) => ({
    clicks: rows.reduce((s, r) => s + (r.clicks || 0), 0),
    impressions: rows.reduce((s, r) => s + (r.impressions || 0), 0),
  });
  const t = tot(chart);
  const manifest = {
    fetchedAt: new Date().toISOString(),
    site: SITE,
    startDate,
    endDate,
    rows: { chart: chart.length, queries: queries.length, pages: pages.length, devices: devices.length },
    totals: t,
  };
  writeFileSync(join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

  console.log(`✅ داده ذخیره شد در ${OUT_DIR}/ — کلیک ${t.clicks} | ایمپرشن ${t.impressions} | ` +
    `کوئری ${queries.length} | صفحه ${pages.length} | روز ${chart.length}`);
  const top = [...queries].sort((a, b) => b.impressions - a.impressions).slice(0, 3)
    .map((q) => `${q.keys[0]} (${q.impressions})`).join(" | ");
  console.log(`بیشترین ایمپرشن: ${top}`);
}

main().catch((e) => fail(e instanceof Error ? e.message : String(e)));
