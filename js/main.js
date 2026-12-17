/* CREATE Aarhus
   1. Helpers
   2. Etching          (the logo and the MakerLab title)
   3. Scenes           (what happens when you arrive at / leave each place)
   4. Director         (looks at the scroll position and picks the scene)
   5. See more, menus and pictures
   6. Start                                                                  */

const stage  = document.querySelector(".stage");
const scenes = [...document.querySelectorAll(".scene")];       // hero, ukh, godsbanen, makerlab
const stops  = [...document.querySelectorAll(".stop")];        // the empty scroll stops
const calm   = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isPhone = () => matchMedia("(max-aspect-ratio: 4/5)").matches;


/* ---------- 1. HELPERS ---------- */

// Every time we change scene we start a new "run".
// If you scroll on before a scene has finished, the old run stops itself.
let run = 0;
class Stopped extends Error {}

function wait(ms, myRun = run) {
  return new Promise((resolve, reject) => {
    setTimeout(() => myRun === run ? resolve() : reject(new Stopped()), calm ? 0 : ms);
  });
}

function show(scene, ...steps) { steps.forEach(step => scene.classList.add("show-" + step)); }

function shapes(position) { stage.dataset.shapes = position; }

// Change the colours with a little "pop"
async function pop(palette) {
  stage.dataset.palette = palette;
  stage.classList.toggle("squares", palette === "makerlab");   // circles everywhere, squares only at MakerLab
  stage.classList.remove("pop");
  void stage.offsetWidth;              // forces the browser to restart the animation
  stage.classList.add("pop");
  await wait(270);
}


/* ---------- 2. ETCHING ----------
   Works through an element row by row, back and forth, like a laser cutter.
   mode "reveal": the element appears row by row    (MakerLab title)
   mode "remove": the element disappears row by row (the black slab on the logo) */

function etch(element, { mode, rows, time }) {
  const myRun = run;
  const finished = mode === "reveal" ? "" : "polygon(0 0, 0 0, 0 0)";
  if (calm) { element.style.clipPath = finished; return Promise.resolve(); }
  const start = performance.now();

  return new Promise((resolve, reject) => {
    function frame(now) {
      if (myRun !== run) { element.style.clipPath = ""; return reject(new Stopped()); }

      const progress = Math.min((now - start) / time, 1);
      const row      = Math.min(Math.floor(progress * rows), rows - 1);
      const along    = progress * rows - row;                  // 0 to 1 on this row
      const toRight  = row % 2 === 0;                          // every other row goes back
      const x  = (toRight ? along : 1 - along) * 100;          // how far we are, in %
      const y1 = row / rows * 100;                             // top of this row
      const y2 = (row + 1) / rows * 100;                       // bottom of this row

      const done = toRight                                     // the part that is etched
        ? `0 0, 100% 0, 100% ${y1}%, ${x}% ${y1}%, ${x}% ${y2}%, 0 ${y2}%`
        : `0 0, 100% 0, 100% ${y2}%, ${x}% ${y2}%, ${x}% ${y1}%, 0 ${y1}%`;
      const left = toRight                                     // the part that is left
        ? `${x}% ${y1}%, 100% ${y1}%, 100% 100%, 0 100%, 0 ${y2}%, ${x}% ${y2}%`
        : `0 ${y1}%, ${x}% ${y1}%, ${x}% ${y2}%, 100% ${y2}%, 100% 100%, 0 100%`;
      element.style.clipPath = `polygon(${mode === "reveal" ? done : left})`;

      if (progress < 1) return requestAnimationFrame(frame);
      element.style.clipPath = finished;
      resolve();
    }
    requestAnimationFrame(frame);
  });
}


/* ---------- 3. SCENES ----------
   One function per scene. Read them from top to bottom like a storyboard:
   each line starts something, each wait() holds before the next thing.     */

const [hero, ukh, godsbanen, makerlab] = scenes;
let heroHasPlayed = false;
let colourTimer;

const enter = {

  async start() {
    const slab = hero.querySelector(".slab");

    if (!heroHasPlayed) {
      await wait(160);
      show(hero, "bars");                          // black bars flow in from each side
      await wait(420);
      show(hero, "slab");                          // one big black bar where the logo will be
      await wait(490);
      show(hero, "logo");                          // the logo is under the slab now
      await etch(slab, { mode: "remove", rows: 22, time: 1500 });   // the excess is etched away
      show(hero, "line");                          // the line is etched back to the U
      await wait(460);
      heroHasPlayed = true;
      await wait(100);
      shapes("hero-apart");                        // two circles pop in ...
      await wait(360);
      shapes("hero");                              // ... and move together
      await wait(320);
    } else {
      slab.style.display = "none";
      show(hero, "bars", "logo", "line");
      await wait(260);
    }

    if (isPhone()) {                               // phones show the logo first, then the text
      await wait(720);
      show(hero, "second");
      await wait(230);
    }
    show(hero, "content");                         // "three places" fades in

    // The colours glide between the three places until you scroll
    const palettes = ["ukh", "godsbanen", "makerlab"];
    let i = palettes.indexOf(stage.dataset.palette);
    clearInterval(colourTimer);
    colourTimer = setInterval(() => {
      i = (i + 1) % palettes.length;
      stage.classList.add("glide");
      stage.dataset.palette = palettes[i];
    }, 3200);
  },

  async ukh() {
    shapes("ukh-travel");                          // the circles move down and to the left ...
    show(ukh, "scenery");                          // ... and we follow them down to UKH
    await wait(680);
    stage.classList.add("splashing");
    shapes("ukh");                                 // the two other circles land like paint
    splash(".c"); await wait(100); splash(".d");
    await wait(170);
    show(ukh, "photo", "buttons");                 // buttons slide in
    await wait(290);
    show(ukh, "content");                          // content fades in
    startSlides(ukh);
    await wait(320);
    stage.classList.remove("splashing");
  },

  async godsbanen() {
    shapes("godsbanen");                           // the circles expand, slow and deliberate
    await wait(720);
    show(godsbanen, "bottom");                     // the two lines fill the bottom, left to right, and stay
    await wait(690);
    show(godsbanen, "lines");                      // their front end comes back in at the top right and stops
    await wait(400);
    show(godsbanen, "name");                       // the logo rolls out from where they stopped
    await wait(420);
    show(godsbanen, "photo");
    await wait(200);
    show(godsbanen, "buttons", "content");
    startSlides(godsbanen);
  },

  async makerlab() {
    shapes("makerlab");                            // the squares glide into place
    await wait(620);
    show(makerlab, "photo");                       // the picture fades in
    await wait(260);
    show(makerlab, "title");
    const title = makerlab.querySelector(".name");
    title.style.clipPath = "inset(0 0 100% 0)";
    show(makerlab, "name");
    await wait(160);
    await etch(title, { mode: "reveal", rows: 44, time: 910 });    // the title is etched on
    show(makerlab, "buttons", "content");
  }
};

async function leave(scene) {
  clearInterval(colourTimer);
  stage.classList.remove("glide", "splashing");
  stopSlides();
  if (scene === hero) heroHasPlayed = true;         // the intro only plays once
  closeInfo(scene, true);
  scene.classList.add("out");                      // see ".out" in style.css
  scene.inert = true;
  // when it is gone: put everything back where it started
  setTimeout(() => {
    if (current === scene) return;
    scene.classList.add("reset");
    scene.className = scene.className.replace(/ ?show-\w+/g, "").replace(" out", "");
    scene.querySelectorAll(".name").forEach(n => n.style.clipPath = "");
    void scene.offsetWidth;
    scene.classList.remove("reset", "active");
  }, calm ? 0 : 460);
  await wait(scene === hero ? 230 : 290);
}

// Paint splash: the circle overshoots and throws some drops
function splash(selector) {
  if (calm) return;
  const shape = document.querySelector(".shape" + selector);
  const box = shape.getBoundingClientRect();
  const x = parseFloat(getComputedStyle(shape).left), y = parseFloat(getComputedStyle(shape).top);
  const r = parseFloat(getComputedStyle(shape).getPropertyValue("--splash")) * innerHeight / 100;
  for (let i = 0; i < 9; i++) {
    const drop = document.createElement("i");
    drop.className = "drop";
    drop.style.background = getComputedStyle(shape).backgroundColor;
    const size = r * (.06 + Math.random() * .13), angle = i / 9 * 6.28 + Math.random() * .6;
    const far = r * (1.12 + Math.random() * .4);
    drop.style.width = drop.style.height = size * 2 + "px";
    shape.parentNode.append(drop);
    const at = (d, s) => `translate(${x + Math.cos(angle) * d - size}px, ${y + Math.sin(angle) * d - size}px) scale(${s})`;
    drop.animate([
      { transform: at(0, .3) },
      { transform: at(far, 1), offset: .5 },
      { transform: at(far * 1.04, 0) }
    ], { duration: 520, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => drop.remove();
  }
}


/* ---------- 4. DIRECTOR ---------- */

let current = null;

async function goTo(scene) {
  if (scene === current) return;
  const previous = current;
  current = scene;
  run++;

  try {
    scene.classList.remove("out", "reset");
    scene.className = scene.className.replace(/ ?show-\w+/g, "");
    if (previous) await leave(previous);

    const name = scene.dataset.scene;
    const palette = name === "start" ? "ukh" : name;

    // Between two places the shapes gather in the middle and change colour
    if (previous && previous !== hero) {
      shapes("hero");
      await wait(490);
    }
    if (previous && (stage.dataset.palette !== palette || previous !== hero)) await pop(palette);

    scene.classList.add("active");
    scene.inert = false;
    void scene.offsetWidth;
    await enter[name]();
  } catch (error) {
    if (!(error instanceof Stopped)) throw error;  // a stopped run is fine, anything else is a bug
  }
}

// Which stop is closest to the scroll position? That is the scene to play.
// (The keyboard uses this. CSS scroll-snap makes the page rest on a stop.)
let steering = false;                              // true while the page scrolls by itself

function readScroll() {
  if (steering) return;
  goTo(scenes[Math.round(scrollY / stops[0].offsetHeight)]);
}

// Go to a stop: start the scene right away and let the scroll position follow
function steerTo(index) {
  if (!scenes[index] || scenes[index] === current) return;
  steering = true;
  goTo(scenes[index]);
  scrollTo({ top: stops[index].offsetTop, behavior: calm ? "auto" : "smooth" });
  clearTimeout(steerTo.timer);
  steerTo.timer = setTimeout(() => { steering = false; readScroll(); }, 1000);
}

// Mouse wheel and trackpad: one flick = one place, however hard you scroll
let lastWheel = 0, lastStep = 0;
addEventListener("wheel", event => {
  if (document.documentElement.classList.contains("locked") || event.ctrlKey) return;
  event.preventDefault();
  const now = performance.now();
  const newFlick = now - lastWheel > 140;          // a pause means a new flick
  lastWheel = now;
  if (Math.abs(event.deltaY) < 4 || now - lastStep < 700) return;
  if (!newFlick && now - lastStep < 1600) return;  // still the tail of the last flick
  lastStep = now;
  steerTo(scenes.indexOf(current) + Math.sign(event.deltaY));
}, { passive: false });

// Touch: one swipe = one place
let touchY = null;
addEventListener("touchstart", event => { touchY = event.touches.length === 1 ? event.touches[0].clientY : null; }, { passive: true });
addEventListener("touchend", event => {
  if (touchY === null || document.documentElement.classList.contains("locked")) return;
  const distance = touchY - event.changedTouches[0].clientY;
  touchY = null;
  if (Math.abs(distance) > 40) steerTo(scenes.indexOf(current) + Math.sign(distance));
}, { passive: true });


/* ---------- 5. SEE MORE, MENUS AND PICTURES ---------- */

// Fade to a new picture inside a .photo frame
function setPhoto(frame, file, alt, time = 400) {
  const old = frame.querySelector("img:last-child");
  if (old && old.dataset.file === file) return;
  const img = new Image();
  img.src = "images/" + file;
  img.alt = alt;
  img.dataset.file = file;
  frame.append(img);
  img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 0 : time, easing: "ease-in-out" }).onfinish = () => {
    frame.querySelectorAll("img").forEach(other => { if (other !== frame.lastElementChild) other.remove(); });
  };
}

// Slideshow on the chapter pages. The pictures are listed in content.js
let slideTimer;

function startSlides(scene) {
  stopSlides();
  const slides = PLACES[scene.dataset.scene].slides;
  if (slides.length < 2 || calm) return;
  let i = 0;
  slideTimer = setInterval(() => {
    i = (i + 1) % slides.length;
    setPhoto(scene.querySelector(".photo"), slides[i].image, slides[i].alt, 1100);
  }, 4000);
}

function stopSlides() { clearInterval(slideTimer); }

function setUpPlace(scene) {
  const id = scene.dataset.scene, place = PLACES[id];
  const photo  = scene.querySelector(".photo");
  const button = scene.querySelector(".menu-button");
  const label  = scene.querySelector(".menu-label");
  const list   = scene.querySelector(".menu-list");
  const text   = scene.querySelector(".text");
  let openItem = "about";

  // Build the menu from content.js
  for (const [key, item] of Object.entries(place.items)) {
    const li = document.createElement("li");
    li.innerHTML = `<button data-open="${key}">${item.label}</button>`;
    list.append(li);
  }

  const picture = item => setPhoto(photo, isPhone() && item.mobileImage || item.image, item.alt);

  function open(key) {
    const item = place.items[key];
    openItem = key;
    label.textContent = item.label;
    text.innerHTML = (`<h3>${item.heading}</h3>` + (item.text || []).map(p => `<p>${p}</p>`).join(""))
      .replace(/(\w)–(\w)/g, "$1\u2060–\u2060$2");            // keeps "15–30" and "Mon–Thu" on one line
    text.scrollTop = 0;
    picture(item);
    list.querySelectorAll("li").forEach(li => li.hidden = li.firstChild.dataset.open === key);
    toggleMenu(false);

    if (!scene.classList.contains("is-info")) {
      stopSlides();
      scene.classList.add("is-info");
      shapes(id + "-info");                        // the shapes move to make room
      document.documentElement.classList.add("locked");
      text.focus({ preventScroll: true });
    }
  }

  function toggleMenu(open) {
    scene.classList.toggle("is-menu", open);
    button.setAttribute("aria-expanded", open);
    if (!open) picture(place.items[openItem]);
  }

  button.addEventListener("click", () => toggleMenu(!scene.classList.contains("is-menu")));
  scene.querySelector(".see-more").addEventListener("click", () => open("about"));
  scene.querySelector(".back").addEventListener("click", () => closeInfo(scene));
  scene.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => open(b.dataset.open)));

  // Highlighting a word in the menu switches the picture
  list.querySelectorAll("button").forEach(b => {
    const preview = () => { if (scene.classList.contains("is-menu")) picture(place.items[b.dataset.open]); };
    b.addEventListener("pointerenter", preview);
    b.addEventListener("focus", preview);
  });

  scene.showCover = () => setPhoto(photo, place.slides[0].image, place.slides[0].alt);
  scene.closeMenu = () => toggleMenu(false);
  scene.showCover();
}

function closeInfo(scene, isLeaving) {
  if (!scene.classList.contains("is-info")) return;
  scene.closeMenu();
  scene.classList.remove("is-info");
  scene.showCover();
  document.documentElement.classList.remove("locked");
  if (!isLeaving) {
    stage.classList.remove("splashing");
    shapes(scene.dataset.scene);
    startSlides(scene);
    scene.querySelector(".see-more").focus({ preventScroll: true });
  }
}

addEventListener("keydown", event => {
  if (event.key !== "Escape" || !current) return;
  if (current.classList.contains("is-menu")) current.closeMenu();
  else closeInfo(current);
});


/* ---------- 6. START ---------- */

[ukh, godsbanen, makerlab].forEach(setUpPlace);
scenes.forEach(scene => scene.inert = true);

document.querySelector(".scroll-cue").addEventListener("click", event => {
  event.preventDefault();
  steerTo(1);
});

// Load the pictures early so the menus feel instant
addEventListener("load", () => Object.values(PLACES).forEach(place =>
  [...place.slides, ...Object.values(place.items)].forEach(item => { new Image().src = "images/" + item.image; })));

document.fonts.ready.then(() => {
  const first = Math.round(scrollY / stops[0].offsetHeight);
  if (first > 0) { heroHasPlayed = true; shapes("hero"); }
  goTo(scenes[first]);
  addEventListener("scroll", readScroll, { passive: true });
});
