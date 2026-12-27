#!/usr/bin/env python3
"""Automated accessibility audit for Swara & Parampara using axe-core + Playwright."""
import http.server
import os
import socketserver
import sys
import threading
from playwright.sync_api import sync_playwright

DIST_DIR = os.path.abspath("dist")
AXE_JS_PATH = os.path.abspath("node_modules/axe-core/axe.min.js")
TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def log_message(self, format, *args):
        pass


def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, f"http://127.0.0.1:{port}/"


def run_axe(page, label, violations_out):
    res = page.evaluate(
        """async (tags) => axe.run(document, { runOnly: { type: 'tag', values: tags } })""",
        TAGS,
    )
    for v in res["violations"]:
        violations_out.append(
            {
                "state": label,
                "id": v["id"],
                "impact": v["impact"],
                "help": v["help"],
                "count": len(v["nodes"]),
                "sample": v["nodes"][0]["target"] if v["nodes"] else [],
                "html": v["nodes"][0]["html"][:140] if v["nodes"] else "",
            }
        )


def main():
    if not os.path.isdir(DIST_DIR):
        print("dist/ not found; run npm run build first.", file=sys.stderr)
        sys.exit(2)
    with open(AXE_JS_PATH, encoding="utf-8") as f:
        axe_source = f.read()

    httpd, base_url = start_server()
    violations = []
    overflow_issues = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            for vp_name, vp, is_touch in (
                ("mobile", {"width": 390, "height": 844}, True),
                ("desktop", {"width": 1280, "height": 800}, False),
            ):
                ctx = browser.new_context(viewport=vp, has_touch=is_touch, is_mobile=is_touch, bypass_csp=True)
                page = ctx.new_page()
                page.goto(base_url, wait_until="networkidle")
                page.add_script_tag(content=axe_source)
                page.wait_for_timeout(300)

                run_axe(page, f"{vp_name}:learn", violations)

                # Switch through tabs
                nav = page.locator('nav[aria-label="Primary sections"] button')
                count = nav.count()
                for idx in range(1, count):
                    btn = nav.nth(idx)
                    txt = (btn.text_content() or f"tab-{idx}").strip()[:24]
                    btn.click()
                    page.wait_for_timeout(250)
                    run_axe(page, f"{vp_name}:{txt}", violations)
                    if vp_name == "mobile":
                        sw = page.evaluate(
                            "() => ({ s: document.documentElement.scrollWidth, w: window.innerWidth })"
                        )
                        if sw["s"] > sw["w"] + 1:
                            overflow_issues.append((f"{vp_name}:{txt}", sw))

                # Also check Taal sub-tab inside Raga & Taal Lab
                page.locator('nav[aria-label="Primary sections"] button:has-text("Raga")').click()
                page.wait_for_timeout(200)
                taal_tab = page.locator('button[role="tab"]:has-text("Taal")')
                if taal_tab.count() > 0:
                    taal_tab.first.click()
                    page.wait_for_timeout(250)
                    run_axe(page, f"{vp_name}:taal-lab", violations)

                ctx.close()

            # Screen-reader handoff smoke test (Playwright aria_snapshot + CDP AXTree + aria-live)
            ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, bypass_csp=True)
            page = ctx.new_page()
            cdp = ctx.new_cdp_session(page)
            cdp.send("Accessibility.enable")
            page.goto(base_url, wait_until="networkidle")
            page.wait_for_timeout(300)

            full_ax = cdp.send("Accessibility.getFullAXTree")
            roles = {(n.get("role") or {}).get("value", "") for n in full_ax.get("nodes", [])}
            has_live_region = page.evaluate("() => Boolean(document.querySelector('[aria-live=\"polite\"]'))")
            has_lang_hi = page.evaluate("() => document.querySelectorAll('[lang=\"hi\"]').length > 0")
            main_snapshot = page.locator("main").aria_snapshot()
            sr_checks = {
                "hasMainLandmark": "main" in roles,
                "hasNavigationLandmark": "navigation" in roles,
                "hasHeading": "heading" in roles and "heading" in main_snapshot,
                "hasPoliteLiveRegion": has_live_region,
                "hasLangHi": has_lang_hi,
            }
            print(f"SR_HANDOFF_SMOKE_TEST: {sr_checks}")
            sr_issues = [k for k, ok in sr_checks.items() if not ok]
            ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(f"AXE VIOLATIONS: {len(violations)}")
    for v in violations:
        print(f"  [{v['impact']}] {v['state']} -> {v['id']} ({v['count']}): {v['help']}")
        print(f"      target={v['sample']} html={v['html']}")
    if overflow_issues:
        print(f"OVERFLOW ISSUES: {overflow_issues}")
    if sr_issues:
        print(f"SR HANDOFF ISSUES: {sr_issues}")
    if violations or overflow_issues or sr_issues:
        sys.exit(1)
    print("PASS: Zero axe-core violations and screen-reader handoff smoke test passed!")


if __name__ == "__main__":
    main()
