#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""도메인 전환 도우미.
사용법:  python3 tools/switch_domain.py https://sobineco.com
GitHub Pages 기본 주소(https://leejh3233-star.github.io/sobineco-hub)를 새 도메인으로
HTML·sitemap.xml·robots.txt·404.html 안에서 일괄 치환하고, CNAME 파일을 만듭니다.
"""
import os
import sys

OLD = "https://leejh3233-star.github.io/sobineco-hub"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
        print("usage: python3 tools/switch_domain.py https://your-domain.com")
        sys.exit(1)
    new = sys.argv[1].rstrip("/")
    host = new.split("://", 1)[1].split("/")[0]
    changed = 0
    for dirpath, _dirs, files in os.walk(ROOT):
        if ".git" in dirpath.split(os.sep):
            continue
        for name in files:
            if not name.endswith((".html", ".xml", ".txt", ".md", ".js", ".css")):
                continue
            fp = os.path.join(dirpath, name)
            with open(fp, "r", encoding="utf-8") as f:
                txt = f.read()
            if OLD in txt or "/sobineco-hub/" in txt:
                txt2 = txt.replace(OLD, new).replace("/sobineco-hub/", "/")
                with open(fp, "w", encoding="utf-8") as f:
                    f.write(txt2)
                changed += 1
    with open(os.path.join(ROOT, "CNAME"), "w", encoding="utf-8") as f:
        f.write(host + "\n")
    print(f"replaced in {changed} files; CNAME -> {host}")


if __name__ == "__main__":
    main()
