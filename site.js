{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  $$(".soc").forEach(e => e.innerHTML = LINKS.map(([n, u, d]) => `<a href="${u}"${u.startsWith("http") ? ` target="_blank" rel="noopener"` : ""} aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24">${d}</svg></a>`).join(""));
  $("#ints").innerHTML = INTERESTS.map(([n, d]) => `<li><svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>${n}</li>`).join("");
  $("#reel").innerHTML = NEWS.map(n => `<article><div class="shot">${n.image ? `<img src="img/${n.image}" alt="" class="${n.fit || ""}">` : `<span>${esc(n.plate)}</span>`}</div><p class="when">${n.date}</p><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p></article>`).join("");
  const pic = (f, t) => `<button class="zoom" data-src="img/${f}.webp" data-cap="${esc(t)}"><img src="img/${f}.webp" alt="${esc(t)}"></button>`;
  $("#clubs").innerHTML = CLUBS.map(([f, o, r, w, d, p = []]) => `<li><span><img src="img/${f}.webp" alt=""></span><div><h3>${esc(o)}</h3><p><strong>${esc(r)}</strong></p><p class="when">${w}</p><p>${esc(d)}</p></div>${p.length ? `<div class="proof">${p.map(([g, t]) => `<figure>${pic(g, t)}<figcaption>${esc(t)}</figcaption></figure>`).join("")}</div>` : ""}</li>`).join("");
  $("#bills").innerHTML = SCREENINGS.map(([f, t, w, n]) => `<li>${pic(f, `Poster for the ${t} screening at KUET, ${w}`)}<h4>${esc(t)}</h4><p class="when">${w}</p><p>${esc(n)}</p></li>`).join("");
  $("#moments").innerHTML = MOMENTS.map(([f, t]) => `<li>${pic(f, t)}<p>${esc(t)}</p></li>`).join("");
  const film = ([id, t, f, len, note]) => `<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="pv"><img src="img/${f}.webp" alt="">${len ? `<b>${len}</b>` : ""}</span><strong>${esc(t)}</strong>${note ? `<small>${esc(note)}</small>` : ""}</a>`;
  $("#filmlist").innerHTML = FILMS.map(([n, k, d, l]) => `<section data-cat="${n}"><h2>${n}</h2>${d ? `<p class="sub">${esc(d)}</p>` : ""}<div class="films ${k}">${l.map(film).join("")}</div></section>`).join("");
  $("#chips").innerHTML = ["All", ...FILMS.map(f => f[0])].map((n, i) => `<button aria-pressed="${!i}">${n}</button>`).join("");
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#chips button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$("#filmlist section").forEach(s => s.hidden = b.textContent !== "All" && s.dataset.cat !== b.textContent);
  });

  $("#leaf").innerHTML = PROPOSAL.map(([f, t]) => `<figure><button class="zoom" data-src="img/${f}.webp" data-cap="Golapgram proposal: ${esc(t)}"><img src="img/${f}.webp" alt="${esc(t)} page"></button><figcaption>${esc(t)}</figcaption></figure>`).join("");
  $("#tools").innerHTML = TOOLS.map(([g, l]) => `<div class="group"><h3>${esc(g)}</h3><ul>${l.map(([n, f]) => `<li>${f ? `<img src="img/${f}" alt="">` : `<i>${n.split(" ").map(w => w[0]).join("")}</i>`}<span>${esc(n)}</span></li>`).join("")}</ul></div>`).join("");

  // RAJUK slideshow: moves on every 4 seconds until paused
  const slides = $("#slides"), show7 = $("#show"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let at = 0, playing = !calm, seen = false;
  slides.innerHTML = RAJUK.map(([f, t, d], i) => `<article aria-label="${i + 1} of ${RAJUK.length}"><button class="zoom" data-src="img/${f}.webp" data-cap="${esc(t)}"><img src="img/${f}.webp" alt="${esc(t)}"></button><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></article>`).join("");
  $("#thumbs").innerHTML = RAJUK.map(([f, t]) => `<button aria-label="Show: ${esc(t)}"><img src="img/${f}.webp" alt=""></button>`).join("");
  const mark = () => {
    $$("#thumbs button").forEach((b, i) => i === at ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
    $("#scount").textContent = `${at + 1} / ${RAJUK.length}`; $("#splay").textContent = playing ? "Pause" : "Play";
  };
  let last = Date.now();
  const slide = i => { at = (i + RAJUK.length) % RAJUK.length; last = Date.now(); slides.scrollTo({ left: at * slides.clientWidth, behavior: calm ? "auto" : "smooth" }); mark(); };
  $("#sprev").onclick = () => slide(at - 1); $("#snext").onclick = () => slide(at + 1);
  $("#splay").onclick = () => { playing = !playing; last = Date.now(); mark(); };
  $$("#thumbs button").forEach((b, i) => b.onclick = () => slide(i));
  slides.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); slide(at + (e.key === "ArrowRight" ? 1 : -1)); } });
  let settle; slides.addEventListener("scroll", () => { clearTimeout(settle); settle = setTimeout(() => { if (slides.clientWidth) { const n = Math.round(slides.scrollLeft / slides.clientWidth); if (n !== at) { at = n; last = Date.now(); mark(); } } }, 160); }, { passive: true });
  const watch = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = Date.now(); }, { threshold: .4 }); watch.observe(show7);
  addEventListener("resize", () => slides.scrollLeft = at * slides.clientWidth);
  setInterval(() => { if (playing && seen && !document.hidden && !$("#box").open && !slides.matches(":focus-visible") && Date.now() - last > 4000) slide(at + 1); }, 250);
  mark();

  // Contour lines behind the portrait
  let c = "";
  for (let k = 1; k < 15; k++) {
    let p = "";
    for (let a = 0; a <= 72; a++) {
      const t = a / 72 * 2 * Math.PI, r = k * 30 * (1 + .16 * Math.sin(3 * t + k * .22) + .09 * Math.cos(5 * t - k * .3));
      p += (a ? "L" : "M") + (430 + r * Math.cos(t) * 1.25).toFixed(1) + " " + (150 + r * Math.sin(t)).toFixed(1);
    }
    c += `<path d="${p}Z" stroke-width="${k % 4 ? 1 : 2.2}"/>`;
  }
  $("#contours").innerHTML = c;

  // One view at a time, chosen by the address (#research, #news, ...)
  const names = { home: "Home", academics: "Academics", experience: "Experience & Skills", research: "Research", news: "News & Events", beyond: "Beyond Academics", films: "Films & Visual Stories" };
  const show = first => {
    const id = names[location.hash.slice(1)] ? location.hash.slice(1) : "home";
    $$(".page").forEach(p => p.hidden = p.id !== "p-" + id);
    $$("#nav a").forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    const n = $("#p-" + id).dataset.next;
    $("#nextlink").hash = n; $("#nextlink small").textContent = n === "home" ? "Back to" : "Next"; $("#nextlink span").textContent = names[n];
    document.body.classList.toggle("dark", id === "films");
    document.body.classList.remove("open"); $("#menu").setAttribute("aria-expanded", "false");
    if (first !== true) scrollTo(0, 0);
    move(); if (id === "experience") slides.scrollLeft = at * slides.clientWidth;
  };
  $("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", document.body.classList.toggle("open"));

  // News reel
  const reel = $("#reel");
  const move = () => {
    const w = reel.scrollWidth - reel.clientWidth;
    $("#bar").style.width = Math.min(100, (reel.scrollLeft + reel.clientWidth) / (reel.scrollWidth || 1) * 100) + "%";
    $("#prev").disabled = reel.scrollLeft < 5; $("#next").disabled = reel.scrollLeft > w - 5;
  };
  const go = d => reel.scrollBy({ left: d * (reel.firstElementChild.offsetWidth + 28), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  $("#prev").onclick = () => go(-1); $("#next").onclick = () => go(1);
  reel.addEventListener("scroll", move, { passive: true }); addEventListener("resize", move);
  reel.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } });

  // Flood simulation: plays while on screen, unless the visitor paused it or prefers less motion
  const sim = $("#sim"); let auto = false, stopped = calm;
  sim.addEventListener("pause", () => { if (!auto) stopped = true; auto = false; });
  sim.addEventListener("play", () => { if (sim.dataset.vis) stopped = false; });
  new IntersectionObserver(e => {
    const v = e[e.length - 1].isIntersecting; sim.dataset.vis = v ? "1" : "";
    if (v && !stopped) sim.play().catch(() => {}); else if (!v && !sim.paused) { auto = true; sim.pause(); }
  }, { threshold: .35 }).observe(sim);

  // Enlarge pictures
  const box = $("#box");
  document.addEventListener("click", e => {
    const z = e.target.closest(".zoom");
    if (z) { box.querySelector("img").src = z.dataset.src; box.querySelector("img").alt = z.dataset.cap; box.querySelector("p").textContent = z.dataset.cap; box.showModal(); }
    else if (e.target === box) box.close();
  });
  addEventListener("hashchange", show); show(true);
}
