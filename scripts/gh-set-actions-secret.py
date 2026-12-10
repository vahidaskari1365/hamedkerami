#!/usr/bin/env python3
# ست Actions secret ریپو با REST API — مقدار با libsodium sealed box رمز می‌شود
# استفاده: GITHUB_TOKEN=... python3 scripts/gh-set-actions-secret.py --repo OWNER/REPO --name NAME --file KEYFILE
import argparse, base64, json, os, sys, urllib.request
from nacl import encoding, public

ap = argparse.ArgumentParser()
ap.add_argument("--repo", required=True)
ap.add_argument("--name", required=True)
ap.add_argument("--file", required=True)
a = ap.parse_args()

tok = os.environ.get("GITHUB_TOKEN", "").strip()
if not tok:
    sys.exit("GITHUB_TOKEN تنظیم نشده")

def api(path, method="GET", body=None):
    req = urllib.request.Request(
        f"https://api.github.com{path}",
        data=json.dumps(body).encode() if body else None,
        method=method,
        headers={
            "Authorization": f"Bearer {tok}",
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
            return r.status, json.loads(data) if data else {}
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]

s, pk = api(f"/repos/{a.repo}/actions/secrets/public-key")
if s != 200:
    sys.exit(f"گرفتن public key ناموفق: HTTP {s} — {pk}")
print(f"public key: key_id={pk['key_id']} (repo={a.repo})")

secret = open(a.file, "rb").read()
pko = public.PublicKey(pk["key"].encode(), encoding.Base64Encoder())
sealed = public.SealedBox(pko).encrypt(secret)
encrypted = base64.b64encode(sealed).decode()

s, resp = api(f"/repos/{a.repo}/actions/secrets/{a.name}", "PUT",
              {"encrypted_value": encrypted, "key_id": pk["key_id"]})
if s in (201, 204):
    print(f"✅ secret {a.name} ست شد (HTTP {s})")
else:
    sys.exit(f"ست secret ناموفق: HTTP {s} — {resp}")
