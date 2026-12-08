#!/usr/bin/env python3
"""Génère le menu (index.html à la racine du dépôt) à partir de menu_data.py et logo.svg."""
import html, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from menu_data import CUISINE, BOISSONS, INFO  # noqa: E402

e = html.escape
logo_src = (HERE / "logo.svg").read_text()
viewbox = re.search(r'viewBox="([^"]+)"', logo_src).group(1)
logo_d = re.search(r' d="([^"]+)"', logo_src).group(1)

WAVE = '<svg class="rule" viewBox="0 0 96 8" aria-hidden="true"><path d="M1 4c6 0 6-3 11.75-3s5.75 6 11.75 6 5.75-6 11.75-6 5.75 6 11.75 6 5.75-6 11.75-6 5.75 6 11.75 6S89 4 95 4"/></svg>'


def price(n):
    return f'<span class="pr">{n}<abbr title="dirhams">Dh</abbr></span>'


def item(name, p, desc, cls="it"):
    d = f'<p class="ds">{e(desc)}</p>' if desc else ""
    return (f'<li class="{cls}"><p class="row"><span class="nm">{e(name)}</span>'
            f'<span class="ld" aria-hidden="true"></span>{price(p)}</p>{d}</li>')


def section(c):
    out = [f'<section class="cat" id="{c["id"]}" aria-labelledby="{c["id"]}-h">',
           f'<div class="ch"><h3 id="{c["id"]}-h" tabindex="-1">{e(c["title"])}</h3>{WAVE}']
    if c.get("note"):
        out.append(f'<p class="note">{e(c["note"])}</p>')
    out.append('</div>')
    plain = all(not d for _, _, d in c["items"])
    out.append(f'<ul class="items{" short" if plain else ""}">' + "".join(item(*i) for i in c["items"]) + "</ul>")
    if c.get("sub"):
        s = c["sub"]
        out.append(f'<div class="sub"><h4>{e(s["title"])}</h4><ul class="items short">'
                   + "".join(item(n, p, d, "it ice") for n, p, d in s["items"]) + "</ul></div>")
    if c.get("footnote"):
        out.append('<p class="foot">' + "<br>".join(e(x) for x in c["footnote"]) + "</p>")
    out.append("</section>")
    return "".join(out)


def navlist(cats):
    return "<ul>" + "".join(f'<li><a href="#{c["id"]}">{e(c["nav"])}</a></li>' for c in cats) + "</ul>"


tel = lambda n: "+212" + n.replace(" ", "")[1:]
phones = "".join(f'<li><a href="tel:{tel(p)}">{e(p)}</a></li>' for p in INFO["phones"])

page = (HERE / "template.html").read_text()
page = (page.replace("{{VIEWBOX}}", viewbox).replace("{{LOGO_D}}", logo_d)
        .replace("{{NAV_CUISINE}}", navlist(CUISINE)).replace("{{NAV_BOISSONS}}", navlist(BOISSONS))
        .replace("{{CUISINE}}", "".join(section(c) for c in CUISINE))
        .replace("{{BOISSONS}}", "".join(section(c) for c in BOISSONS))
        .replace("{{PHONES}}", phones).replace("{{ADDRESS}}", e(INFO["address"]))
        .replace("{{NAME}}", e(INFO["name"])).replace("{{TAGLINE}}", e(INFO["tagline"])))
assert "{{" not in page, re.findall(r"\{\{\w+\}\}", page)
OUT = HERE.parent.parent / "index.html"  # le menu est servi à la racine du site
OUT.write_text(page)
(HERE / "menu.json").write_text(json.dumps({"cuisine": CUISINE, "boissons": BOISSONS, "info": INFO}, ensure_ascii=False, indent=1))
print("index.html", len(page.encode()), "octets")
