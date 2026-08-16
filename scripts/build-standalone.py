#!/usr/bin/env python3
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
phone = root / "phone"
html = (phone / "index.html").read_text(encoding="utf-8")
css = (phone / "styles.css").read_text(encoding="utf-8")
js = (phone / "app.js").read_text(encoding="utf-8")
js = re.sub(
    r'\nif \(location\.protocol !== "file:" && "serviceWorker" in navigator\) \{.*?\}\n',
    "\n",
    js,
    count=1,
    flags=re.S,
)

html = html.replace(
    """  <link rel="manifest" href="manifest.webmanifest" />
  <link rel="apple-touch-icon" href="apple-touch-icon.png" />
  <link rel="stylesheet" href="styles.css" />
""",
    "  <style>\n" + css + "\n  </style>\n",
)
html = html.replace(
    '  <script src="app.js"></script>\n',
    "  <script>\n" + js + "\n  </script>\n",
)

out_repo = root / "phone-standalone.html"
out_repo.write_text(html, encoding="utf-8")
downloads = Path.home() / "Downloads" / "박도현_휴대폰.html"
downloads.write_text(html, encoding="utf-8")
print(f"wrote {out_repo} ({out_repo.stat().st_size} bytes)")
print(f"wrote {downloads} ({downloads.stat().st_size} bytes)")
