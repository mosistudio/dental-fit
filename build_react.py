#!/usr/bin/env python3
"""
Drives the HTML->JSX conversion (convert.py) to turn the static Dental Fit
site into a Next.js (App Router) project: one page.js per route, shared
layout components for the header/drawer/footer/mobile bar/icon sprite/
ambient background, and metadata pulled straight from each built page's
own <head> (title/description/OG) so nothing has to be re-typed by hand.
"""
import os, re, json
from bs4 import BeautifulSoup
from convert import convert_fragment

STATIC_ROOT = os.path.join(os.path.dirname(__file__), "..", "dentalfit-site")
REACT_ROOT = os.path.dirname(__file__)
CONTENT_DIR = os.path.join(STATIC_ROOT, "content")
PARTIALS_DIR = os.path.join(STATIC_ROOT, "partials")
APP_DIR = os.path.join(REACT_ROOT, "app")
COMPONENTS_DIR = os.path.join(REACT_ROOT, "src", "components")

# route -> (canonical path segments for app/ dir, content html source)
# "content" sources come straight from content/*.html; "built" sources are
# extracted from the already-verified static build's own output (used for
# the 11 generated treatment-detail pages and 7 generated utility shells,
# which exist only as Python-generated HTML, not hand-written fragments).
HAND_WRITTEN = {
    "/": "home_main.html",
    "/about": "about_main.html",
    "/treatments": "treatments_main.html",
    "/kids": "kids_main.html",
    "/team": "team_main.html",
    "/team/dr-sangeetha-priya": "dr-sangeetha_main.html",
    "/smile-gallery": "gallery_main.html",
    "/reviews": "reviews_main.html",
    "/contact": "contact_main.html",
}

BUILT_ONLY = [
    "/treatments/dental-implants",
    "/treatments/clear-aligners",
    "/treatments/smile-makeover-veneers",
    "/treatments/full-mouth-rehabilitation",
    "/treatments/root-canal-treatment",
    "/treatments/gum-treatment",
    "/treatments/wisdom-tooth-removal",
    "/treatments/kids-dentistry",
    "/treatments/teeth-whitening",
    "/treatments/braces",
    "/treatments/general-dentistry",
    "/treatments/dental-implants/cost",
    "/fees-and-payment",
    "/emergency-dentist-electronic-city",
    "/areas/electronic-city-phase-1",
    "/areas/electronic-city-phase-2",
    "/privacy-policy",
    "/terms",
]

ALL_ROUTES = list(HAND_WRITTEN.keys()) + BUILT_ONLY


def route_to_app_dir(route):
    if route == "/":
        return APP_DIR
    return os.path.join(APP_DIR, route.strip("/"))


def route_to_out_html(route):
    if route == "/":
        return os.path.join(STATIC_ROOT, "index.html")
    return os.path.join(STATIC_ROOT, route.strip("/"), "index.html")


def get_metadata_from_built(route):
    with open(route_to_out_html(route), encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    title = soup.title.string if soup.title else "Dental Fit"
    desc_tag = soup.find("meta", attrs={"name": "description"})
    desc = desc_tag["content"] if desc_tag else ""
    og_img = soup.find("meta", attrs={"property": "og:image"})
    robots_tag = soup.find("meta", attrs={"name": "robots"})
    robots = robots_tag["content"] if robots_tag else "index,follow"
    return {
        "title": title,
        "description": desc,
        "og_image": og_img["content"] if og_img else None,
        "robots": robots,
    }


def get_schema_from_built_home():
    with open(route_to_out_html("/"), encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    tag = soup.find("script", attrs={"type": "application/ld+json"})
    return tag.string if tag else None


def esc_js_string(s):
    return json.dumps(s or "")


ASSET_PATH_RE = re.compile(r'(src|href)="(?:\.\./)*(assets/|css/|js/)')


def normalize_asset_paths(html):
    """The static site writes asset paths relative to each page's own
    depth (bare `assets/...` in the source content, or `../../assets/...`
    once the static builder rewrites them per route). Next.js serves
    everything in public/ from the site root regardless of route depth,
    so every one of those becomes a plain root-absolute `/assets/...`."""
    return ASSET_PATH_RE.sub(r'\1="/\2', html)


SITE_URL = "https://www.dentalfit.in"


def write_page(route):
    app_dir = route_to_app_dir(route)
    os.makedirs(app_dir, exist_ok=True)

    if route in HAND_WRITTEN:
        src_path = os.path.join(CONTENT_DIR, HAND_WRITTEN[route])
        with open(src_path, encoding="utf-8") as f:
            fragment_html = f.read()
    else:
        with open(route_to_out_html(route), encoding="utf-8") as f:
            soup = BeautifulSoup(f.read(), "html.parser")
        main = soup.find("main", id="main")
        fragment_html = "".join(str(c) for c in main.contents)

    fragment_html = normalize_asset_paths(fragment_html)
    jsx_body = convert_fragment(fragment_html)
    meta = get_metadata_from_built(route)
    canonical = SITE_URL + (route if route != "/" else "")

    schema_block = ""
    if route == "/":
        schema_json = get_schema_from_built_home()
        if schema_json:
            schema_block = (
                "\n      <script\n"
                "        type=\"application/ld+json\"\n"
                f"        dangerouslySetInnerHTML={{{{ __html: {esc_js_string(schema_json)} }}}}\n"
                "      />"
            )

    og_image = meta["og_image"] or "assets/tooth-glass.png"
    if not og_image.startswith("http"):
        og_image = SITE_URL + "/" + og_image.lstrip("/")

    out = f'''export const metadata = {{
  title: {esc_js_string(meta["title"])},
  description: {esc_js_string(meta["description"])},
  robots: {esc_js_string(meta["robots"])},
  alternates: {{ canonical: {esc_js_string(canonical)} }},
  openGraph: {{
    title: {esc_js_string(meta["title"])},
    description: {esc_js_string(meta["description"])},
    url: {esc_js_string(canonical)},
    siteName: "Dental Fit",
    images: [{esc_js_string(og_image)}],
    locale: "en_IN",
    type: "website",
  }},
}};

export default function Page() {{
  return (
    <>
      {jsx_body}
{schema_block}
    </>
  );
}}
'''
    with open(os.path.join(app_dir, "page.js"), "w", encoding="utf-8") as f:
        f.write(out)


def write_not_found():
    """Next.js's convention for a 404 is app/not-found.js (not a /404
    route) — it's rendered automatically for any unmatched URL."""
    with open(os.path.join(STATIC_ROOT, "404.html"), encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
    main = soup.find("main", id="main")
    fragment_html = "".join(str(c) for c in main.contents)
    fragment_html = normalize_asset_paths(fragment_html)
    jsx_body = convert_fragment(fragment_html)
    out = f'''export const metadata = {{
  title: "Page Not Found — Dental Fit",
  robots: "noindex,follow",
}};

export default function NotFound() {{
  return (
    <>
      {jsx_body}
    </>
  );
}}
'''
    with open(os.path.join(APP_DIR, "not-found.js"), "w", encoding="utf-8") as f:
        f.write(out)


def write_partial_component(name, src_filename, wrapper_tag=None):
    with open(os.path.join(PARTIALS_DIR, src_filename), encoding="utf-8") as f:
        html = f.read()
    html = normalize_asset_paths(html)
    jsx = convert_fragment(html)
    out = f'''export default function {name}() {{
  return (
    {jsx}
  );
}}
'''
    os.makedirs(COMPONENTS_DIR, exist_ok=True)
    with open(os.path.join(COMPONENTS_DIR, f"{name}.js"), "w", encoding="utf-8") as f:
        f.write(out)


if __name__ == "__main__":
    os.makedirs(APP_DIR, exist_ok=True)
    os.makedirs(COMPONENTS_DIR, exist_ok=True)

    write_partial_component("IconSprite", "icons.html")
    write_partial_component("Atmos", "atmos.html")
    write_partial_component("SiteHeader", "header.html")
    write_partial_component("SiteDrawer", "drawer.html")
    write_partial_component("SiteFooter", "footer.html")
    write_partial_component("MobileBar", "mobilebar.html")

    for route in ALL_ROUTES:
        write_page(route)
        print(f"wrote {route}")

    write_not_found()
    print("wrote /404 (as app/not-found.js)")

    print(f"\nDone: {len(ALL_ROUTES)} routes converted.")
