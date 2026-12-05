import { readFile } from "fs/promises";
import path from "path";

/* نشان نسخهٔ زنده برای راستی‌آزمایی دیپلوی — workflow «Verify live build»
   این مسیر را با شای پوش مقایسه می‌کند تا سبزِ کاذب دیپلوی ممکن نشود.
   ربات‌ها از /api/ عبور نمی‌کنند (Disallow در robots.txt). */
export const dynamic = "force-dynamic";

export async function GET() {
  let build = "unknown";
  for (const f of [".build-sha", path.join(".next", "BUILD_ID")]) {
    try {
      build = (await readFile(path.join(process.cwd(), f), "utf8")).trim();
      break;
    } catch {
      /* فایل بعدی */
    }
  }
  return Response.json(
    { build, t: new Date().toISOString() },
    { headers: { "cache-control": "no-store" } },
  );
}
