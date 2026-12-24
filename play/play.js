/* The three places made of toys: play park, exhibits and building yard. The toys themselves come from
   the app's own code (kids-core.js, drawn by toys.js). This file is the buttons around them. */
"use strict";

const Play = (() => {
    const el = id => document.getElementById(id);
    const {PlayPark, WonderPark} = KidsCore;
    const TOYS = ["Rocket", "Dinosaur", "Elephant", "Piano", "Balloons", "Blocks", "Train", "Tree", "Robot", "Ducks", "Sun and Moon", "Carousel"];
    const PICTURES = ["rocket", "dinosaur", "elephant", "piano", "balloons", "blocks", "train", "tree", "robot", "ducks", "sunmoon", "carousel"];
    const RINGS = [1, 6, 12, 18, 24, 33];  // the exhibit that stands for its ring
    const PLACES = [["park", "Play park", "tab_play"], ["wonder", "How things work", "tab_exhibits"], ["yard", "Build a town", "tab_town"]];
    const icon = name => `<img src="icons/${name}.webp" alt="" draggable="false">`;
    let view = null, place = "park", shown = false, near = -1, talk = () => {}, failed = "";

    function start(options) {
        talk = options.talk;
        try {
            view = new Toys.View(el("toys"), {onSay: said, calm: options.calm, tip: -.10, stay: true, pictures: "art/"});
        } catch (error) { failed = error.message; return; }
        view.stop(true);
        for (const [id, title, art] of PLACES) {
            const b = document.createElement("button");
            b.dataset.place = id;
            b.innerHTML = `${icon(art)}<span>${title}</span>`;
            b.onclick = () => open(id);
            el("playPlaces").append(b);
        }
        el("playBack").onclick = () => wide(true);
        addEventListener("resize", centre);
    }

    const upright = () => innerWidth < innerHeight * .8;
    function level() { return place === "wonder" ? -.13 : place === "yard" ? -.10 : -.06; }
    /** Everything in view on this shape of screen. */
    function whole() { return place === "yard" && upright() ? .9 : 1; }

    /** Put the middle of the 3D picture in the middle of what the words and buttons leave free. */
    function centre() {
        if (!shown || !view) return;
        const bar = el("playBar").offsetHeight, top = el("say").getBoundingClientRect().bottom;
        view.options.lift = Math.max(-.2, Math.min(.35, (bar - top) / innerHeight));
        el("play").style.setProperty("--bar", bar + "px");
    }

    function chip(text, action, picture) {
        const b = document.createElement("button");
        b.className = picture ? "toyChip" : "toyChip plain";
        b.innerHTML = picture ? icon(picture) : "";
        b.append(text);
        b.onclick = () => { Toys.wake(); action(b); };
        el("playList").append(b);
        return b;
    }

    /** Which toy or exhibit a press goes to, and where to look for it. */
    function towards(angle, up, closer) {
        const a = angle * Math.PI / 180;
        view.face(a, up); view.closer(closer);
        el("playBack").hidden = closer <= 1;
    }
    function wide(home) { near = -1; view.closer(whole()); if (home) view.face(0, level()); el("playBack").hidden = true; mark(); }

    function pressToy(i) {
        towards(PlayPark._ANGLE[i], i === PlayPark_SUN ? .42 : i === PlayPark_PIANO ? -.38 : -.02, 1);
        view.set(PlayPark._IDS[i]);
    }
    function pressExhibit(i) {
        look(i);
        view.set(WonderPark._IDS[view.world._theme * 6 + i]);
    }
    function look(i) { near = i; towards(WonderPark._ANGLE[i], -.085, upright() ? 1.35 : 1.75); }

    function open(next, ring) {
        if (!view) return;
        const again = place === next && view.world;
        place = next;
        const world = view.open(next);
        near = -1; view.closer(whole()); el("playBack").hidden = true;
        if (!again) { view.yaw = 0; view.pitch = level(); view.goal = null; }
        if (next === "wonder" && ring !== undefined && ring !== world._theme) world.openTheme(ring);
        list();
        said(view);
        const names = {park: "play", wonder: "exhibits", yard: "build"};
        if (shown) history.replaceState(null, "", "#" + names[next]);
    }

    function list() {
        el("playList").replaceChildren(); el("playRings").replaceChildren();
        el("playRings").hidden = place !== "wonder";
        for (const b of el("playPlaces").children) b.setAttribute("aria-current", String(b.dataset.place === place));
        if (place === "park") TOYS.forEach((name, i) => chip(name, () => pressToy(i), "play_" + PICTURES[i]));
        else if (place === "wonder") {
            WonderPark._THEME_NAMES.forEach((name, i) => {
                const b = document.createElement("button");
                b.innerHTML = `${icon("how_" + RINGS[i])}<span>${name}</span>`;
                b.onclick = () => { Toys.wake(); view.world.openTheme(i); near = -1; view.closer(1); view.face(0, level()); el("playBack").hidden = true; list(); };
                el("playRings").append(b);
            });
            WonderPark._TITLES.slice(view.world._theme * 6, view.world._theme * 6 + 6).forEach((name, i) => chip(name, () => pressExhibit(i), "how_" + (view.world._theme * 6 + i)));
        } else {
            chip("More things", () => view.world.turnShelf());
            chip("Undo", () => view.world.undo());
            chip("Day or night", () => view.world.toggleNight());
            chip("Clear", () => view.world.clear());
        }
        mark();
    }

    function mark() {
        if (!view || !view.world) return;
        const w = view.world, chips = el("playList").children;
        if (place === "park") for (let i = 0; i < chips.length; i++) chips[i].classList.toggle("done", w._found[i]);
        if (place === "wonder") {
            for (let i = 0; i < chips.length; i++) {
                chips[i].classList.toggle("done", w._done[w._theme * 6 + i]);
                chips[i].setAttribute("aria-current", String(i === near));
            }
            const rings = el("playRings").children;
            for (let i = 0; i < rings.length; i++) {
                rings[i].setAttribute("aria-current", String(i === w._theme));
                if (i === w._theme) reveal(el("playRings"), rings[i]);
                rings[i].classList.toggle("done", [0, 1, 2, 3, 4, 5].every(k => w._done[i * 6 + k]));
            }
        }
    }

    /** The world has something new to say: show it, and let the narrator read it. */
    function said(v) {
        const w = v.world, hit = v.touching;
        if (place === "wonder" && hit >= 0 && hit < 6 && near !== hit) look(hit);
        el("sayTitle").textContent = w._heading;
        el("sayText").textContent = place === "wonder" ? w._caption :
            place === "park" ? (w._stars ? `${w._stars} of 12 surprises found` : "Tap anything and see what it does.") :
            w._placed ? `${w._placed} of 30 things in your town` : "Pick something on the shelf, then tap the grass.";
        const step = place === "wonder" && near >= 0 ? w._step[w._theme * 6 + near] : -1;
        el("sayMore").textContent = step >= 0 ? (step < 2 ? "Tap again for the next step" : "Tap again to start over") : "";
        mark(); centre();
        if (shown) talk(w._voice);
    }

    function show(on) {
        shown = on;
        el("play").hidden = !on;
        document.body.classList.toggle("playing", on);
        if (!view) { if (on && failed) { el("sayTitle").textContent = "No 3D here"; el("sayText").textContent = failed; } return; }
        view.stop(!on);
        if (on) { if (!view.world) open(place); else said(view); centre(); }
    }

    const PlayPark_SUN = 10, PlayPark_PIANO = 3;
    return {start, show, open, mute(value) { if (view) view.muted = value; }, calm(value) { if (view) { view.options.calm = value; for (const w of Object.values(view.worlds)) w._calm = value; } },
        get view() { return view; }, get place() { return place; }};
})();
