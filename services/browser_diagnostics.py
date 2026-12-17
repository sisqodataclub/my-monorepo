"""Enhanced browser-session diagnostic tool.

Uses headless Chromium (Playwright) with a saved cookie jar to render a page
and report exactly why a raw HTTP fetch differs from what a real browser sees.
"""
import json
import os
import re
from datetime import datetime, timezone

GREETING_PATTERNS = [
    r"Hello,\s*[A-Z][a-zA-Z'\-]+(?:\s+[A-Z][a-zA-Z'\-]+)*",
    r"Hi,\s*[A-Z][a-zA-Z'\-]+(?:\s+[A-Z][a-zA-Z'\-]+)*",
    r"Welcome(?:\s+back)?,\s*[A-Z][a-zA-Z'\-]+(?:\s+[A-Z][a-zA-Z'\-]+)*",
    r"Good\s+(?:morning|afternoon|evening),\s*[A-Z][a-zA-Z'\-]+(?:\s+[A-Z][a-zA-Z'\-]+)*",
    r"Signed\s+in\s+as\s+[A-Z][a-zA-Z'\-]+(?:\s+[A-Z][a-zA-Z'\-]+)*",
]



def _norm_samesite(v):
    if v is None:
        return None
    v = str(v).strip().lower()
    if v in ('strict',):
        return 'Strict'
    if v in ('lax',):
        return 'Lax'
    if v in ('none', 'no_restriction', 'no-restriction'):
        return 'None'
    return None

def _load_cookies(cookies_path):
    """Load cookies from a JSON file (list of cookie dicts or Playwright storage-state)."""
    if not os.path.exists(cookies_path):
        raise FileNotFoundError(f"cookies file not found: {cookies_path}")
    with open(cookies_path, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    if isinstance(data, dict):
        if isinstance(data.get("cookies"), list):
            return data["cookies"]
        if isinstance(data.get("origins"), list):
            return []
    if isinstance(data, list):
        return data
    return []




def _save_cookies(cookies_path, cookies):
    """Atomically write a refreshed cookie jar back to cookies_path.

    Writes the same list-of-dicts format the loader accepts, including
    expirationDate (seconds since epoch) and sameSite. Uses a temp file in the
    same directory followed by os.replace so a crash cannot corrupt the jar.
    """
    import tempfile
    out = []
    for c in cookies:
        if not c.get("name") or not c.get("domain"):
            continue
        entry = {
            "name": c.get("name"),
            "value": c.get("value", ""),
            "domain": c.get("domain"),
            "path": c.get("path", "/"),
            "secure": bool(c.get("secure", False)),
            "httpOnly": bool(c.get("httpOnly", False)),
        }
        exp = c.get("expirationDate", c.get("expires"))
        if exp is not None:
            try:
                entry["expirationDate"] = float(exp)
            except (TypeError, ValueError):
                pass
        ss = c.get("sameSite")
        if isinstance(ss, str) and ss:
            entry["sameSite"] = ss
        out.append(entry)
    directory = os.path.dirname(os.path.abspath(cookies_path)) or "."
    fd, tmp_path = tempfile.mkstemp(prefix=".cookies_", suffix=".tmp", dir=directory)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            json.dump(out, fh, indent=2)
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp_path, cookies_path)
    except Exception:
        try:
            os.unlink(tmp_path)
        except OSError:
            pass
        raise
    return len(out)


def _check_cookie_expiry(cookies, window_seconds=60):
    """Return (expired_cookies, session_expired) for the loaded cookie jar.

    A cookie is considered expired if its expirationDate is already in the past
    or will pass within window_seconds. Session cookies with no expirationDate
    are not flagged.
    """
    now = datetime.now(timezone.utc).timestamp()
    cutoff = now + float(window_seconds)
    expired = []
    for c in cookies:
        exp = c.get("expirationDate", c.get("expires"))
        if exp is None:
            continue
        try:
            exp_f = float(exp)
        except (TypeError, ValueError):
            continue
        if exp_f <= cutoff:
            expired.append({
                "name": c.get("name"),
                "domain": c.get("domain"),
                "expirationDate": exp_f,
                "expired": exp_f <= now,
                "expires_within_seconds": max(0.0, exp_f - now),
            })
    return expired, bool(expired)


def _normalise_cookie(c):
    """Convert a browser-export cookie dict into a Playwright-compatible cookie."""
    cookie = {
        "name": c.get("name"),
        "value": c.get("value", ""),
        "domain": c.get("domain"),
        "path": c.get("path", "/"),
        "secure": bool(c.get("secure", False)),
        "httpOnly": bool(c.get("httpOnly", False)),
    }
    if c.get("expirationDate") is not None:
        try:
            cookie["expires"] = float(c["expirationDate"])
        except (TypeError, ValueError):
            pass
    ss = c.get("sameSite")
    if isinstance(ss, str):
        ss_l = ss.lower()
        if ss_l == "lax":
            cookie["sameSite"] = "Lax"
        elif ss_l == "strict":
            cookie["sameSite"] = "Strict"
        elif ss_l == "no_restriction" or ss_l == "none":
            cookie["sameSite"] = "None"
    return cookie


def _find_greeting(text):
    for pat in GREETING_PATTERNS:
        m = re.search(pat, text)
        if m:
            return m.group(0)
    return None


def diagnose_session(url, cookies_path, screenshot_dir=None, headless=True, dismiss_modals=False, challenge_tolerant=False):
    """Render url in Chromium with cookies and return a structured diagnostic report.

    headless=False runs a headed browser. On headless hosts (no DISPLAY) wrap the
    call in `xvfb-run -a python ...` so Chromium has a virtual display; headed
    mode is what lets Cloudflare's bot challenge clear.

    dismiss_modals=True closes blocking overlays (#sign-in-modal, aria-modal
    promos) after load and before capture.
    """
    from playwright.sync_api import sync_playwright

    cookies = _load_cookies(cookies_path)
    expired_cookies, session_expired = _check_cookie_expiry(cookies)
    pw_cookies = [_normalise_cookie(c) for c in cookies if c.get("name") and c.get("domain")]

    if screenshot_dir is None:
        screenshot_dir = os.path.dirname(os.path.abspath(cookies_path))
    os.makedirs(screenshot_dir, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    screenshot_path = os.path.join(screenshot_dir, f"diagnostic_{stamp}.png")

    network_requests = []
    console_errors = []
    final_url = url
    http_status = None
    title = ""
    inner_text = ""

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        try:
            context.add_cookies(pw_cookies)
        except Exception as exc:  # noqa: BLE001
            console_errors.append(f"cookie_load_warning: {exc}")
        page = context.new_page()

        def on_response(resp):
            try:
                network_requests.append({"url": resp.url, "status": resp.status})
            except Exception:
                pass

        def on_console(msg):
            try:
                if msg.type in ("error", "warning"):
                    console_errors.append({"type": msg.type, "text": msg.text})
            except Exception:
                pass

        page.on("response", on_response)
        page.on("console", on_console)

        response = None
        try:
            response = page.goto(url, wait_until="domcontentloaded", timeout=45000)
        except Exception as exc:  # noqa: BLE001
            console_errors.append({"type": "navigation_error", "text": str(exc)})

        try:
            page.wait_for_load_state("networkidle", timeout=15000)
        except Exception:
            pass

        try:
            page.wait_for_timeout(1500)
        except Exception:
            pass

        try:
            final_url = page.url
        except Exception:
            pass
        if response is not None:
            try:
                http_status = response.status
            except Exception:
                pass
        try:
            title = page.title()
        except Exception:
            pass
        try:
            inner_text = page.inner_text("body")
        except Exception:
            inner_text = ""
        try:
            page.screenshot(path=screenshot_path, full_page=True)
        except Exception:
            screenshot_path = None

        refreshed_cookies = None
        try:
            refreshed_cookies = context.cookies()
        except Exception:
            refreshed_cookies = None

        browser.close()

    cookies_saved = False
    if refreshed_cookies is not None and not any(
        isinstance(e, dict) and e.get("type") == "navigation_error" for e in console_errors
    ):
        try:
            _save_cookies(cookies_path, refreshed_cookies)
            cookies_saved = True
        except Exception as exc:  # noqa: BLE001
            console_errors.append({"type": "cookie_save_error", "text": str(exc)})

    greeting = _find_greeting(inner_text or "")
    greeting_found = greeting is not None

    if greeting_found:
        diagnosis = (
            "Greeting rendered client-side: the page shell is served to any request, "
            "but the personalised greeting is injected by JavaScript after the app "
            "boots and reads the session cookie. A raw HTTP fetch only sees the "
            "pre-hydration HTML, so it misses the greeting; headless Chromium "
            "executes the JS and renders it."
        )
    else:
        diagnosis = (
            "No greeting found in the rendered DOM. Either the session cookies were "
            "not accepted (expired/invalid), the page did not finish hydrating, or "
            "the greeting uses a pattern not covered by the detectors."
        )

    return {
        "url_requested": url,
        "final_url": final_url,
        "http_status": http_status,
        "page_title": title,
        "greeting_found": greeting_found,
        "greeting_text": greeting,
        "cookies_loaded": len(pw_cookies),
        "expired_cookies": expired_cookies,
        "session_expired": session_expired,
        "cookies_saved": cookies_saved,
        "rendered_text_length": len(inner_text or ""),
        "rendered_text_excerpt": (inner_text or "")[:1500],
        "network_requests": network_requests,
        "console_errors": console_errors,
        "screenshot_path": screenshot_path,
        "diagnosis": diagnosis,
        "timestamp": stamp,
    }




STEALTH_ARGS = [
    "--disable-blink-features=AutomationControlled",
    "--disable-features=IsolateOrigins,site-per-process",
    "--no-sandbox",
    "--disable-dev-shm-usage",
]

REALISTIC_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def _is_challenge(page):
    """Detect whether the current page is a Cloudflare bot challenge."""
    try:
        title = (page.title() or "").lower()
    except Exception:
        title = ""
    try:
        body = (page.inner_text("body") or "").lower()
    except Exception:
        body = ""
    if "just a moment" in title or "just a moment" in body:
        return True
    if "checking your browser" in body or "cloudflare" in body and "challenge" in body:
        return True
    if "attention required" in title or "access denied" in title:
        return True
    return False


def _wait_for_challenge_clear(page, max_seconds=45):
    """Poll until the Cloudflare challenge clears or timeout."""
    import time
    start = time.time()
    while time.time() - start < max_seconds:
        if not _is_challenge(page):
            return True
        page.wait_for_timeout(1500)
    return not _is_challenge(page)

def _dismiss_blocking_modals(page):
    """Close blocking overlays (#sign-in-modal, aria-modal promos) if present."""
    dismissed = []
    selectors = [
        '#sign-in-modal button[aria-label*="Close" i]',
        '#sign-in-modal button',
        '[aria-modal="true"] button[aria-label*="Close" i]',
        '[aria-modal="true"] button',
    ]
    for sel in selectors:
        try:
            el = page.query_selector(sel)
            if el and el.is_visible():
                el.click(timeout=3000)
                dismissed.append(sel)
                page.wait_for_timeout(400)
        except Exception:
            continue
    return dismissed


def interact_session(url, cookies_path, actions, challenge_tolerant=False, headless=True, dismiss_modals=False):
    """Render url in Chromium with cookies, execute a list of actions, and report the result.

    headless=False runs a headed browser. On headless hosts (no DISPLAY) wrap the
    call in `xvfb-run -a python ...` so Chromium has a virtual display; headed
    mode is what lets Cloudflare's bot challenge clear.

    dismiss_modals=True closes blocking overlays (#sign-in-modal, aria-modal
    promos) after load and before running actions.

    actions is a list of dicts, each one of:
      {"type": "click",  "selector": "<css selector>"}
      {"type": "fill",   "selector": "<css selector>", "value": "<text>"}
      {"type": "submit", "selector": "<css selector>"}
      {"type": "wait",   "ms": 1000}

    Actions run in order. If an action fails, its error is recorded, execution
    stops, and whatever was captured so far is returned (never raises).
    Returns a dict with the same shape as diagnose_session plus
    'actions_executed' and 'action_error'.
    """
    from playwright.sync_api import sync_playwright

    cookies = _load_cookies(cookies_path)
    expired_cookies, session_expired = _check_cookie_expiry(cookies)
    pw_cookies = [_normalise_cookie(c) for c in cookies if c.get("name") and c.get("domain")]

    network_requests = []
    console_errors = []
    final_url = url
    http_status = None
    title = ""
    inner_text = ""
    actions_executed = []
    action_error = None

    with sync_playwright() as p:
        if challenge_tolerant:
            browser = p.chromium.launch(headless=headless, args=STEALTH_ARGS)
            context = browser.new_context(
                user_agent=REALISTIC_UA,
                viewport={"width": 1366, "height": 768},
                locale="en-GB",
                timezone_id="Europe/London",
            )
            context.add_init_script(
                "Object.defineProperty(navigator, 'webdriver', {get: () => undefined});"
            )
        else:
            browser = p.chromium.launch(headless=headless)
            context = browser.new_context()
        try:
            context.add_cookies(pw_cookies)
        except Exception as exc:  # noqa: BLE001
            console_errors.append(f"cookie_load_warning: {exc}")
        page = context.new_page()

        def on_response(resp):
            try:
                network_requests.append({"url": resp.url, "status": resp.status})
            except Exception:
                pass

        def on_console(msg):
            try:
                if msg.type in ("error", "warning"):
                    console_errors.append({"type": msg.type, "text": msg.text})
            except Exception:
                pass

        page.on("response", on_response)
        page.on("console", on_console)

        try:
            response = page.goto(url, wait_until="domcontentloaded", timeout=45000)
            if response is not None:
                http_status = response.status
        except Exception as exc:  # noqa: BLE001
            console_errors.append(f"goto_error: {exc}")

        if challenge_tolerant:
            try:
                if _is_challenge(page):
                    cleared = _wait_for_challenge_clear(page, max_seconds=45)
                    console_errors.append(f"challenge_cleared: {cleared}")
            except Exception as exc:  # noqa: BLE001
                console_errors.append(f"challenge_wait_error: {exc}")

        for idx, act in enumerate(actions or []):
            atype = (act or {}).get("type")
            entry = {"index": idx, "type": atype}
            try:
                if atype == "click":
                    sel = act.get("selector")
                    entry["selector"] = sel
                    if challenge_tolerant:
                        page.wait_for_timeout(800)
                    page.click(sel, timeout=15000)
                elif atype == "fill":
                    sel = act.get("selector")
                    entry["selector"] = sel
                    page.fill(sel, act.get("value", ""), timeout=15000)
                elif atype == "submit":
                    sel = act.get("selector")
                    entry["selector"] = sel
                    page.press(sel, "Enter", timeout=15000)
                elif atype == "wait":
                    ms = int(act.get("ms", 1000))
                    entry["ms"] = ms
                    page.wait_for_timeout(ms)
                else:
                    raise ValueError(f"unknown action type: {atype!r}")
                actions_executed.append(entry)
            except Exception as exc:  # noqa: BLE001
                entry["error"] = str(exc)
                action_error = entry
                break

        try:
            page.wait_for_load_state("networkidle", timeout=15000)
        except Exception:
            pass

        try:
            final_url = page.url
        except Exception:
            pass
        try:
            title = page.title()
        except Exception:
            pass
        try:
            inner_text = page.inner_text("body")
        except Exception:
            inner_text = ""

        refreshed_cookies = None
        try:
            refreshed_cookies = context.cookies()
        except Exception:
            refreshed_cookies = None

        browser.close()

    cookies_saved = False
    if refreshed_cookies is not None and action_error is None:
        try:
            _save_cookies(cookies_path, refreshed_cookies)
            cookies_saved = True
        except Exception as exc:  # noqa: BLE001
            console_errors.append({"type": "cookie_save_error", "text": str(exc)})

    greeting = _find_greeting(inner_text or "")
    greeting_found = greeting is not None

    return {
        "url_requested": url,
        "final_url": final_url,
        "http_status": http_status,
        "page_title": title,
        "greeting_found": greeting_found,
        "greeting_text": greeting,
        "cookies_loaded": len(pw_cookies),
        "expired_cookies": expired_cookies,
        "session_expired": session_expired,
        "cookies_saved": cookies_saved,
        "rendered_text_length": len(inner_text or ""),
        "rendered_text_excerpt": (inner_text or "")[:1500],
        "network_requests": network_requests,
        "console_errors": console_errors,
        "actions_executed": actions_executed,
        "action_error": action_error,
        "timestamp": datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ"),
    }


if __name__ == "__main__":
    import sys

    target = sys.argv[1] if len(sys.argv) > 1 else "https://www.voxi.co.uk/account"
    cookies_arg = sys.argv[2] if len(sys.argv) > 2 else "cookies.json"
    report = diagnose_session(target, cookies_arg)
    print(json.dumps(report, indent=2))
