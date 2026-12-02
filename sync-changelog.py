#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 CHANGELOG.md 注入 updates.html，保证站上「更新日志」与 GitHub 仓库日志同源一致。

用法：python sync-changelog.py
流程：改 CHANGELOG.md -> 跑本脚本 -> 发布 -> git push。
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MD_PATH = ROOT / "CHANGELOG.md"
HTML_PATH = ROOT / "updates.html"
START = '<script type="text/markdown" id="mdSource">'


def main():
    md = MD_PATH.read_text(encoding="utf-8")
    if "</script" in md.lower():
        sys.exit("CHANGELOG.md 含 </script，无法内嵌，请改写该处文字")
    html = HTML_PATH.read_text(encoding="utf-8")
    if START not in html:
        sys.exit("updates.html 缺少 mdSource 标记")
    i1 = html.index(START) + len(START)
    i2 = html.index("</script>", i1)  # mdSource 的闭合标签
    html = html[:i1] + "\n" + md.rstrip() + "\n" + html[i2:]
    HTML_PATH.write_text(html, encoding="utf-8")
    print("updates.html 已同步 CHANGELOG.md（%d 字符）" % len(md))


if __name__ == "__main__":
    main()
