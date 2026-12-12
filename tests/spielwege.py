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
from urllib.parse import urlsplit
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
reviewed_scenes = set()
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


def check_tiles(tiles, image_ids):
    expect(tiles).to_have_count(len(image_ids))
    for tile, image_id in zip(tiles.all(), image_ids):
        expect(tile.locator("img")).to_have_attribute("src", f"./bilder/neu/{image_id}.webp?v=3")


def discover(page, key, case, touch, reload_game, mode):
    section = page.locator(".discovery")
    tiles = section.locator(".discovery-tile")
    feedback = section.get_by_role("status")
    onward = page.locator(".choice")
    expect(section).to_be_visible()
    expect(onward).to_be_disabled()
    if case.route == "ina":
        order = ["ritzen", "fleck", "pech"] if case.path == "hang" else ["fleck", "pech", "ritzen"]
        check_tiles(tiles, ["topf-" + item for item in order])
        for item, hint in [("ritzen", "Zickzack"), ("fleck", "Ruß"), ("pech", "Pech")]:
            tile = tiles.nth(order.index(item))
            act(page, tile, touch)
            if reload_game and item in ("fleck", "pech"):
                resume(page, key, touch)
            expect(tile).to_have_attribute("aria-pressed", "true")
            expect(section.locator('[aria-pressed="true"]')).to_have_count(1)
            expect(feedback).to_contain_text(hint)
            if item != "pech":
                expect(onward).to_be_disabled()
            evidence["Topfspuren"].add(case.path + " | " + item)
        expect(onward).to_be_enabled()
        act(page, tiles.nth(order.index("fleck")), touch)
        expect(onward).to_be_disabled()
        act(page, tiles.nth(order.index("pech")), touch)
    else:
        full = [0, 3, 5] if case.path == "hang" else [1, 2, 4]
        check_tiles(tiles, ["hasel-laub"] * 6)
        for n in range(6):
            tile = tiles.nth(n)
            act(page, tile, touch)
            expect(tile).to_have_text("Einpacken" if n in full else "Leere Schalen")
            expect(tile).to_have_attribute("aria-disabled", str(n not in full).lower())
            expect(onward).to_be_disabled()
            evidence["Haselstellen"].add(f"{case.path} | {n + 1} | {tile.inner_text()}")
        images = ["hasel-voll" if n in full else "hasel-leer" for n in range(6)]
        check_tiles(tiles, images)
        first, second, third = [tiles.nth(n) for n in full]
        act(page, first, touch)
        if reload_game:
            resume(page, key, touch)
            check_tiles(tiles, images)
        expect(first).to_have_text("Im Tuch")
        expect(feedback).to_contain_text("1 von 2")
        expect(onward).to_be_disabled()
        act(page, second, touch)
        expect(third).to_be_disabled()
        expect(onward).to_be_enabled()
        act(page, first, touch)
        expect(first).to_have_text("Einpacken")
        expect(third).to_be_enabled()
        expect(onward).to_be_disabled()
        act(page, third, touch)
        if reload_game:
            resume(page, key, touch)
        expect(first).to_be_disabled()
        for tile in (second, third):
            expect(tile).to_have_attribute("aria-pressed", "true")
            expect(tile).to_have_text("Im Tuch")
        expect(feedback).to_contain_text("2 von 2")
        expect(feedback).to_contain_text("Beutel" if case.promise == 0 else "Zweig")
        evidence["Haselstellen"].add(case.path + " | Einpacken, zurücklegen und neu wählen")
    expect(onward).to_be_enabled()
    check_view(page, key + " gelöst")
    section.screenshot(path=str(ART / f"{mode}-{key}-{case.path}-fund.png"), animations="disabled")
    choose(page, 0, touch)


def check_finds(page, touch, ending, mode):
    start = page.get_by_role("button", name="Was belegen die Funde?")
    act(page, start, touch)
    box = page.locator("dialog .evidence")
    answer = box.locator(".choice")
    advance = box.locator(".primary")
    for index, correct in enumerate((1, 0, 1)):
        expect(page.locator("#panel-label")).to_have_text(f"Spurensuche · {index + 1} von 3")
        expect(advance).to_be_hidden()
        act(page, answer.nth(1 - correct), touch)
        expect(advance).to_be_hidden()
        expect(box.get_by_role("status")).to_contain_text("Wähle noch einmal.")
        if index == 1:
            act(page, page.locator("dialog .close"), touch)
            resume(page, ending, touch)
            act(page, start, touch)
            expect(answer.nth(1 - correct)).to_have_attribute("aria-pressed", "true")
        act(page, answer.nth(correct), touch)
        expect(advance).to_be_visible()
        expect(answer.nth(correct)).to_have_attribute("aria-pressed", "true")
        check_view(page, "Spurensuche " + str(index))
        if index == 1:
            box.screenshot(
                path=str(ART / f"{mode}-{ending}-spurensuche.png"), animations="disabled"
            )
        act(page, box.locator("summary"), touch)
        expect(box.locator(".source-link")).to_be_visible()
        expect(box.locator(".reference")).not_to_be_empty()
        evidence["Spurensuche"].add(box.locator("summary").inner_text())
        act(page, advance, touch)
    expect(page.locator("dialog")).not_to_be_visible()
    expect(page.locator("#game")).to_have_attribute("data-scene", ending)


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
    check_view(page, "Figur und Beziehungsbilder")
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
        if page.locator(".picture-detail").count():
            shown = page.locator(".picture-detail img")
            image_url = shown.get_attribute("src")
            if (mode, image_url) not in reviewed_scenes:
                expect(shown).to_have_attribute(
                    "alt", page.locator(".scene-figure figcaption").inner_text()
                )
                stem = Path(urlsplit(image_url).path).stem
                page.locator(".scene-figure").screenshot(path=str(ART / f"{mode}-{stem}-szene.png"))
                act(page, page.locator(".picture-detail"), touch)
                enlarged = page.locator("dialog .full-picture")
                expect(enlarged).to_have_attribute("src", image_url)
                enlarged.evaluate("img => img.decode()")
                if key == "fruehstueck" or key.endswith("-ankunft"):
                    zoom = page.locator("dialog .zoom-bar button")
                    window = page.locator("dialog .picture-window")
                    act(page, zoom, touch)
                    expect(window).to_be_focused()
                    assert enlarged.bounding_box()["width"] > shown.bounding_box()["width"] * 1.5
                    assert window.evaluate(
                        "el => el.scrollWidth > el.clientWidth && el.scrollLeft > 0"
                    )
                    if not touch:
                        offset = window.evaluate("el => el.scrollLeft")
                        page.keyboard.press("ArrowRight")
                        page.wait_for_function(
                            "x => document.querySelector('.picture-window').scrollLeft > x",
                            arg=offset,
                        )
                    act(page, zoom, touch)
                    assert window.evaluate("el => el.scrollWidth <= el.clientWidth + 1")
                    evidence["Detailzoom"].add(key)
                act(page, page.locator("dialog .close"), touch)
                reviewed_scenes.add((mode, image_url))
        if key.endswith("-ankunft"):
            figure = page.locator(".scene-figure")
            image_name = f"ankunft-{case.route}-{case.path}"
            expect(figure.locator("img")).to_have_attribute(
                "src", f"./bilder/neu/{image_name}.webp?v=3"
            )
            expect(figure.locator("img")).to_have_attribute(
                "alt", figure.locator("figcaption").inner_text()
            )
            page.screenshot(path=str(ART / f"{mode}-{image_name}.png"), animations="disabled")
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
        if key.startswith("ende-"):
            modal(page, ".ending-actions .primary", touch, name)
            if i in (0, 2):
                check_finds(page, touch, key, mode)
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
        elif key.endswith("-ankunft"):
            discover(page, key, case, touch, i in (0, 2), mode)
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
    elif i in (1, 2, 3, 4):
        replay_from_ending(page, touch, case, name, i in (1, 3))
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


def replay_from_ending(page, touch, case, name, jars):
    action = "Korn anders verteilen" if jars else "Dorfweg neu wählen"
    target = case.route + "-schalen" if jars else "aufbruch"
    act(page, page.get_by_role("button", name="Anderen Weg spielen"), touch)
    act(page, page.locator("dialog").get_by_role("button", name=action), touch)
    expect(page.locator("#game")).to_have_attribute("data-scene", target)
    resume(page, target, touch)
    check_view(page, action)
    act(page, page.locator("#fundbuch"), touch)
    expect(page.locator("dialog")).to_contain_text(name)
    cards = page.locator("dialog .log strong")
    expect(cards).to_have_count(7 if jars else 3)
    last_find = "Die schwarze Spur" if case.route == "ina" else "Unter dem Laub"
    expect(cards.last).to_have_text(last_find if jars else "Die Spur im Speicher")
    act(page, page.locator("dialog .close"), touch)
    if jars:
        counts = [str(n) for n in case.amount]
        expect(page.locator(".ff-count")).to_have_text(counts)
        expect(page.locator(".ff-saved")).to_have_text(["Gemerkt " + n for n in counts])
        first = next(n for n, value in enumerate(case.amount) if value)
        act(page, page.locator(".ff-jar").nth(first).locator(".ff-step").first, touch)
        expect(page.locator(".ff-done")).to_be_disabled()
        act(page, page.locator(".ff-restore"), touch)
        expect(page.locator(".ff-count")).to_have_text(counts)
        expect(page.locator(".ff-done")).to_be_enabled()
    else:
        expect(page.locator(".choice")).to_have_count(2)
        choose(page, 1 if case.route == "ina" else 0, touch)
        choose(page, case.promise, touch)
        other = "kinder" if case.route == "ina" else "ina"
        expect(page.locator("#game")).to_have_attribute("data-scene", other + "-karte")
        expect(page.locator(".ff-done")).to_be_disabled()
    evidence["Neubeginn"].add(case.route + " | " + action)


def allocate(page, key, touch, target, i, mode):
    jar_names = ["Essen", "Vorrat", "Saat"]
    done = page.locator(".ff-done")
    expect(done).to_be_disabled()
    remember = page.locator(".ff-remember")
    restore = page.locator(".ff-restore")
    expect(remember).to_be_disabled()
    expect(restore).to_be_hidden()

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
        saved = ["Gemerkt " + str(q) for q in target]
        act(page, remember, touch)
        expect(page.locator(".ff-saved")).to_have_text(saved)
        changed = list(target)
        first = next(n for n, value in enumerate(target) if value)
        step(first, -1)
        changed[first] -= 1
        expect(remember).to_be_disabled()
        resume(page, key, touch)
        expect(counts).to_have_text([str(q) for q in changed])
        expect(page.locator(".ff-saved")).to_have_text(saved)
        expect(done).to_be_disabled()
        changed[(first + 1) % 3] += 1
        fill(changed)
        expect(page.locator(".ff-saved")).to_have_text(saved)
        page.screenshot(path=str(ART / (mode + "-" + key + ".png")), animations="disabled")
        act(page, restore, touch)
        resume(page, key, touch)
        expect(counts).to_have_text([str(q) for q in target])
        expect(page.locator(".ff-saved")).to_have_text(saved)
        expect(done).to_be_enabled()
        evidence["Vergleich"].add(f"{key} | {target} → {tuple(changed)} → {target}")
    act(page, done, touch)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.browser, args=["--no-sandbox"])
    print("Chromium", browser.version, flush=True)
    for mode in (["desktop", "handy"] if args.mode == "beide" else [args.mode]):
        for i in range(args.start, args.start + args.runs):
            play_scenario(browser, pw.devices, mode, i)
    assert not errors, errors
    assert not http_errors, http_errors
    if args.runs == len(cases):
        expected_assets = {
            f"./bilder/neu/{p.name}?v=3"
            for p in (Path(__file__).resolve().parents[1] / "bilder" / "neu").glob("*.webp")
        }
        assert expected_assets.issubset(pictures), expected_assets - pictures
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
