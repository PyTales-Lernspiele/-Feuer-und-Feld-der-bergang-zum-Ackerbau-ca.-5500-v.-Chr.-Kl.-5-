"""Abnahme über die normale Spieloberfläche mit Python 3 und Playwright.

    python -m pip install playwright
    python -m playwright install chromium
    python tests/spielwege.py --url https://…/ --alle-mengen

Am Desktop wählt die Tastatur. Das Mobilprofil sendet Touch-Ereignisse in Chromium.
JSON-Protokoll und Bildschirmbilder landen im Verzeichnis von --artifacts.
"""

import argparse
import json
import os
import re
from collections import defaultdict
from pathlib import Path
from typing import NamedTuple
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--url", default=os.getenv("BASE_URL", "http://127.0.0.1:3000/"))
parser.add_argument(
    "--browser",
    default=os.getenv("CHROMIUM_PATH"),
    help="Optionaler Pfad zu einem installierten Chromium oder Chrome.",
)
parser.add_argument(
    "--artifacts",
    type=Path,
    default=Path("test-results"),
    help="Ziel für Bildschirmbilder und JSON-Protokoll.",
)
parser.add_argument("--mode", choices=["desktop", "handy", "beide"], default="beide")
parser.add_argument("--runs", type=int, default=8)
parser.add_argument("--start", type=int, default=0)
parser.add_argument("--breite", type=int, default=None)
parser.add_argument("--alle-mengen", action="store_true")
args = parser.parse_args()
if not 0 <= args.start < 8 or not 1 <= args.runs <= 8 - args.start:
    parser.error("--start und --runs müssen innerhalb der acht Spielwege liegen.")
ART = args.artifacts
ART.mkdir(exist_ok=True, parents=True)


class PathCase(NamedTuple):
    bond: str
    breakfast: int
    route: str
    promise: int
    path: str
    renegotiate: bool
    amount: tuple[int, int, int]


cases = [
    PathCase("ina", 0, "ina", 0, "hang", False, (2, 2, 2)),
    PathCase("ela", 1, "ina", 1, "hang", True, (6, 0, 0)),
    PathCase("ina", 0, "kinder", 0, "ufer", False, (0, 0, 6)),
    PathCase("ela", 1, "kinder", 1, "ufer", True, (0, 6, 0)),
    PathCase("ina", 1, "ina", 1, "ufer", False, (1, 3, 2)),
    PathCase("ela", 0, "ina", 0, "ufer", True, (3, 1, 2)),
    PathCase("ina", 1, "kinder", 1, "hang", False, (0, 3, 3)),
    PathCase("ela", 0, "kinder", 0, "hang", True, (3, 3, 0)),
]
results = []
errors = []
http_errors = []
pictures = set()
evidence = defaultdict(set)


def act(page, locator, touch):
    expect(locator).to_be_visible(timeout=5000)
    if touch:
        locator.tap(timeout=3000)
        return
    locator.scroll_into_view_if_needed()
    # Mit Tab bis zum Ziel laufen. Ein programmatisches focus() würde einen fehlenden Tabstopp verdecken.
    for _ in range(90):
        if locator.evaluate("(element) => element === document.activeElement"):
            page.keyboard.press("Enter")
            return
        page.keyboard.press("Tab")
    raise AssertionError(
        "Kein Tastaturfokus: "
        + locator.inner_text()
        + " / "
        + str(locator.get_attribute("aria-label"))
    )


def check_view(page, tag):
    overflow = page.evaluate(
        "document.documentElement.scrollWidth - document.documentElement.clientWidth"
    )
    assert overflow <= 1, (tag, "Überlauf", overflow)
    broken = page.evaluate(
        "Promise.all(Array.from(document.images,async i => {try{await i.decode();return null}catch{return i.src}}))"
    )
    assert not any(broken), (tag, "Bild nicht lesbar", broken)
    for item in page.locator("img").evaluate_all(
        '(imgs) => imgs.map(i=>[i.getAttribute("src"),i.naturalWidth])'
    ):
        assert item[1] > 0, (tag, item)
        pictures.add(item[0])
    assert not re.search(
        r"\b(?:undefined|NaN)\b|\[object Object\]", page.locator("body").inner_text()
    ), tag


def resume(page, scene, touch):
    page.reload(wait_until="load")
    if page.locator(".hero-action").is_visible():
        act(page, page.locator(".hero-action"), touch)
    expect(page.locator("#game")).to_have_attribute("data-scene", scene)
    evidence["Neuladen"].add(scene)


def modal(page, selector, touch, verify=None):
    act(page, page.locator(selector), touch)
    expect(page.locator("dialog")).to_be_visible()
    if verify:
        assert verify in page.locator("dialog").inner_text(), (
            selector,
            page.locator("dialog").inner_text(),
        )
    check_view(page, selector)
    if touch:
        act(page, page.locator("dialog .close"), True)
    else:
        page.keyboard.press("Escape")
    expect(page.locator("dialog")).not_to_be_visible()


def choose(page, index, touch):
    choices = page.locator(".choice")
    label = choices.nth(index).inner_text().strip()
    scene = page.locator("#game").get_attribute("data-scene")
    evidence["Wahlen"].add(scene + " | " + label)
    act(page, choices.nth(index), touch)
    assert page.locator("#game").get_attribute("data-scene") != scene


def play_scenario(browser, devices, mode, i):
    touch = mode == "handy"
    config = dict(devices["iPhone 13"]) if touch else {"viewport": {"width": 1366, "height": 820}}
    config.pop("default_browser_type", None)  # Beide Profile laufen in Chromium.
    if args.breite:
        config["viewport"] = {**config["viewport"], "width": args.breite}
    ctx = browser.new_context(**config, locale="de-DE", reduced_motion="reduce")
    page = ctx.new_page()
    page.set_default_timeout(4500)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "response", lambda r: http_errors.append((r.status, r.url)) if r.status >= 400 else None
    )
    case = cases[i]
    bond = ["ina", "ela"].index(case.bond)
    route = ["ina", "kinder"].index(case.route)
    path = ["hang", "ufer"].index(case.path)
    name = "Léa" if i % 2 else "Mo & Lio"
    amount = case.amount
    page.goto(args.url, wait_until="load")
    check_view(page, "Titel")
    if i == 0:
        modal(page, "#hilfe", touch)
        modal(page, "#fundbuch", touch)
        modal(page, "#credits", touch)
        for n in range(3):
            act(page, page.locator(".object-card").nth(n), touch)
            expect(page.locator("dialog .source-link")).to_be_visible()
            check_view(page, "Alltagskarte " + str(n))
            act(page, page.locator("dialog .close"), touch)
        modal(page, ".hero-caption", touch)
        page.screenshot(path=str(ART / (mode + "-titel.png")), animations="disabled")
    act(page, page.locator(".hero-action"), touch)
    field = page.locator("#player-name")
    expect(field).to_be_visible()
    field.fill(name)
    radios = page.locator(".setup-form input[type=radio]")
    if touch:
        page.locator(".setup-form label.bond").nth(bond).tap()
    else:
        radios.first.focus()
        page.keyboard.press("Space")
        if bond:
            page.keyboard.press("ArrowRight")
    expect(radios.nth(bond)).to_be_checked()
    if i == 0:
        field.fill("   ")
        act(page, page.locator(".setup-form button[type=submit]"), touch)
        expect(field).to_be_focused()
        assert field.evaluate("el => !el.validity.valid")
        field.fill(name)
        page.reload()
        act(page, page.locator(".hero-action"), touch)
        expect(field).to_have_value(name)
        expect(radios.nth(bond)).to_be_checked()
    act(page, page.locator(".setup-form button[type=submit]"), touch)
    seq = []
    found_name = False
    for _ in range(35):
        key = page.locator("#game").get_attribute("data-scene")
        assert key and key not in seq, (key, seq)
        seq.append(key)
        check_view(page, key)
        found_name = found_name or name in page.locator("main").inner_text()
        if key == "ina-ankunft":
            figure = page.locator(".scene-figure")
            image_name = "ankunft-ina-" + case.path + ".webp"
            image_url = figure.locator("img").get_attribute("src")
            assert image_url.split("?")[0].endswith("/" + image_name), (key, image_url)
            expect(figure.locator("img")).to_have_attribute("alt", figure.locator("figcaption").inner_text())
            page.screenshot(path=str(ART / f"{mode}-ankunft-ina-{case.path}.png"), animations="disabled")
        if i in (0, 2):
            act(page, page.locator(".source-button"), touch)
            links = page.locator("dialog .source-link")
            assert links.count() > 0, (key, "leere Quellenkarte")
            for link in links.all():
                assert link.get_attribute("href").startswith("https://")
                evidence["Quellen"].add(link.get_attribute("href"))
            assert all(x.strip() for x in page.locator("dialog .fiction").all_text_contents())
            assert all(x.strip() for x in page.locator("dialog .reference").all_text_contents())
            act(page, page.locator("dialog .close"), touch)
            if page.locator(".picture-detail").count():
                modal(page, ".picture-detail", touch)
        if key.startswith("ende-"):
            modal(page, ".ending-actions .primary", touch, name)
            if i == 0:
                act(page, page.locator("#fundbuch"), touch)
                act(page, page.locator("dialog").get_by_role("button", name="Der Saattopf"), touch)
                expect(page.locator("dialog .reading")).to_contain_text(name)
                act(page, page.locator("dialog .close"), touch)
            expect(page.locator(".bowl-part small")).to_have_text(
                [str(q) + " Handvoll" for q in amount]
            )

            break
        if key == "fruehstueck":
            choose(page, case.breakfast, touch)
        elif key == "speicher":
            done = page.locator(".ff-done")
            expect(done).to_be_disabled()
            pins = page.locator(".ff-pin")
            order = ([0, 1, 2], [1, 2, 0], [2, 0, 1])[i % 3]
            for j, pos in enumerate(order):
                act(page, pins.nth(pos), touch)
                expect(page.locator(".ff-counter")).to_contain_text(str(j + 1) + " von 3")
                if j == 0 and i == 0:
                    resume(page, key, touch)
                    expect(pins.nth(pos)).to_have_attribute("aria-pressed", "true")
                    expect(page.locator(".ff-counter")).to_contain_text("1 von 3")
            act(page, pins.nth(order[0]), touch)
            expect(page.locator(".ff-counter")).to_contain_text("3 von 3")
            if i == 0:
                page.screenshot(path=str(ART / (mode + "-speicher.png")), animations="disabled")
            act(page, done, touch)
        elif key == "aufbruch":
            choose(page, route, touch)
        elif key.endswith(("haus", "rand")):
            choose(page, case.promise, touch)
        elif key.endswith("karte"):
            done = page.locator(".ff-done")
            expect(done).to_be_disabled()
            act(page, page.locator(".ff-pin").nth(1 - path), touch)
            act(page, page.locator(".ff-map-choice").nth(path), touch)
            if i in (0, 2):
                resume(page, key, touch)
                expect(page.locator(".ff-map-choice").nth(path)).to_have_attribute(
                    "aria-pressed", "true"
                )
                expect(page.locator(".ff-pin").nth(path)).to_have_attribute("aria-pressed", "true")
                page.screenshot(path=str(ART / (mode + "-" + key + ".png")), animations="disabled")
            act(page, done, touch)
        elif key.endswith("schalen"):
            allocate(page, key, touch, amount, i, mode)
        elif key.endswith("wort"):
            choose(page, int(case.renegotiate), touch)
        else:
            assert page.locator(".choice").count() == 1, (key, page.locator("main").inner_text())
            choose(page, 0, touch)
    expected = "ende-" + case.route + ("-geteilt" if case.renegotiate else "-gehalten")
    assert seq[-1] == expected, (seq, expected)
    assert found_name, (name, seq)
    if i in (0, 1, 2, 3):
        resume(page, expected, touch)
        page.screenshot(path=str(ART / (mode + "-" + expected + ".png")), animations="disabled")
    if i == 0:
        restart_from_ending(page, touch, expected)
    results.append(dict(mode=mode, **case._asdict(), ende=expected, folge=seq))
    ctx.close()
    print(mode, i, expected, amount, "OK", flush=True)


def restart_from_ending(page, touch, ending):
    again = page.get_by_role("button", name="Anderen Weg spielen")
    act(page, again, touch)
    act(page, page.locator("dialog").get_by_role("button", name="Zurück"), touch)
    expect(page.locator("#game")).to_have_attribute("data-scene", ending)
    act(page, again, touch)
    act(page, page.locator("dialog").get_by_role("button", name="Figur anlegen"), touch)
    act(page, page.get_by_role("button", name="Zum Titelbild"), touch)
    act(page, page.locator(".hero-action"), touch)
    expect(page.locator("#game")).to_have_attribute("data-scene", ending)
    act(page, again, touch)
    act(page, page.locator("dialog").get_by_role("button", name="Figur anlegen"), touch)
    page.locator("#player-name").fill("Nela")
    if touch:
        page.locator(".bond").last.tap()
    else:
        page.locator("input[value=ela]").focus()
        page.keyboard.press("Space")
    act(page, page.locator(".setup-form button[type=submit]"), touch)
    expect(page.locator("#game")).to_have_attribute("data-scene", "fruehstueck")
    expect(page.locator("main")).to_contain_text("Nela")
    modal(page, "#fundbuch", touch, "Nela")
    evidence["Neubeginn"].add("Abbrechen und mit neuer Figur starten")


def allocate(page, key, touch, target, i, mode):
    jar_names = ["Essen", "Vorrat", "Saat"]
    done = page.locator(".ff-done")
    expect(done).to_be_disabled()

    def step(j, delta):
        label = jar_names[j] + " – eine Handvoll " + ("dazugeben" if delta > 0 else "zurücknehmen")
        act(page, page.get_by_role("button", name=label, exact=True), touch)

    counts = page.locator(".ff-count")
    assert counts.all_text_contents() == ["0", "0", "0"]
    step(0, 1)
    if i in (0, 2):
        resume(page, key, touch)
        expect(counts).to_have_text(["1", "0", "0"])
    step(0, -1)
    expect(counts).to_have_text(["0", "0", "0"])

    def fill(t):
        actual = list(map(int, counts.all_text_contents()))
        for j in range(3):
            for _ in range(max(0, actual[j] - t[j])):
                step(j, -1)
        for j in range(3):
            for _ in range(max(0, t[j] - actual[j])):
                step(j, 1)
        expect(counts).to_have_text([str(q) for q in t])
        expect(done).to_be_enabled()

    if args.alle_mengen and i == 0:
        for a in range(7):
            for b in range(7 - a):
                comp = (a, b, 6 - a - b)
                fill(comp)
                evidence["Verteilungen"].add(str(comp))
    fill(target)
    if i in (0, 2):
        page.screenshot(path=str(ART / (mode + "-" + key + ".png")), animations="disabled")
    act(page, done, touch)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.browser, args=["--no-sandbox"])
    print("Chromium", browser.version, flush=True)
    for mode in (["desktop", "handy"] if args.mode == "beide" else [args.mode]):
        for i in range(args.start, args.start + args.runs):
            play_scenario(browser, pw.devices, mode, i)
    assert not errors, errors
    assert not http_errors, http_errors
    payload = {
        "browser": browser.version,
        "runs": results,
        "images": sorted(pictures),
        "actions": {k: sorted(v) for k, v in evidence.items()},
        "pageerrors": errors,
        "http": http_errors,
    }
    (
        ART / ("report-" + args.mode + ("-" + str(args.breite) if args.breite else "") + ".json")
    ).write_text(json.dumps(payload, ensure_ascii=False, indent=2))
    print(
        len(results),
        "Durchläufe,",
        len(evidence["Wahlen"]),
        "Entscheidungen,",
        len(pictures),
        "Bildpfade,",
        len(evidence["Verteilungen"]),
        "Verteilungen",
    )
