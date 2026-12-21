#!/usr/bin/env python3
"""
HTML -> JSX converter for the Dental Fit static site.

The static site's HTML was hand-authored (not user input), so the set of
constructs it uses is small and known: standard tags, inline SVG with a
handful of kebab-case presentation attributes, inline style="" strings,
data-*/aria-* attributes, and a few void elements written the HTML5 way
(without a self-closing slash). This walks the parsed tree and emits valid
JSX rather than trying to regex the raw markup.
"""
import re
from bs4 import BeautifulSoup, Comment, NavigableString

VOID_TAGS = {"img", "input", "br", "hr", "area", "base", "col", "embed",
             "link", "meta", "param", "source", "track", "wbr"}

# bs4's html.parser also lowercases TAG names, which breaks case-sensitive
# SVG element names. Restore the ones this project's icon sprite uses.
RESTORE_TAG_CASE = {
    "lineargradient": "linearGradient",
    "radialgradient": "radialGradient",
    "fedropshadow": "feDropShadow",
    "fegaussianblur": "feGaussianBlur",
    "feoffset": "feOffset",
    "femerge": "feMerge",
    "femergenode": "feMergeNode",
    "fecolormatrix": "feColorMatrix",
    "fecomposite": "feComposite",
    "feblend": "feBlend",
    "feflood": "feFlood",
    "clippath": "clipPath",
    "textpath": "textPath",
    "animatetransform": "animateTransform",
    "animatemotion": "animateMotion",
}

ATTR_RENAME = {
    "class": "className",
    "for": "htmlFor",
    "fill-opacity": "fillOpacity",
    "flood-color": "floodColor",
    "flood-opacity": "floodOpacity",
    "stop-color": "stopColor",
    "stop-opacity": "stopOpacity",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-opacity": "strokeOpacity",
    "stroke-width": "strokeWidth",
    "stroke-dasharray": "strokeDasharray",
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "clip-path": "clipPath",
    "referrerpolicy": "referrerPolicy",
    "crossorigin": "crossOrigin",
    "autofocus": "autoFocus",
    "readonly": "readOnly",
    "tabindex": "tabIndex",
    "frameborder": "frameBorder",
    "allowfullscreen": "allowFullScreen",
    "autoplay": "autoPlay",
    "playsinline": "playsInline",
    "novalidate": "noValidate",
    "accesskey": "accessKey",
    "contenteditable": "contentEditable",
    "spellcheck": "spellCheck",
    "maxlength": "maxLength",
    "minlength": "minLength",
    "colspan": "colSpan",
    "rowspan": "rowSpan",
    "cellpadding": "cellPadding",
    "cellspacing": "cellSpacing",
    "usemap": "useMap",
    "datetime": "dateTime",
    "enctype": "encType",
    "formaction": "formAction",
    "http-equiv": "httpEquiv",
    "hreflang": "hrefLang",
    "role": "role",
}

# attributes that must never be touched even though they look kebab-case
KEEP_AS_IS_PREFIXES = ("data-", "aria-")

# bs4's html.parser lowercases all attribute NAMES (HTML attributes are
# case-insensitive), which silently breaks case-sensitive SVG attributes.
# Restore the correct casing for the ones this project actually uses.
RESTORE_CASE = {
    "viewbox": "viewBox",
    "stddeviation": "stdDeviation",
    "preserveaspectratio": "preserveAspectRatio",
    "gradienttransform": "gradientTransform",
    "gradientunits": "gradientUnits",
    "patterntransform": "patternTransform",
    "patternunits": "patternUnits",
    "patterncontentunits": "patternContentUnits",
    "markerwidth": "markerWidth",
    "markerheight": "markerHeight",
    "markerunits": "markerUnits",
    "spreadmethod": "spreadMethod",
    "baseprofile": "baseProfile",
}

JSX_RESERVED_ESCAPE = str.maketrans({"{": "&#123;", "}": "&#125;"})


def css_prop_to_camel(prop):
    prop = prop.strip()
    if prop.startswith("--"):
        return prop  # CSS custom property: keep literal
    parts = prop.split("-")
    return parts[0] + "".join(p.capitalize() for p in parts[1:])


def style_str_to_jsx_obj(style_str):
    decls = [d.strip() for d in style_str.split(";") if d.strip()]
    pairs = []
    for d in decls:
        if ":" not in d:
            continue
        prop, val = d.split(":", 1)
        prop = prop.strip()
        val = val.strip().replace("'", "\\'")
        key = css_prop_to_camel(prop)
        if key.startswith("--"):
            pairs.append(f"'{key}': '{val}'")
        else:
            pairs.append(f"{key}: '{val}'")
    return "{{" + ", ".join(pairs) + "}}"


def attr_to_jsx(name, value):
    lname = name.lower()
    if lname.startswith(KEEP_AS_IS_PREFIXES):
        jsx_name = name
    elif lname in ATTR_RENAME:
        jsx_name = ATTR_RENAME[lname]
    elif lname in RESTORE_CASE:
        jsx_name = RESTORE_CASE[lname]
    else:
        jsx_name = name
    if jsx_name == "style":
        return f"style={style_str_to_jsx_obj(value)}"
    if value is None:
        return jsx_name
    if isinstance(value, list):  # bs4 gives multi-valued attrs (like class) as list
        value = " ".join(value)
    value = value.replace("&", "&amp;").replace('"', "&quot;")
    return f'{jsx_name}="{value}"'


def render_children(node, indent):
    return "".join(render_node(c, indent) for c in node.children)


def render_node(node, indent=0):
    pad = "  " * indent
    if isinstance(node, Comment):
        text = node.strip()
        return f"{pad}{{/* {text} */}}\n" if text else ""
    if isinstance(node, NavigableString):
        text = str(node)
        if not text.strip():
            return ""
        text = text.translate(JSX_RESERVED_ESCAPE)
        # collapse runs of internal whitespace/newlines from the source's
        # own indentation down to single spaces, like HTML rendering does
        text = re.sub(r"[ \t\n]+", " ", text)
        return f"{pad}{text}\n"

    tag = RESTORE_TAG_CASE.get(node.name, node.name)
    # special-case: <input ... value="50"> becomes an uncontrolled input
    # (defaultValue) since a vanilla-JS drag-compare slider drives it
    # directly via the DOM, not React state.
    attrs = []
    for k, v in node.attrs.items():
        if tag == "input" and k == "value":
            k = "defaultValue"
        attrs.append(attr_to_jsx(k, v))
    attr_str = (" " + " ".join(attrs)) if attrs else ""

    children = list(node.children)
    has_real_children = any(
        (isinstance(c, NavigableString) and c.strip()) or not isinstance(c, NavigableString)
        for c in children
    )

    if tag in VOID_TAGS or not has_real_children:
        return f"{pad}<{tag}{attr_str} />\n"

    inner = render_children(node, indent + 1)
    return f"{pad}<{tag}{attr_str}>\n{inner}{pad}</{tag}>\n"


def convert_fragment(html_fragment):
    """Convert an HTML fragment (multiple sibling top-level tags allowed)
    into a JSX expression string wrapped in a React Fragment."""
    soup = BeautifulSoup(html_fragment, "html.parser")
    body_nodes = [c for c in soup.contents]
    inner = "".join(render_node(n, 2) for n in body_nodes)
    return f"<>\n{inner}</>"


if __name__ == "__main__":
    import sys
    print(convert_fragment(open(sys.argv[1]).read()))
