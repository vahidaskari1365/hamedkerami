#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""آنالیز کامل GSC ۲۰۲۶-۱۲-۱۰ → برنامهٔ اصلاح اولویت‌بندی‌شده
منبع: upload/gsc-2026-12-10/ (پنجره ۳ماهه) + مقایسه upload/gsc-perf-2026-12-05/
خروجی: stdout + docs/seo/gsc-fix-plan-2026-12-10.md
"""
import csv, glob, os, re, unicodedata

BASE = "/home/z/my-project"
NEW = f"{BASE}/upload/gsc-2026-12-10"
OLD = f"{BASE}/upload/gsc-perf-2026-12-05"
SITE = "https://dr-kermani.com"

def norm(s):
    s = unicodedata.normalize("NFKC", str(s))
    s = s.replace("ي", "ی").replace("ك", "ک").replace("\u200c", " ")
    s = re.sub(r"[«».,،؛:!؟?\(\)\[\]\"'\-_/\\]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()

BRAND = {"دکتر", "doctor", "dr", "کرمانی", "kermani", "حامد", "hamed"}
STOP = {"در", "به", "از", "که", "با", "برای", "و", "the", "a", "of"}

def tokens(s):
    return [t for t in norm(s).split() if t]

def load(d):
    out = {}
    for name in ["Pages", "Queries", "Devices", "Countries", "Chart"]:
        p = f"{d}/{name}.csv"
        if not os.path.exists(p):
            continue
        with open(p, encoding="utf-8-sig") as f:
            rows = list(csv.DictReader(f))
        out[name] = rows
    return out

def num(x, pct=False):
    x = str(x or "").replace("%", "").replace(",", "").strip()
    if not x:
        return None
    try:
        v = float(x)
        return v / 100 if pct else v
    except ValueError:
        return None

def row_metrics(r):
    return (int(num(r["Clicks"]) or 0), int(num(r["Impressions"]) or 0),
            num(r["CTR"], pct=True), num(r["Position"]))

new, old = load(NEW), load(OLD)

# ---------- ۱) جمع‌بندی و روند ----------
tot_c = sum(int(num(r["Clicks"]) or 0) for r in new["Chart"])
tot_i = sum(int(num(r["Impressions"]) or 0) for r in new["Chart"])
days_active = sum(1 for r in new["Chart"] if int(num(r["Impressions"]) or 0) > 0)
oc = sum(int(num(r["Clicks"]) or 0) for r in old.get("Chart", []))
oi = sum(int(num(r["Impressions"]) or 0) for r in old.get("Chart", []))
L = []
L.append("# برنامهٔ اصلاح GSC — ۲۰۲۶-۱۲-۱۰ (پنجره ۳ماهه، %d روز فعال)" % days_active)
L.append("")
L.append("| سنجه | اکسپورت ۱۲-۰۵ | اکسپورت ۱۲-۱۰ | تغییر |")
L.append("|---|---|---|---|")
grow = lambda a, b: ("+" + str(b - a) if b >= a else str(b - a)) if a else str(b)
L.append(f"| کلیک | {oc} | {tot_c} | {grow(oc, tot_c)} |")
L.append(f"| ایمپرشن | {oi} | {tot_i} | {grow(oi, tot_i)} |")
L.append(f"| CTR | {(100*oc/oi if oi else 0):.2f}% | {(100*tot_c/tot_i if tot_i else 0):.2f}% | — |")

# ---------- ۲) مالکیت کوئری‌ها: نگاشت از seo-keywords.ts ----------
kw_src = open(f"{BASE}/src/lib/seo-keywords.ts", encoding="utf-8").read()
owners = {}
for m in re.finditer(r'"([\w-]+)":\s*\[(.*?)\]\.join', kw_src, re.S):
    slug, body = m.group(1), m.group(2)
    kws = re.findall(r'"([^"]+)"', body)
    owners[slug] = kws

def best_owner(q):
    qt = [t for t in tokens(q) if t not in BRAND and t not in STOP]
    best, score = None, 0
    for slug, kws in owners.items():
        s = 0
        for kw in kws:
            kt = [t for t in tokens(kw) if t not in BRAND and t not in STOP]
            if not kt:
                continue
            inter = len(set(qt) & set(kt))
            s = max(s, inter / max(1, len(set(kt))))
        if s > score:
            best, score = slug, s
    return best, score

def page_slug(url):
    path = url.replace(SITE, "").strip("/") or "home"
    return path

# ---------- ۳) باکت کوئری‌ها ----------
def bucket(pos):
    if pos is None: return "?"
    if pos <= 3: return "۱-۳"
    if pos <= 10: return "۴-۱۰"
    if pos <= 20: return "۱۱-۲۰"
    if pos <= 50: return "۲۱-۵۰"
    return "۵۰+"

qs = []
for r in new["Queries"]:
    c, i, ctr, pos = row_metrics(r)
    q = r["Top queries"]
    slug, sc = best_owner(q)
    is_brand = any(t in norm(q).split() for t in BRAND)
    qs.append(dict(q=q, c=c, i=i, ctr=ctr, pos=pos, slug=slug, score=sc, brand=is_brand))

qs_nonbrand = [x for x in qs if not x["brand"]]
L.append("")
L.append("## کوئری‌ها: %d کل (%d برند / %d غیربرند)" % (len(qs), len(qs)-len(qs_nonbrand), len(qs_nonbrand)))

oldq = {r["Top queries"]: row_metrics(r) for r in old.get("Queries", [])}

def fmt_q(x):
    d_old = oldq.get(x["q"])
    dl = f"(قبلی: c{d_old[0]}/i{d_old[1]}/p{d_old[3]:.1f})" if d_old else ""
    sl = f"→ `{x['slug']}`" if x["slug"] else "→ ⚠️ بدون مالک"
    return f"| {x['q']} | {x['c']} | {x['i']} | {100*x['ctr']:.2f}% | {x['pos']:.1f} | {bucket(x['pos'])} | {sl} {dl} |"

ctr_fix = [x for x in qs if x["pos"] and x["pos"] <= 10 and x["i"] >= 10 and x["ctr"] < 0.03]
wave = [x for x in qs_nonbrand if x["pos"] and 10 < x["pos"] <= 20 and x["i"] >= 5]
wasted = [x for x in qs_nonbrand if x["i"] >= 15 and x["c"] == 0]
orphan = [x for x in qs_nonbrand if x["i"] >= 5 and x["score"] < 0.2]

L.append("")
L.append("### الف) CTR بحرانی: پوزیشن ۱-۱۰، ایمپرشن≥۱۰، CTR<۳٪ → اصلاح تایتل/متا (%d مورد)" % len(ctr_fix))
L.append("| کوئری | کلیک | ایمی | CTR | پوز | باکت | مالک |")
L.append("|---|---|---|---|---|---|---|")
for x in sorted(ctr_fix, key=lambda v: -v["i"]):
    L.append(fmt_q(x))

L.append("")
L.append("### ب) موج ارتقا: غیربرند پوزیشن ۱۱-۲۰، ایمپرشن≥۵ (%d مورد)" % len(wave))
L.append("| کوئری | کلیک | ایمی | CTR | پوز | باکت | مالک |")
L.append("|---|---|---|---|---|---|---|")
for x in sorted(wave, key=lambda v: -v["i"]):
    L.append(fmt_q(x))

L.append("")
L.append("### ج) ایمپرشن≥۱۵ بدون هیچ کلیک — غیربرند (%d مورد)" % len(wasted))
L.append("| کوئری | کلیک | ایمی | CTR | پوز | باکت | مالک |")
L.append("|---|---|---|---|---|---|---|")
for x in sorted(wasted, key=lambda v: -v["i"]):
    L.append(fmt_q(x))

L.append("")
L.append("### د) کوئری غیربرند با ایمپرشن≥۵ بدون مالک مشخص → شکاف محتوایی (%d مورد)" % len(orphan))
L.append("| کوئری | کلیک | ایمی | پوز |")
L.append("|---|---|---|---|")
for x in sorted(orphan, key=lambda v: -v["i"]):
    L.append(f"| {x['q']} | {x['c']} | {x['i']} | {x['pos']:.1f} |")

# ---------- ۴) صفحات ----------
oldp = {r["Top pages"]: row_metrics(r) for r in old.get("Pages", [])}
ps = []
for r in new["Pages"]:
    c, i, ctr, pos = row_metrics(r)
    u = r["Top pages"]
    ps.append(dict(u=u, slug=page_slug(u), c=c, i=i, ctr=ctr, pos=pos, old=oldp.get(u)))

L.append("")
L.append("## صفحات: %d صفحه دیده‌شده (اکسپورت قبلی: %d)" % (len(ps), len(oldp)))
zero_click_pages = [x for x in ps if x["i"] >= 5 and x["c"] == 0]
low_ctr_pages = [x for x in ps if x["i"] >= 20 and x["ctr"] < 0.02]
L.append("")
L.append("### صفحات با ایمپرشن≥۵ و صفر کلیک (%d) → کاندید لینک‌سازی داخلی" % len(zero_click_pages))
L.append("| صفحه | ایمی | پوز | Δ نسبت به ۱۲-۰۵ |")
L.append("|---|---|---|---|")
for x in sorted(zero_click_pages, key=lambda v: -v["i"]):
    o = x["old"]
    d = f"c{o[0]}/i{o[1]}/p{o[3]:.1f}" if o else "جدید"
    L.append(f"| /{x['slug']} | {x['i']} | {x['pos']:.1f} | {d} |")

L.append("")
L.append("### صفحات ایمپرشن≥۲۰ با CTR<۲٪ (%d) → کاندید متا" % len(low_ctr_pages))
L.append("| صفحه | کلیک | ایمی | CTR | پوز |")
L.append("|---|---|---|---|---|")
for x in sorted(low_ctr_pages, key=lambda v: -v["i"]):
    L.append(f"| /{x['slug']} | {x['c']} | {x['i']} | {100*x['ctr']:.2f}% | {x['pos']:.1f} |")

L.append("")
L.append("### حرکت‌های بزرگ صفحه (Δکلیک≥۳ یا Δپوزیشن≥۳، بین دو اکسپورت)")
L.append("| صفحه | کلیک | ایمی | پوز | قبلی |")
L.append("|---|---|---|---|---|")
for x in ps:
    if x["old"]:
        dc = x["c"] - x["old"][0]
        dp = (x["pos"] or 0) - (x["old"][3] or 0)
        if abs(dc) >= 3 or abs(dp) >= 3:
            L.append(f"| /{x['slug']} | {x['c']} ({dc:+d}) | {x['i']} | {x['pos']:.1f} ({dp:+.1f}) | c{x['old'][0]}/p{x['old'][3]:.1f} |")

# ---------- ۵) دستگاه ----------
L.append("")
L.append("## دستگاه")
for r in new["Devices"]:
    c, i, ctr, pos = row_metrics(r)
    L.append(f"- {r['Device']}: {c} کلیک / {i} ایمی / CTR {100*(ctr or 0):.2f}% / پوز {pos:.1f}")

report = "\n".join(L) + "\n"
os.makedirs(f"{BASE}/docs/seo", exist_ok=True)
open(f"{BASE}/docs/seo/gsc-fix-plan-2026-12-10.md", "w", encoding="utf-8").write(report)
print(report)
print("=== اسلاگ‌های بدون هیچ کوئری مرتبط در GSC (فرصت) ===")
hits = {x["slug"] for x in qs if x["slug"] and x["score"] >= 0.2}
print(" | ".join(sorted(set(owners) - hits)) or "-")
