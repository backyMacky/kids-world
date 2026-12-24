/* The live park at the top and the exhibit you can press. Without this file the page shows pictures instead. */
"use strict";
(function () {
  const $ = id => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const {PlayPark, WonderPark} = KidsCore, voice = new Audio();
  let sound = false;
  const say = clip => { if (!sound || !clip) return; voice.src = "play/voice/" + clip + ".ogg"; voice.play().catch(() => {}); };

  // ------------------------------------------------- the park at the top
  let park, touched = false, demo = 0;
  try {
    park = new Toys.View($("park"), {calm, tip: -.05, level: true, pictures: "play/art/", onSay: v => {
      const toy = v.world._voice || "", i = PlayPark._IDS.findIndex(id => toy === "play_" + id + "-fact");
      if (i >= 0) $("bubble").textContent = PlayPark._LINES[i];
      if (touched) say(toy);
    }});
  } catch (error) { document.body.classList.add("flat"); return; }
  const place = () => {
    // Keep the toys clear of the words: beside them on a wide screen, below them on a narrow one.
    const wide = innerWidth > 900;
    park.options.lift = wide ? .02 : -.34;
    park.options.side = wide ? .34 : 0;
    park.options.zoom = wide ? .88 : 1.05;
  };
  place(); addEventListener("resize", place);
  park.open("park");
  document.body.classList.add("live");
  const show = ["dino", "rocket", "elephant", "balloons", "dino", "piano", "rocket", "elephant"];
  if (!calm) setInterval(() => { if (!touched && park.running) park.set(show[demo++ % show.length]); }, 5200);
  $("park").addEventListener("pointerup", () => { touched = true; });
  $("park").addEventListener("keydown", () => { touched = true; });

  $("wake").hidden = false;
  $("wake").addEventListener("click", () => {
    sound = !sound; Toys.wake(); park.muted = one.muted = !sound;
    $("wake").textContent = sound ? "Turn the sound off" : "Turn the sound on";
    $("wake").setAttribute("aria-pressed", String(sound));
    if (sound) { park.set("dino"); } else { voice.pause(); }
  });

  // ------------------------------------------------ one exhibit to press
  let ring = 4, at = 0;
  const one = new Toys.View($("exhibit"), {calm, zoom: 1, capture: true, pictures: "play/art/", sharp: 2, level: true, onSay: words});
  const hall = one.open("wonder");
  const aim = () => {
    const phone = $("exhibit").clientWidth < 560;
    one.near = one.nearGoal = phone ? 1.9 : 2.25;
    one.yaw = WonderPark._ANGLE[at] * Math.PI / 180; one.pitch = -.055; one.goal = null;
    one.options.lift = .10;
  };
  function words() {
    const k = ring * 6 + at, step = hall._step[k];
    $("ex-title").textContent = WonderPark._TITLES[k];
    $("ex-text").textContent = step < 0 ? "Press it to begin." : WonderPark._LINES[k][step];
    $("ex-press").textContent = step < 0 ? "Press it" : step < 2 ? "Press again" : "Start over";
    if (step >= 0) say(hall._voice);
  }
  function go(next) { at = (next + 6) % 6; aim(); words(); }
  function open(next) {
    ring = next; hall.openTheme(ring); go(0);
    [...$("rings").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === ring)));
  }
  WonderPark._THEME_NAMES.forEach((name, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = name; b.addEventListener("click", () => open(i));
    $("rings").append(b);
  });
  $("ex-press").addEventListener("click", () => { one.set(WonderPark._IDS[ring * 6 + at]); });
  $("ex-back").addEventListener("click", () => go(at - 1));
  $("ex-next").addEventListener("click", () => go(at + 1));
  open(4);
  addEventListener("resize", aim);
})();
