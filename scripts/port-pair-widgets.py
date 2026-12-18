#!/usr/bin/env python3
"""
Ports "big + mini" widgets from the Discount Widgets design canvas (page "Bestsellers 2")
into React modules for src/components/widgets/pair/PairWidget.tsx.

Every design file in that set shares one template; only the palette, fonts, copy, the
drawing and its `W` scene block differ. This script pulls those parts out, checks that the
rest of the file matches the shared template (so nothing is silently dropped), and writes
src/components/widgets/pair/<Name>.tsx.

Usage: python3 scripts/port-pair-widgets.py      (sources live in design-source/bestsellers/)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design-source" / "bestsellers"
OUT = ROOT / "src" / "components" / "widgets" / "pair"

# Component name -> design file. Add a row here to port another widget.
WIDGETS = {
    # name: (design file, product, action, category slug from src/lib/catalog.ts)
    "CookieDunk": ("BnCkDunkPair", "Cookies", "dunk in milk", "food-drink"),
    "SkateCrates": ("BnSkOlliePair", "Skateboards", "jump the crates", "sports"),
    "CardHolo": ("BnTcHoloPair", "Trading cards", "tilt for the holo shine", "toys-hobbies"),
    "FlowerSun": ("BnFlSunPair", "Flowers", "turn to the sun", "home-garden"),
    "CollarLight": ("BnDcLedPair", "Dog collars", "light up the collar", "pets-animals"),
    "WatchGlow": ("BnWatLumePair", "Watches", "glow in the dark", "clothing-accessories"),
}

CTX_NAMES = ["t", "f", "tiers", "next", "p", "nq", "done", "no", "pul", "qN", "qPu", "P", "lr", "sm", "sg", "mx", "it"]


def one(pattern, s, what, flags=0):
    m = re.search(pattern, s, flags)
    if not m:
        sys.exit(f"could not find {what}")
    return m


# ---------------------------------------------------------------- SVG markup -> JSX

TOKEN = re.compile(r'<(/?)([A-Za-z][\w:-]*)((?:\s+[\w:-]+="[^"]*")*)\s*(/?)>|([^<]+)', re.S)
ATTR = re.compile(r'([\w:-]+)="([^"]*)"')
HOLE = re.compile(r"\{\{\s*([\w.]+)\s*\}\}")
VOID = {"path", "circle", "ellipse", "rect", "line", "polyline", "polygon", "stop", "use", "image"}


def parse(markup):
    root = {"tag": None, "attrs": [], "kids": []}
    stack = [root]
    for m in TOKEN.finditer(markup):
        close, tag, attrs, selfclose, text = m.groups()
        if text is not None:
            if text.strip():
                stack[-1]["kids"].append(text)
            continue
        if close:
            if stack[-1]["tag"] != tag:
                sys.exit(f"mismatched </{tag}> (open: {stack[-1]['tag']})")
            stack.pop()
            continue
        node = {"tag": tag, "attrs": ATTR.findall(attrs or ""), "kids": []}
        stack[-1]["kids"].append(node)
        if not selfclose and tag not in VOID:
            stack.append(node)
        elif not selfclose and tag in VOID:
            stack.append(node)  # closed explicitly in the source (<path ...></path>)
    if len(stack) != 1:
        sys.exit("unclosed elements in art markup")
    return root["kids"]


def jsx_name(attr):
    if attr == "class":
        return "className"
    if attr.startswith(("aria-", "data-")):
        return attr
    if attr == "xlink:href":
        return "href"
    return re.sub(r"[-:]([a-z])", lambda m: m.group(1).upper(), attr)


def value_expr(name, value):
    """Return the JSX attribute value for an attribute string with {{holes}} and #id refs."""
    uses_id = name == "id" or "url(#" in value or (name in ("href", "xlink:href") and value.startswith("#"))
    if name == "id":
        value = "${uid}-" + value
    value = re.sub(r"url\(#([\w-]+)\)", r"url(#${uid}-\1)", value)
    if name in ("href", "xlink:href") and value.startswith("#"):
        value = "#${uid}-" + value[1:]
    holes = HOLE.findall(value)
    if name == "style":
        tpl = HOLE.sub(lambda m: "${" + m.group(1) + "}", value).replace("`", "\\`")
        return "{css(`" + tpl + "`)}"
    if not holes and not uses_id:
        return '"' + value + '"'
    whole = HOLE.fullmatch(value)
    if whole and not uses_id:
        return "{" + whole.group(1) + "}"
    tpl = HOLE.sub(lambda m: "${" + m.group(1) + "}", value).replace("`", "\\`")
    return "{`" + tpl + "`}"


def emit(nodes, depth, ind):
    out = []
    pad = "  " * ind
    for n in nodes:
        if isinstance(n, str):
            text = n.strip()
            parts = HOLE.split(text)
            s = "".join(("{" + p + "}") if i % 2 else re.sub(r"([{}<>])", r"{'\1'}", p) for i, p in enumerate(parts))
            out.append(pad + s)
            continue
        tag, attrs = n["tag"], dict(n["attrs"])
        if tag == "sc-for":
            lst = HOLE.fullmatch(attrs["list"]).group(1)
            var, idx = attrs["as"], f"i{depth}"
            out.append(f"{pad}{{({lst} as SceneItem[]).map(({var}: SceneVal, {idx}: number) => (")
            out.append(f"{pad}  <Fragment key={{{idx}}}>")
            out += emit(n["kids"], depth + 1, ind + 2)
            out.append(f"{pad}  </Fragment>")
            out.append(f"{pad}))}}")
            continue
        if tag == "sc-if":
            cond = HOLE.fullmatch(attrs["value"]).group(1)
            out.append(f"{pad}{{{cond} && (")
            out.append(f"{pad}  <>")
            out += emit(n["kids"], depth, ind + 2)
            out.append(f"{pad}  </>")
            out.append(f"{pad})}}")
            continue
        a = " ".join(f"{jsx_name(k)}={value_expr(k, v)}" for k, v in n["attrs"])
        open_ = f"<{tag}{(' ' + a) if a else ''}"
        if not n["kids"]:
            out.append(f"{pad}{open_} />")
        else:
            out.append(f"{pad}{open_}>")
            out += emit(n["kids"], depth, ind + 1)
            out.append(f"{pad}</{tag}>")
    return out


# ---------------------------------------------------------------- scene JS -> TS

def scene_ts(body):
    # Annotate parameters of locally declared arrow functions (all numeric in these designs).
    def ann(m):
        name, params = m.group(1), m.group(2) or m.group(3)
        typed = ", ".join(f"{p.strip()}: number" for p in params.split(","))
        return f"const {name} = ({typed}) =>"

    body = re.sub(r"const (\w+) = (?:\(([\w\s,]+)\)|(\w+)) =>", ann, body)
    body = re.sub(r"\bconst (\w+) = \[\];", r"const \1: SceneVal[] = [];", body)
    body = re.sub(r",\s*(\w+) = \[\],", r", \1: number[] = [],", body)
    return body


# ---------------------------------------------------------------- shared-template check

def normalise(s, spec):
    for k in ("accentColor", "ink", "card", "stage", "playHover"):
        s = s.replace(spec[k], "{" + k + "}")
    s = s.replace(spec["headFont"], "{headFont}")
    return s


def extract(fn):
    s = (SRC / f"{fn}.dc.html").read_text()
    spec = {}
    spec["card"], spec["ink"] = one(r'border-radius: 18px; background: (#\w{6}); box-shadow: 0 18px 40px rgba\(0,0,0,0.16\); color: (#\w{6})">', s, "card colours").groups()
    spec["accentColor"] = one(r"accent-color:(#\w{6})\}", s, "accent").group(1)
    spec["playHover"] = one(r":hover\{background:(#\w{6})\}", s, "play hover").group(1)
    spec["stage"] = one(r"height: 700px; box-sizing: border-box; background-color: (#\w{6})", s, "stage").group(1)
    spec["headFont"] = one(r'<span style="(font-family: [^;]+; font-weight: \d+); font-size: calc\(30px', s, "head font").group(1)
    spec["unit"] = one(r'opacity: 0.75">([^<]+)</span>', s, "unit").group(1)
    spec["nextVerb"] = one(r'<span style="font-size: 11px; line-height: 1.4">([^<]+) <b', s, "next verb").group(1)
    spec["maxTitle"] = one(r'line-height: 1.1; color: #\w{6}">([^<]+)</span>', s, "max title").group(1)
    spec["maxSub"] = one(r'<span style="font-size: 10px; line-height: 1.5">([^<]+)</span>', s, "max sub").group(1)
    spec["miniTf"] = one(r'<g><g transform="(translate\(38 36\)[^"]+)">', s, "mini transform").group(1)
    spec["fonts"] = one(r'css2\?family=([^"]+)&amp;display=swap', s, "fonts").group(1).replace("&amp;", "&")
    art = one(r'<svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true" style="position: absolute; left: 0; top: 0; overflow: visible">\n(.*?)\n      <sc-for list="\{\{tk\}\}"', s, "art", re.S).group(1)
    scene = one(r"const W = \(\(\) => \{\n(.*?)\n    \}\)\(\);", s, "scene", re.S).group(1)

    # Everything else must match the reference file once these parts are blanked out.
    rest = s.replace(art, "{art}").replace(scene, "{scene}")
    rest = re.sub(r"<title>.*?</title>", "", rest)
    rest = re.sub(r"<link href=[^>]+>", "", rest)
    rest = re.sub(r"dw-(range|play)-\w+", r"dw-\1", rest)
    for k in ("unit", "nextVerb", "maxTitle", "maxSub", "miniTf"):
        rest = rest.replace(spec[k], "{" + k + "}")
    rest = normalise(rest, spec)
    return spec, art, scene, rest


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    ref = None
    fonts = set()
    index = []
    for name, (fn, product, action, category) in WIDGETS.items():
        spec, art, scene, rest = extract(fn)
        index.append((name, product, action, category, spec["stage"]))
        if ref is None:
            ref = rest
        elif rest != ref:
            import difflib
            diff = "\n".join(list(difflib.unified_diff(ref.splitlines(), rest.splitlines(), lineterm="", n=0))[:20])
            sys.exit(f"{fn} differs from the shared template:\n{diff}")
        fonts.add(spec["fonts"])

        used = [n for n in CTX_NAMES if re.search(r"(?<![\w.'])" + re.escape(n) + r"\b(?!')", scene)]
        jsx = "\n".join(emit(parse(art), 1, 3))
        needs_css = "css(`" in jsx
        props = ", ".join(f"{k}: {repr_ts(spec[k])}" for k in ("card", "ink", "accentColor", "stage", "playHover", "headFont", "unit", "nextVerb", "maxTitle", "maxSub", "miniTf"))
        code = f'''"use client";

/* Generated by scripts/port-pair-widgets.py from design-source/bestsellers/{fn}.dc.html. Edit the script, not this file. */
/* eslint-disable @typescript-eslint/no-unused-vars -- the design's scene code keeps a few spare values */

import {{ Fragment }} from "react";
{"import { css } from \"@/lib/css\";" + chr(10) if needs_css else ""}import type {{ WidgetProps }} from "../kit";
import PairWidget, {{ type ArtProps, type PairSpec, type Scene, type SceneCtx, type SceneItem, type SceneVal }} from "./PairWidget";

function scene({{ {", ".join(used)} }}: SceneCtx): Scene {{
{scene_ts(scene)}
}}

function Art({{ {"W, uid" if "uid" in jsx else "W"} }}: ArtProps) {{
  return (
    <>
{jsx}
    </>
  );
}}

const spec: PairSpec = {{ {props}, scene, Art }};

export default function {name}(props: WidgetProps) {{
  return <PairWidget {{...props}} spec={{spec}} />;
}}
'''
        (OUT / f"{name}.tsx").write_text(code)
        print("wrote", name)
    imports = "".join(f'import {n} from "./{n}";\n' for n, *_ in index)
    rows = "".join(f'  {{ name: "{n}", Widget: {n}, product: "{pr}", action: "{a}", category: "{c}", stage: "{st}" }},\n' for n, pr, a, c, st in index)
    (OUT / "index.ts").write_text(f"""/* Generated by scripts/port-pair-widgets.py. Edit the script, not this file. */

import type {{ ComponentType }} from "react";
import type {{ WidgetProps }} from "../kit";
{imports}
export type PairWidgetInfo = {{
  name: string;
  Widget: ComponentType<WidgetProps>;
  product: string;
  action: string;
  /** Category slug in src/lib/catalog.ts */
  category: string;
  /** Backdrop colour from the design */
  stage: string;
}};

export const pairWidgets: PairWidgetInfo[] = [
{rows}];
""")
    print("fonts:", sorted(fonts))


def repr_ts(v):
    return '"' + v.replace("\\", "\\\\").replace('"', '\\"') + '"'


if __name__ == "__main__":
    main()
