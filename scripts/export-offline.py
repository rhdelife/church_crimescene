#!/usr/bin/env python3
"""Export standalone HTML as PWA-tagged file + base64 data URI."""
from __future__ import annotations

import base64
import json
import plistlib
import re
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_PATH = ROOT / "index.html"
DIST = ROOT / "dist"
DOWNLOADS = Path.home() / "Downloads"


def png_rgb(w: int, h: int, rgb: tuple[int, int, int]) -> bytes:
    raw = b"".join(b"\x00" + (bytes(rgb) * w) for _ in range(h))

    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(raw, 9))
        + chunk(b"IEND", b"")
    )


def inject_pwa(html: str, icon_b64: str, manifest_b64: str) -> str:

    html = re.sub(
        r'  <link rel="manifest" href="data:application/manifest\+json;base64,[^"]+" />\n',
        "",
        html,
    )
    html = re.sub(
        r'  <link rel="apple-touch-icon" href="data:image/png;base64,[^"]+" />\n',
        "",
        html,
    )
    block = (
        '  <link rel="manifest" href="data:application/manifest+json;base64,'
        + manifest_b64
        + '" />\n'
        '  <link rel="apple-touch-icon" href="data:image/png;base64,'
        + icon_b64
        + '" />\n'
    )
    needle = "  <title>마카오톡</title>\n"
    if needle not in html:
        raise SystemExit("title tag not found")
    return html.replace(needle, block + needle, 1)


def main() -> None:
    DIST.mkdir(exist_ok=True)
    icon = png_rgb(180, 180, (254, 229, 0))
    icon_b64 = base64.b64encode(icon).decode("ascii")
    manifest = {
        "name": "마카오톡",
        "short_name": "마카오톡",
        "display": "standalone",
        "orientation": "portrait",
        "background_color": "#000000",
        "theme_color": "#000000",
        "start_url": ".",
        "icons": [
            {
                "src": "data:image/png;base64," + icon_b64,
                "sizes": "180x180",
                "type": "image/png",
                "purpose": "any maskable",
            }
        ],
    }
    manifest_b64 = base64.b64encode(
        json.dumps(manifest, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    ).decode("ascii")

    html = inject_pwa(HTML_PATH.read_text(encoding="utf-8"), icon_b64, manifest_b64)
    HTML_PATH.write_text(html, encoding="utf-8")

    raw = html.encode("utf-8")
    uri = "data:text/html;charset=utf-8;base64," + base64.b64encode(raw).decode("ascii")

    (DIST / "macaotalk.html").write_text(html, encoding="utf-8")
    (DIST / "macaotalk-data-uri.txt").write_text(uri, encoding="ascii")
    with (DIST / "마카오톡.webloc").open("wb") as fh:
        plistlib.dump({"URL": uri}, fh, fmt=plistlib.FMT_XML)

    opener = f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>마카오톡</title>
  <style>
    body {{
      margin: 0; min-height: 100dvh; display: grid; place-items: center;
      background: #111; font-family: -apple-system, "Apple SD Gothic Neo", sans-serif;
      padding: 24px;
    }}
    a {{
      display: block; background: #fee500; color: #111; font-weight: 800;
      font-size: 20px; padding: 20px 32px; border-radius: 16px; text-decoration: none;
    }}
    p {{ color: #8e8e93; font-size: 13px; text-align: center; margin-top: 16px; line-height: 1.5; }}
  </style>
</head>
<body>
  <div>
    <a href="{uri}">마카오톡 열기</a>
    <p>아이폰은 이 버튼을 누르면 Safari로 열립니다.<br>안 되면 버튼을 길게 눌러 복사한 뒤 Safari 주소창에 붙이세요.</p>
  </div>
</body>
</html>
"""
    (DIST / "마카오톡_열기.html").write_text(opener, encoding="utf-8")

    if DOWNLOADS.is_dir():
        (DOWNLOADS / "최민수_휴대전화.html").write_text(html, encoding="utf-8")
        (DOWNLOADS / "macaotalk.html").write_text(html, encoding="utf-8")
        (DOWNLOADS / "macaotalk-data-uri.txt").write_text(uri, encoding="ascii")
        (DOWNLOADS / "마카오톡_열기.html").write_text(opener, encoding="utf-8")
        with (DOWNLOADS / "마카오톡.webloc").open("wb") as fh:
            plistlib.dump({"URL": uri}, fh, fmt=plistlib.FMT_XML)

    print(f"html {len(raw)} bytes")
    print(f"data uri {len(uri)} chars")
    print(f"wrote {DIST}")


if __name__ == "__main__":
    main()
