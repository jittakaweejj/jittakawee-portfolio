/* =========================================================
   Jittakawee — Portfolio
   script.js  (vanilla JS, no libraries)
   ========================================================= */

/* ---------------------------------------------------------
   1. PROJECT DATA
   Edit text, meta and images for each project page here.
   - hero:    { image: "path" }  or  { video: "path", poster: "path" }
              add  contain: true  to show the whole image (for icons / artwork)
              add  full: true     to show the whole photo at its own size, no grey box
              add  wide: true     to let it run almost edge to edge (1337px of 1440, page19nov-16)
              add  width: 1100    to show it narrower and centred (px on the 1440px design)
              add  print: true    to give each page in a transparent PNG a soft paper shadow
              add  tall: true     for a portrait photo / video: fits the screen height, centred
              add  labels: [...]  small captions placed on top of the image (Puen Phusa)
              or   { full: true, row: [{ src, ratio }, …] }  for photos side by side, same height
   - collab:  ["Name", …]  optional, shown as "Collaboration" next to the meta
   - text:    paragraphs, shown in one column (page19nov-17)
   - gallery: images under the text (see the layouts below)
   The order here = the order of the "previous / next" links.
   --------------------------------------------------------- */
const PROJECTS = {
  entity: {
    title: "Dialogue of Entity",
    meta: ["Display Design", "2026"],
    collab: ["Pakaporn Suwannapruk", "Woramet Harilertrat"],
    hero: { video: "./entity/entities.mp4", poster: "./entity/entity1.jpg" },
    textGap: true,
    text: [
      "In the human world, survival depends on connection, not only among people, but also between humans and their environment. We adapt through learning, cooperation, and cultural exchange, continuously reshaping our behaviors, technologies, and social systems to fit changing conditions.",
      "This project sends <em>Tillandsia</em>, an air plant renowned for its adaptability, into the ark as a living metaphor. Capable of thriving in harsh environments and reproducing asexually, <em>Tillandsia</em> embodies a remarkable form of independence. Yet this independence is not isolation; it is the result of a long evolutionary dialogue with its surroundings.",
      "Every connection relies on sensory perception, which all organisms possess in different ways. Through sensory design, this work captures the bond between humans and nature by foregrounding how plants perceive touch, light, and sound. By translating these subtle interactions into something perceptible to us, the project creates a quiet understanding between plant and human."
    ],
    // galleryColumns = choose exactly which images go in the left and right columns
    galleryColumns: {
      left:  ["./entity/entity1.jpg", "./entity/entity2.jpg"],
      right: ["./entity/entity3.jpeg", "./entity/entity4.jpg"]
    },
    gallery: []
  },

  again: {
    title: "Again And Again",
    meta: ["Riso print zine", "2026", "18 pgs"],
    hero: { image: "./again/again-full.png", full: true, wide: true },
    text: [
      "Across Bangkok’s streets, plastic objects quietly shape the rhythm of everyday life. Chairs, crates, bags, and carts support acts of selling, storing, and moving, appearing again and again in different corners of the city. Though they serve different purposes, they share familiar forms and vibrant colors. Lightweight and portable, these objects allow spaces to shift and transform with ease, allowing concrete sidewalks to become markets, seating, or places of exchange. As documented through these pages, their repetition and presence form a subtle visual language that gently organizes and defines the city."
    ],
    // "free" layout = each image placed exactly where it is on page19nov-16.
    // x, y, w are in px on the 1440px-wide design; the frame is the area they sit in.
    // slider (SLIDES_EVERYWHERE): these images after the hero, landscape, shown smaller
    slideImages: ["./again/web/again1.jpg", "./again/web/again2.jpg", "./again/web/again3.jpg", "./again/web/again4.jpg", "./again/web/again5.jpg"],
    slideScale: 0.72,   // slides 2–6 at 72% of the frame
    slideRatio: "1297 / 480",   // frame shape (width / height): shorter frame = less empty space above
    galleryLayout: "free",
    galleryFrame: { x: 71, y: 1187, w: 1303, h: 1380 },
    gallery: [
      { src: "./again/again1.jpg",       x: 76.1,   y: 1187,   w: 647.6 },
      { src: "./again/again2.jpg",       x: 785.5,  y: 1187,   w: 587.4 },
      { src: "./again/again3.jpg",       x: 76.5,   y: 1672.2, w: 648.6 },
      { src: "./again/again4-strip.jpg", x: 785.5,  y: 1786.5, w: 285.4 }, // rotated + cropped
      { src: "./again/again5-strip.jpg", x: 1088.3, y: 1786.7, w: 284.4 }  // rotated + cropped
    ]
  },

  ven: {
    title: "The Vengeance Rise",
    meta: ["Installation", "2026"],
    collab: ["Gunlayakorn Yamebubpha", "Pimpaeva Vanidpisit", "Pakaporn Suwannapruk", "Phurichaya Saengjan", "Woramet Harilertrat"],
    hero: { image: "./ven/ven.JPG", full: true },
    text: [
      "As industrialization expands into the Atchafalaya Basin, human construction becomes increasingly invasive to the ecosystem. Unable to move, the trees of the Atchafalaya must adapt to withstand construction damage. With metallic leaves, a steel trunk, and pipe-like vines, the tree transforms, yet faint traces of its original form remain in the slightest hints of wooden branches left behind. This display is designed to create a surreal scene of a metallic tree emerging from the ground, its aluminum surfaces reflecting local light sources that shift throughout the day, echoing the changing light and wetland surfaces of the Atchafalaya. Through these elements, the display becomes a monument, allowing viewers to witness the transformation between nature and industrial invasion from every perspective."
    ],
    galleryColumns: {
      left:  ["./ven/ven1.JPG", "./ven/ven3.JPG"],
      right: ["./ven/ven2.JPG", "./ven/ven4.JPG"]
    },
    gallery: []
  },

  phusa: {
    title: "Puen Phusa",
    meta: ["Identity Design", "2025"],
    // collage from page19nov-15; labels: x / y = where the caption sits (px on the 1440px design)
    hero: {
      image: "./phusa/phusa-collage.png",
      full: true,
      frame: { x: 76, y: 340, w: 1297, h: 700 },
      labels: [
        { text: "Brochure",                       x: 76.2,   y: 335.1 },
        { text: "Ticket",                         x: 1018,   y: 328.9 },
        { text: "Product label",                  x: 1234.2, y: 328.7 },
        { text: "Fabric label",                   x: 1016.8, y: 527.4 },
        { text: "Fabric collection",              x: 694.1,  y: 577.9 },
        { text: "Fabric care<br>instruction card", x: 1233.2, y: 649.8 },
        { text: "Postcard",                       x: 1012.8, y: 758.8 }
      ]
    },
    text: [
      "Identity design for Puenphusa The Textile Exhibition blends traditional Thai textile patterns and cultural symbolism with contemporary design.<br>It celebrates the craftsmanship, stories, and heritage woven into every fabric, connecting the past with the present."
    ],
    galleryColumns: {
      left:  ["./phusa/phusa2-new.jpg"],
      right: ["./phusa/phusa1-web.png", "./phusa/phusa3-web.png"]
    },
    gallery: []
  },

  whatisee: {
    title: "What I see",
    meta: ["Photography", "2025", "6x9 in."],
    hero: { image: "./what/what-full.png", full: true, width: 1100 },
    // textFit = the block is as wide as its longest line and sits in the middle; <br> = line break
    textGap: true,
    textFit: true,
    textX: 221,   // left edge of the text, px on the 1440 design = left edge of the white box above
    text: [
      "Have you ever wondered what the world might look like through the eyes of what’s left behind those<br>forgotten, discarded things that quietly stay in place as we pass by?",
      "“What I see” is a series of photographs that invites viewers to see the world from new angles through<br>all those eyes in various places, revealing how each object’s perspective changes depending on its location."
    ],
    galleryColumns: {
      left:  ["./what/what3.jpg"],
      right: []
    },
    gallery: []
  },

  terra: {
    title: "Terra Magazine",
    meta: ["Publication", "2025"],
    // print: true = each page gets a soft paper shadow (flat, no tilt)
    hero: { image: "./terra/terra-full.png", full: true, print: true },
    textGap: true,
    text: [
      "This magazine approaches vernacular architecture not as something ordinary or outdated, but as a quiet form of intelligence embedded in everyday life. Carrying accumulated wisdom shaped by climate, local materials, habits, and rituals, these structures form an invisible dialogue between humans and their environment. Rather than celebrating surface beauty, the publication focuses on how architecture performs, adapts, and remembers. Through layered imagery, narrative fragments, and material observation, it reveals how simple buildings act as cultural archives, recording the ways people live, survive, and belong to a place.",
      "Within this framework, this issue explores vernacular architecture as a dynamic temporal system rather than a fixed object. Far from static, these structures expand, contract, open, close, and rise in rhythm with weather, harvest, and cyclical time. Rather than resisting nature, these buildings negotiate with seasonal change by responding to heat, drought, rain, cold, and monsoon. Through this lens, the issue invites readers to slow down, observe closely, and rediscover meaning in what is often overlooked."
    ],
    galleryColumns: {
      left:  ["./terra/terra1.jpg"],
      right: ["./terra/terra2.jpg"]
    },
    gallery: []
  },

  betong: {
    title: "Betong",
    meta: ["Graphic Design", "2025"],
    // slides = several images / videos in one frame, click or swipe left / right to see them
    hero: {
      slides: [
        "./Betong/web/betong1.mp4",
        "./Betong/web/betong2.jpg",
        "./Betong/web/betong3.png",
        "./Betong/web/betong4.png",
        "./Betong/web/betong5.png"
      ]
    },
    text: [
      "This project represents Betong, the southernmost town in Thailand, as a dynamic center of multiculturalism where Thai, Chinese, and Malay communities coexist. By combining cultural symbols, colors, typography, and graphic patterns, the design creates a unified visual identity that reflects Betong’s rich heritage and unique character. It aims to celebrate cultural diversity, strengthen the town’s identity, and create a memorable image for visitors."
    ],
    gallery: []
  },

  self: {
    title: "Self",
    meta: ["Experimental Drawing", "2025", "297 × 420 mm."],
    hero: { image: "./icon/web/self.jpg", full: true },
    text: [
      "An experiment asking seven people to draw themselves from memory showed that we struggle to accurately recall our own physical details.",
      "The results revealed that our self perception is often idealized and our visual identity relies heavily on external accessories like hairstyles, earrings, and glasses rather than just actual facial features."
    ],
    gallery: []
  },

  banner: {
    title: "Osaka Aquarium Kaiyukan Banner",
    meta: ["Graphic Design", "2024"],
    collab: ["Tanrutai Laungsuree"],
    // slides = click or swipe left / right to see them (no grey box)
    hero: {
      slides: [
        "./icon/web/banner.png",
        "./banner/web/banner1.png",
        "./banner/web/banner2.png"
      ]
    },
    text: [
      "The banner design for Osaka Aquarium Kaiyukan features an intriguing visual of the central enclosure, which stretches from the top to the bottom of the aquarium, offering a unique perspective from each floor. Two whale sharks swim gracefully in the central tank along with other iconic species from various ocean layers ranging from seals to crabs. The color palette consists of red inspired from the vibrant character of the city, blue representing the bay of Osaka, and the other shades of blue emphasizing the depth of the ocean. The design evokes the sense of a deep dive and invites visitors to journey through the different layers of the ocean and discover its wonders."
    ],
    gallery: []
  },

  bellenos: {
    title: "Bellenos",
    meta: ["Paper Sculpture", "2024"],
    // row = several photos side by side above the text, all the same height
    // (ratio = width / height of each photo)
    hero: {
      full: true,
      row: [
        { src: "./bellenos/bellenos-web.jpg",  ratio: 2046 / 2400 },
        { src: "./bellenos/bellenos1-web.jpg", ratio: 2400 / 1900 }
      ]
    },
    text: [
      "The concept is to reimagine nature by creating fictional insects through paper sculpture. Inspired by real insects, the design explores imaginative shapes, structures, and textures using materials such as cardboard, colored paper, and translucent paper.",
      "The goal is to create a unique and visually engaging insect sculpture that combines creativity, material exploration, and artistic expression."
    ],
    galleryColumns: {
      left:  ["./bellenos/bellenos2-landscape.jpg"], // rotated to landscape
      right: ["./bellenos/bellenos3-landscape.jpg"]  // rotated to landscape
    },
    gallery: []
  },

  nothing: {
    title: "Nothing But Dream",
    meta: ["Digital Illustration", "2023"],
    hero: { image: "./nothing/web/nothing.jpg", full: true, tall: true },
    textGap: true, // a small space between paragraphs (this page has several)
    text: [
      "Music is one thing that can comforts and heals the hearts of many people, and I am one of them.",
      "Because of that, it inspired me to create an instrumental music band called Nothing But Dream. I came up with this name because I believe that having dreams keeps people alive, and I want to pass on songs of dreams, memories, and hopes that will help people go through the hard times.",
      "<strong>Band Logo</strong><br>Derived from the abbreviation of the name Nothing But Dream as NBD.",
      "The band consists of 3 members, presented in the form of stained-glass images and the character designs are based on the Oneiroi who are the dark-winged spirits or gods of dreams in Greek mythology. They’re Contain Morpheus who often appears in human form, Phobetor who had the ability to appear as animals or monsters and last one, Phantasos who was able to appear as inanimate objects, such as stones, wood or appear in the form of a woman. I also add an element of cavernous home in Erebus like a poppy and the shape of the frame is like a door that connects the realm of reality and dreams. For the musical instruments, it was inspired from ancient Greece musical instruments like the kithara, Aulos and Lyre."
    ],
    // Step 1 → Step 4 in one transparent PNG, full width under the text
    gallery: ["./nothing/nothing-steps.png"],
    galleryLayout: "wide"
  },

  samsara: {
    title: "Samsara",
    meta: ["Animation", "2023"],
    hero: { video: "./samsara.mp4", poster: "./icon/web/samsara.jpg", full: true, tall: true },
    text: [
      "The decomposition of the body is a natural.",
      "Humans in the past did not understand natural phenomena and provoking fear until various rituals took place such as funeral ceremonies. One of the reasons why funeral rites were performed was because humans believed that rotting bodies were the result of evil energy of the devil. This work therefore compares apples to human cadavers which gradually decompose naturally as well. It shows how human fear in the past was nothing."
    ],
    gallery: []
  }
};

/* ---------------------------------------------------------
   1b. ARCHIVE PHOTOS (page19nov-20)
   Two columns. w = width, x = shift from the column's left edge
   (px on the 1440px design). Add / remove photos here.
   --------------------------------------------------------- */
const ARCHIVE_FRAME = { x: 77, y: 386, w: 1292, h: 1799 };
const ARCHIVE = [
  // x, y, w, h = the box on page19nov-20 (px on the 1440px design)
  // images = the photos in that box; more than one → click / swipe to see the next
  { x: 77,  y: 386,  w: 583, h: 389, images: ["wave"] },
  { x: 825, y: 897,  w: 544, h: 725, images: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9", "t10"] },
  { x: 77,  y: 1132, w: 381, h: 263, images: ["a1"] },
  { x: 77,  y: 1756, w: 643, h: 429, images: ["p10", "p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9", "p11", "p12", "p13"] }
];

/* ---------------------------------------------------------
   2. Helpers
   --------------------------------------------------------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   3. Home – letter-by-letter reveal of "Jittakawee"
   --------------------------------------------------------- */
(function splitHeroName() {
  const el = $("#heroName");
  if (!el) return;
  const word = el.textContent.trim();
  el.setAttribute("aria-label", word);
  el.innerHTML = [...word]
    .map((ch, i) => `<span class="char" aria-hidden="true" style="--i:${i}">${ch}</span>`)
    .join("");
})();

/* ---------------------------------------------------------
   4. Home – scattered letters + moving photos
      Letters start scattered (positions below, % of the page area,
      taken from your sketch). Each click: the letters gather into
      "Jittakawee" (or scatter again) and the photos swap places.
   --------------------------------------------------------- */
const SCATTER = [            // J  i  t  t  a  k  a  w  e  e
  { x: 16.8, y: 23.9, r: -8 },
  { x: 24.1, y: 49.7, r:  6 },
  { x: 33.4, y: 65.6, r: -4 },
  { x: 42.4, y: 34.8, r:  8 },
  { x: 51.0, y: 50.1, r: -6 },
  { x: 69.7, y: 19.8, r:  5 },
  { x: 71.4, y: 38.0, r: -7 },
  { x: 68.8, y: 65.6, r:  4 },
  { x: 78.7, y: 81.2, r: -5 },
  { x: 87.8, y: 69.1, r:  7 }
];

(function homePlay() {
  const stage = $(".home-stage");
  const name = $("#heroName");
  if (!stage || !name) return;
  const chars = $$(".char", name);
  const photos = $$(".home-photo", stage);
  const VARS = ["--x", "--y", "--w", "--o", "--mx", "--my", "--mw"];
  // the spots the photos can move between = where they start
  const spots = photos.map(img => VARS.map(v => img.style.getPropertyValue(v)));
  let order = photos.map((_, n) => n);

  // how far each letter has to travel from its place in the name to its scattered spot
  function placeScatter() {
    const w = stage.clientWidth, h = stage.clientHeight;
    chars.forEach((c, n) => {
      const s = SCATTER[n % SCATTER.length];
      const cx = name.offsetLeft + c.offsetLeft + c.offsetWidth / 2;
      const cy = name.offsetTop + c.offsetTop + c.offsetHeight / 2;
      c.style.setProperty("--dx", `${(s.x / 100 * w - cx).toFixed(1)}px`);
      c.style.setProperty("--dy", `${(s.y / 100 * h - cy).toFixed(1)}px`);
      c.style.setProperty("--r", `${s.r}deg`);
    });
  }

  function shufflePhotos() {
    // a new order where every photo lands on a different spot
    let next;
    do { next = [...order].sort(() => Math.random() - .5); }
    while (next.some((v, n) => v === order[n]));
    order = next;
    photos.forEach((img, n) => {
      VARS.forEach((v, k) => img.style.setProperty(v, spots[order[n]][k]));
    });
  }

  stage.addEventListener("click", () => {
    stage.classList.add("is-clicked");
    name.classList.toggle("is-gathered");
    shufflePhotos();
  });

  placeScatter();
  // fonts change the letter widths → measure again once they've loaded / on resize
  if (document.fonts) document.fonts.ready.then(placeScatter);
  window.addEventListener("resize", placeScatter);
  window.addEventListener("hashchange", () => requestAnimationFrame(placeScatter));
})();

/* ---------------------------------------------------------
   5. Router (hash based single-page navigation)
      #/              → Home
      #/about         → About
      #/works         → Works grid
      #/works/<id>    → Project detail
      #/archive       → Archive
   --------------------------------------------------------- */
const pages = $$(".page");
let currentPage = null;
let worksScrollY = 0;

function parseRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "about")   return { page: "about" };
  if (parts[0] === "archive") return { page: "archive" };
  if (parts[0] === "works" && parts[1] && PROJECTS[parts[1]]) return { page: "project", id: parts[1] };
  if (parts[0] === "works")   return { page: "works" };
  return { page: "home" };
}

function showPage({ page, id }) {
  // remember where we were on Works so "back" returns to the same spot
  if (currentPage === "works") worksScrollY = window.scrollY;

  if (page === "project") renderProject(id);

  pages.forEach(p => p.classList.toggle("is-active", p.dataset.page === page));
  document.body.dataset.page = page; // lets the header change style per page (style.css)

  // highlight the matching nav link
  const navKey = page === "project" || page === "archive" ? "works" : page;
  $$("[data-nav]").forEach(a => a.classList.toggle("is-current", a.dataset.nav === navKey));

  // pause videos when leaving the project page
  if (page !== "project") $$("#projectView video").forEach(v => v.pause());

  const fromProjectToWorks = page === "works" && currentPage === "project";
  const targetY = fromProjectToWorks ? worksScrollY : 0;
  window.scrollTo({ top: targetY, behavior: currentPage && !reduceMotion ? "smooth" : "auto" });

  const titles = { home: "Jittakawee", about: "About", works: "Works", archive: "Archive" };
  document.title = (page === "project" ? PROJECTS[id].title : titles[page]) + " — Jittakawee Kaewbuasa";

  currentPage = page;
}

/* ---------------------------------------------------------
   6. Project detail page – built from PROJECTS
   --------------------------------------------------------- */
/* true  = every project shows ALL its images (hero + gallery) in one frame,
           click / swipe left–right to see them, like Betong
   false = back to the separate layouts (hero on top, gallery under the text) */
const SLIDES_EVERYWHERE = true;

// collect a project's hero + gallery images, in reading order, into one slide list
function allSlides(p) {
  const h = p.hero;
  if (h.slides) return h;
  const src = it => (typeof it === "string" ? it : it.src);
  const list = [];
  if (h.video) list.push(h.video);
  else if (h.row) list.push(...h.row.map(src));
  else if (h.image) list.push(h.image);
  if (p.slideImages) return { slides: [...list, ...p.slideImages] };
  if (p.galleryColumns) {
    const { left = [], right = [] } = p.galleryColumns;
    for (let n = 0; n < Math.max(left.length, right.length); n++) {
      if (left[n]) list.push(src(left[n]));
      if (right[n]) list.push(src(right[n]));
    }
  }
  list.push(...p.gallery.map(src));
  return { slides: list };
}

function renderProject(id) {
  const p = PROJECTS[id];
  const h = SLIDES_EVERYWHERE ? allSlides(p) : p.hero;
  const ids = Object.keys(PROJECTS);
  const i = ids.indexOf(id);
  const prevId = ids[(i - 1 + ids.length) % ids.length];
  const nextId = ids[(i + 1) % ids.length];

  let hero;
  if (h.slides) {
    const slide = (src, n) => /\.(mp4|webm|mov)$/i.test(src)
      ? `<video src="${src}" autoplay muted loop playsinline></video>`
      : `<img src="${src}" alt="${p.title} — image ${n + 1}" ${n ? 'loading="lazy"' : ""} draggable="false">`;
    // slideScale: every slide after the first is shown smaller inside the frame
    hero = carouselHtml(h.slides.map(slide), p.slideScale);
  } else if (h.video) {
    hero = `<video src="${h.video}" poster="${h.poster || ""}" autoplay muted loop playsinline${h.tall ? "" : " controls"}></video>`;
  } else if (h.row) {
    hero = `<div class="hero-row">${h.row
      .map((it, n) => `<figure style="flex:${it.ratio}"><img src="${it.src}" alt="${p.title} — image ${n + 1}"></figure>`)
      .join("")}</div>`;
  } else {
    hero = `<img src="${h.image}" alt="${p.title}">`;
  }

  // captions on top of the hero image (positions in % of the frame)
  if (h.labels && h.frame) {
    const f = h.frame;
    hero += h.labels.map(l =>
      `<span class="hero-label" style="left:${((l.x - f.x) / f.w * 100).toFixed(2)}%;top:${((l.y - f.y) / f.h * 100).toFixed(2)}%">${l.text}</span>`
    ).join("");
  }

  const heroClasses = ["project__hero",
    h.contain && "project__hero--contain",
    h.full && "project__hero--full",
    h.wide && "project__hero--wide",
    h.print && "project__hero--print",
    h.tall && "project__hero--tall",
    h.labels && "project__hero--labelled",
    h.slides && "project__hero--slides"
  ].filter(Boolean).join(" ");
  const heroStyle = h.width ? ` style="--hero-w:${h.width}"`
    : p.slideRatio && SLIDES_EVERYWHERE ? ` style="--slide-ratio:${p.slideRatio}"` : "";

  // a gallery item is either "path" or { src: "path", ratio: "w / h" } (ratio crops it to that shape)
  const figure = (item, n) => {
    const { src, ratio } = typeof item === "string" ? { src: item } : item;
    const style = ratio ? ` class="is-cropped" style="aspect-ratio:${ratio}"` : "";
    return `<figure${style}><img src="${src}" alt="${p.title} — image ${n + 1}" loading="lazy"></figure>`;
  };

  // two columns: left 643px, right 587px, 66px apart (page19nov-17)
  const columns = ({ left = [], right = [] }, start, extra = "") =>
    `<div class="project__gallery project__gallery--split${extra}">
      <div>${left.map((item, n) => figure(item, start + n)).join("")}</div>
      <div>${right.map((item, n) => figure(item, start + left.length + n)).join("")}</div>
    </div>`;

  const heroColumns = p.heroColumns ? columns(p.heroColumns, 1, " project__gallery--above") : "";

  let gallery = "";
  if (SLIDES_EVERYWHERE) {
    // every image is already in the slider at the top
  } else if (p.gallery.length && p.galleryLayout === "free" && p.galleryFrame) {
    const f = p.galleryFrame;
    const pct = (v, total) => `${(v / total * 100).toFixed(3)}%`;
    gallery = `<div class="project__gallery project__gallery--free" style="aspect-ratio:${f.w} / ${f.h}">${p.gallery
      .map((item, n) => `<figure${item.w < 400 ? ' class="is-narrow"' : ""} style="left:${pct(item.x - f.x, f.w)};top:${pct(item.y - f.y, f.h)};width:${pct(item.w, f.w)}">
          <img src="${item.src}" alt="${p.title} — image ${n + 1}" loading="lazy"></figure>`)
      .join("")}</div>`;
  } else if (p.galleryColumns) {
    gallery = columns(p.galleryColumns, 100);
  } else if (p.gallery.length && p.galleryLayout === "wide") {
    // one image after another, each the full width of the page
    gallery = `<div class="project__gallery project__gallery--wide">${p.gallery.map(figure).join("")}</div>`;
  } else if (p.gallery.length) {
    gallery = `<div class="project__gallery">${p.gallery.map(figure).join("")}</div>`;
  }

  const swirl = `<img src="./assets/swirls/swirl-left-1.png" alt="">`;

  $("#projectView").innerHTML = `
    <header class="project__head">
      <h2 class="project__title">${p.title}</h2>
      <div class="project__info">
        <p class="project__meta">${p.meta.join("<br>")}</p>
        ${p.collab ? `<p class="project__collab">Collaboration<small>${p.collab.join("<br>")}</small></p>` : ""}
      </div>
    </header>

    <div class="${heroClasses}"${heroStyle}>${hero}</div>

    ${heroColumns}

    <div class="project__text${p.textGap ? " project__text--gap" : ""}${p.textFit ? " project__text--fit" : ""}"${p.textX != null && !SLIDES_EVERYWHERE ? ` style="--text-x:${p.textX}"` : ""}>${p.text.map(t => `<p>${t}</p>`).join("")}</div>

    ${gallery}

    <nav class="project__nav" aria-label="More projects">
      <a href="#/works/${prevId}" class="swirl-link">${swirl}<span>${PROJECTS[prevId].title}</span></a>
      <a href="#/works" class="swirl-link">${swirl}<span>Works</span>${swirl}</a>
      <a href="#/works/${nextId}" class="swirl-link"><span>${PROJECTS[nextId].title}</span>${swirl}</a>
    </nav>
  `;

  $$("#projectView .carousel").forEach(initCarousel);
}

/* ---------------------------------------------------------
   6b. Carousel – one frame, slide left / right
       (Betong top images, Archive t / p photos)
   --------------------------------------------------------- */
function carouselHtml(items, scale) {
  const many = items.length > 1;
  const cls = n => (scale && n > 0 ? ` class="carousel__slide is-small" style="--s:${scale}"` : ` class="carousel__slide"`);
  return `<div class="carousel${many ? " is-many" : ""}">
    <div class="carousel__view"><div class="carousel__track">${items
      .map((it, n) => `<div${cls(n)}>${it}</div>`).join("")}</div></div>
    ${many ? `<div class="carousel__nav">
      <button type="button" class="carousel__btn" data-dir="-1" aria-label="Previous">‹</button>
      <span class="carousel__count"><span class="carousel__now">1</span> / ${items.length}</span>
      <button type="button" class="carousel__btn" data-dir="1" aria-label="Next">›</button>
    </div>` : ""}
  </div>`;
}

function initCarousel(root) {
  const track = $(".carousel__track", root);
  const now = $(".carousel__now", root);
  const total = track.children.length;
  let index = 0;

  const go = dir => {
    if (total < 2) return;
    index = (index + dir + total) % total;
    track.style.transform = `translateX(${-index * 100}%)`;
    now.textContent = index + 1;
  };

  $$(".carousel__btn", root).forEach(b =>
    b.addEventListener("click", e => { e.stopPropagation(); go(+b.dataset.dir); }));

  // tap / click the picture = open it big (zoom view); swipe left / right = next / previous
  const view = $(".carousel__view", root);
  let startX = null;
  view.addEventListener("pointerdown", e => { startX = e.clientX; });
  view.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { go(dx > 0 ? -1 : 1); return; }
    const srcs = $$(".carousel__slide", root).map(sl => {
      const m = sl.querySelector("img");
      return m ? m.currentSrc || m.src : null;
    });
    if (srcs[index]) openLightbox(srcs, index, i => go(i - index));
  });
}

/* ---------------------------------------------------------
   6c. Zoom view - one picture full screen
       tap the picture = zoom in / out, swipe or arrows = next,
       close button / Esc / tap outside = close
   --------------------------------------------------------- */
const lightbox = (() => {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `
    <button type="button" class="lightbox__close" aria-label="Close">×</button>
    <div class="lightbox__stage"><img class="lightbox__img" alt=""></div>
    <div class="lightbox__nav">
      <button type="button" class="lightbox__btn" data-dir="-1" aria-label="Previous">‹</button>
      <span class="lightbox__count"></span>
      <button type="button" class="lightbox__btn" data-dir="1" aria-label="Next">›</button>
    </div>`;
  document.body.appendChild(box);
  return box;
})();

let lbList = [], lbIndex = 0, lbSync = null;
const lbImg = $(".lightbox__img", lightbox);

function lbShow() {
  const real = lbList.map((src, i) => [src, i]).filter(([src]) => src);
  lbImg.classList.remove("is-zoomed");
  lbImg.style.transformOrigin = "";
  lbImg.src = lbList[lbIndex];
  const pos = real.findIndex(([, i]) => i === lbIndex);
  $(".lightbox__count", lightbox).textContent = `${pos + 1} / ${real.length}`;
  lightbox.classList.toggle("is-single", real.length < 2);
}
function lbStep(dir) {
  // skip videos (no picture to show)
  let i = lbIndex;
  do { i = (i + dir + lbList.length) % lbList.length; } while (!lbList[i] && i !== lbIndex);
  lbIndex = i;
  lbShow();
  if (lbSync) lbSync(lbIndex);
}
function openLightbox(list, index, sync) {
  lbList = list; lbIndex = index; lbSync = sync;
  lbShow();
  lightbox.classList.add("is-open");
  document.documentElement.classList.add("no-scroll");
}
function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.documentElement.classList.remove("no-scroll");
}

$(".lightbox__close", lightbox).addEventListener("click", closeLightbox);
$$(".lightbox__btn", lightbox).forEach(b => b.addEventListener("click", () => lbStep(+b.dataset.dir)));
lightbox.addEventListener("click", e => {
  if (e.target === lightbox || e.target.classList.contains("lightbox__stage")) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") lbStep(1);
  if (e.key === "ArrowLeft") lbStep(-1);
});

// tap = zoom in where you tapped / zoom out again; swipe = next / previous
let lbStart = null;
lbImg.addEventListener("pointerdown", e => { lbStart = { x: e.clientX, y: e.clientY }; });
lbImg.addEventListener("pointerup", e => {
  if (!lbStart) return;
  const dx = e.clientX - lbStart.x, dy = e.clientY - lbStart.y;
  lbStart = null;
  const zoomed = lbImg.classList.contains("is-zoomed");
  if (!zoomed && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { lbStep(dx > 0 ? -1 : 1); return; }
  if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
    if (!zoomed) {
      const r = lbImg.getBoundingClientRect();
      lbImg.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    }
    lbImg.classList.toggle("is-zoomed");
  }
});
// while zoomed: move the mouse, or drag a finger, to look around the picture
lbImg.addEventListener("pointermove", e => {
  if (!lbImg.classList.contains("is-zoomed")) return;
  if (e.pointerType !== "mouse" && !lbStart) return;
  const r = lightbox.getBoundingClientRect();
  lbImg.style.transformOrigin = `${e.clientX / r.width * 100}% ${e.clientY / r.height * 100}%`;
});

/* ---------------------------------------------------------
   7. Archive – photos placed like page19nov-20;
      boxes with several photos slide to the next one on click / swipe
   --------------------------------------------------------- */
(function renderArchive() {
  const grid = $("#archiveGrid");
  if (!grid) return;
  const f = ARCHIVE_FRAME;
  const pct = (v, total) => `${(v / total * 100).toFixed(3)}%`;
  grid.style.aspectRatio = `${f.w} / ${f.h}`;

  grid.innerHTML = ARCHIVE.map(box => {
    const imgs = box.images.map((src, n) =>
      `<img src="./archive/web/${src}.jpg" alt="Archive photo ${src}" ${n ? 'loading="lazy"' : ""} draggable="false">`);
    return `<figure class="archive-box"
        style="left:${pct(box.x - f.x, f.w)};top:${pct(box.y - f.y, f.h)};width:${pct(box.w, f.w)};--box-ratio:${box.w} / ${box.h}">
        ${carouselHtml(imgs)}
      </figure>`;
  }).join("");

  $$(".carousel", grid).forEach(initCarousel);
})();

window.addEventListener("hashchange", () => showPage(parseRoute()));
showPage(parseRoute());

/* Works + project pages: once you scroll down, the green header bar
   disappears and its letters turn green (style.css → body.is-scrolled) */
function updateScrolled() {
  document.body.classList.toggle("is-scrolled", window.scrollY > 10);
  // About: once the green Contact footer reaches the header, use light letters again
  const contact = document.getElementById("contact");
  const header = document.querySelector(".site-header");
  const overDark = document.body.dataset.page === "about" && contact && header &&
    contact.getBoundingClientRect().top < header.offsetHeight;
  document.body.classList.toggle("is-over-dark", !!overDark);
}
window.addEventListener("scroll", updateScrolled, { passive: true });
window.addEventListener("hashchange", () => requestAnimationFrame(updateScrolled));
updateScrolled();

/* ---------------------------------------------------------
   8. Works – category filters
   --------------------------------------------------------- */
(function setupFilters() {
  const buttons = $$(".filter");
  const works = $$(".work");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach(b => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on);
      });

      const matches = w => filter === "all" || w.dataset.cats.split(" ").includes(filter);

      // fade out the ones that should go…
      works.forEach(w => {
        w.classList.remove("is-entering");
        if (!matches(w) && !w.classList.contains("is-hidden")) w.classList.add("is-leaving");
      });

      // …then swap and fade in the new set
      setTimeout(() => {
        works.forEach(w => {
          const show = matches(w);
          const wasHidden = w.classList.contains("is-hidden");
          w.classList.remove("is-leaving");
          w.classList.toggle("is-hidden", !show);
          if (show && wasHidden) w.classList.add("is-entering");
        });
      }, reduceMotion ? 0 : 280);
    });
  });
})();

/* ---------------------------------------------------------
   9. Works – shake the picture, then open the project
   --------------------------------------------------------- */
$$(".work__link").forEach(link => {
  link.addEventListener("click", e => {
    if (reduceMotion || e.metaKey || e.ctrlKey) return; // let the link work normally
    e.preventDefault();
    link.classList.remove("is-shaking");
    void link.offsetWidth; // restart animation if clicked twice
    link.classList.add("is-shaking");
    setTimeout(() => {
      link.classList.remove("is-shaking");
      location.hash = link.getAttribute("href");
    }, 450);
  });
});

/* ---------------------------------------------------------
   10. Contact form – opens the visitor's email app
       (no server needed; swap for Formspree etc. if you like)
   --------------------------------------------------------- */
(function setupContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const { email, subject, message } = form.elements;

    if (!email.value || !email.checkValidity() || !subject.value.trim() || !message.value.trim()) {
      status.textContent = "Please fill in your email, a subject and a message.";
      return;
    }

    const body = `${message.value.trim()}\n\n— ${email.value.trim()}`;
    location.href =
      `mailto:jittakaweejj@gmail.com?subject=${encodeURIComponent(subject.value.trim())}` +
      `&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app…";
    form.reset();
  });
})();
