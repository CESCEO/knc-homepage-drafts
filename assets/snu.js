/* 시안 A2·B2 공통 화면 조립: 아이콘, 통합검색, 진료과 슬라이드, 의료진·건강정보·공지 목록
   페이지마다 window.KNC_PAGE 로 진료과 묶음과 건강정보 칸 이름을 정한다. common.js 보다 먼저 불러온다. */
(function () {
  const K = window.KNC, P = window.KNC_PAGE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const plus = '<path d="M19.5 1.5v5M17 4h5"/>';
  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    calcheck: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.4-7 8-7s7 2.5 8 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    won: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 6L12 9l2.5 5L16 8M7.5 11h9"/>',
    file: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="11" r="1.5"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3.5"/>',
    live: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
    right: '<path d="M9 5l7 7-7 7"/>', left: '<path d="M15 5l-7 7 7 7"/>', up: '<path d="M6 14l6-6 6 6"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
    shoulder: '<circle cx="10" cy="6" r="3"/><path d="M3 21v-3a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v3"/><circle cx="15.5" cy="13.5" r="1.6"/>' + plus,
    knee: '<path d="M7 3l5 8M12 11l-3 10"/><circle cx="12" cy="11" r="2.2"/><path d="M15 9.5a4 4 0 0 1 0 3"/>' + plus,
    hand: '<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 8-7 8-2.5 0-4-1.2-5.5-3.5L3 14.5a1.5 1.5 0 0 1 2.4-1.8L8 15"/>' + plus,
    spine: '<path d="M9 2.5h6v3H9zM8.5 7.5h7v3h-7zM8 12.5h8v3H8zM8.5 17.5h7v3h-7z"/>' + plus,
    bone: '<path d="M7 4a2.5 2.5 0 0 0-2.4 3.2 2.5 2.5 0 0 0 3.2 3.2l5.8 5.8a2.5 2.5 0 0 0 3.2 3.2A2.5 2.5 0 0 0 20 17a2.5 2.5 0 0 0-3.2-2.4L11.2 9A2.5 2.5 0 0 0 9.4 4.6 2.5 2.5 0 0 0 7 4z"/><circle cx="13.2" cy="11.8" r="1.3"/>' + plus,
    run: '<circle cx="14" cy="4.5" r="2"/><path d="M6 21l4-6 3 2v4M8 12l3-4 4 2 3 3M4 11l4-3"/>' + plus,
    fracture: '<path d="M4 20l5-5M15 9l5-5M9 15l1.5-3 2 1L15 9"/><circle cx="4.5" cy="19.5" r="1.5"/><circle cx="19.5" cy="4.5" r="1.5"/>' + plus,
    density: '<path d="M4 20h16M7 20v-9M12 20V7M17 20v-6"/>' + plus,
    rehab: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>' + plus,
    xray: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 6v12M8 9h8M7.5 12h9M8 15h8"/>' + plus,
    sono: '<path d="M7 3h6l1 6H6zM10 9v5a4 4 0 0 0 4 4h2M17.5 15a3 3 0 0 1 0 6"/>' + plus,
    ward: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="11" r="1.5"/>' + plus,
    work: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>' + plus
  };
  window.kncIcon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
  $$("[data-i]").forEach(el => el.insertAdjacentHTML("afterbegin", window.kncIcon(el.dataset.i)));

  /* 의료진 카드 */
  const days = K.schedule.days;
  const docs = $("#docs");
  if (docs) docs.innerHTML = K.doctors.map(d => `
    <article class="doc">
      <img src="../assets/${d.photo}" alt="${d.name} ${d.role}" width="411" height="521" loading="lazy">
      <div class="doc-b">
        <span class="dept">정형외과 · ${esc(d.focus.join(" · "))}</span>
        <h3>${d.name}<small>${d.role}</small></h3>
        <p>${esc(d.career[3])}<br>${esc(d.career[4])}</p>
        <div class="doc-days" aria-label="외래 진료 요일">${K.schedule.doctors[d.id].map((v, i) => `<span data-v="${v}" title="${days[i]} ${({ o: "진료", s: "수술일", a: "격주 진료" })[v]}">${days[i]}</span>`).join("")}</div>
        <div class="doc-acts"><button class="b fill" type="button" data-book="${d.id}">네이버 예약</button><a class="b" href="#doctors">약력 보기</a></div>
      </div>
    </article>`).join("");

  /* 진료과 슬라이드 */
  const track = $(".c-track");
  if (track && P.centers) {
    track.innerHTML = P.centers.map((pg, pi) => `<div class="c-page" role="group" aria-roledescription="슬라이드" aria-label="${pi + 1} / ${P.centers.length}">` +
      pg.map(c => `<a class="c-item" href="${c.href || "#clinics"}"><b>${esc(c.name)}</b><small>${esc(c.sub || "바로가기")}</small>${window.kncIcon(c.icon)}</a>`).join("") + "</div>").join("");
    const nav = $(".c-nav"), prev = $(".c-arrow.prev"), next = $(".c-arrow.next");
    nav.innerHTML = P.centers.map((_, i) => `<button class="dot" type="button" aria-label="${i + 1}번째 묶음 보기"></button>`).join("");
    const dots = $$(".dot", nav);
    const go = i => {
      const left = Math.max(0, Math.min(P.centers.length - 1, i)) * track.clientWidth;
      track.scrollTo({ left });
      setTimeout(() => { if (Math.abs(track.scrollLeft - left) > 2) { track.scrollTo({ left, behavior: "instant" }); sync(); } }, 700);
    };
    const cur = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    const sync = () => { const c = cur(); dots.forEach((d, i) => d.setAttribute("aria-current", i === c)); if (prev) prev.disabled = c === 0; if (next) next.disabled = c === P.centers.length - 1; };
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    prev && prev.addEventListener("click", () => go(cur() - 1));
    next && next.addEventListener("click", () => go(cur() + 1));
    track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    sync();
  }

  /* 건강정보 3단 */
  const health = $("#health");
  if (health && P.health) {
    health.innerHTML = P.health.map(col => {
      const list = (col.extra || []).concat(K.posts.filter(p => p.type === col.type));
      const first = list[0], rest = list.slice(1, 4);
      return `<section class="h-col" aria-labelledby="h-${col.type}">
        <div class="h-bar" style="--bar:${col.color};${col.ink ? "--bar-ink:" + col.ink : ""}"><h3 id="h-${col.type}" style="font-size:13px">${col.title}</h3><a href="#info" aria-label="${col.title} 전체 보기">+</a></div>
        ${first ? `<a class="h-card" href="#info"><b>${esc(first.title)}</b><img src="../assets/${col.img}" alt="" width="454" height="300" loading="lazy"></a>` : ""}
        <ul class="h-list">${rest.map(p => `<li><a href="#info"><span>${esc(p.title)}</span><time datetime="${p.date}">${p.date.slice(5).replace("-", ".")}</time></a></li>`).join("")}</ul>
      </section>`;
    }).join("");
  }

  /* 공지 */
  const notice = $("#notice");
  if (notice) {
    const items = [{ title: "2027년 1월부터 원장별 진료 요일이 바뀝니다", date: "", top: true }, { title: "12월 휴진 안내", date: "", top: true }]
      .concat(K.posts.filter(p => p.type === "공지").map(p => ({ ...p, top: true })), K.posts.filter(p => p.type === "치료사례").slice(0, 3));
    notice.innerHTML = items.map(n => `<li><a href="#info">${n.top ? '<span class="tag">공지</span>' : ""}<span class="t">${esc(n.title)}</span>${n.date ? `<time datetime="${n.date}">${n.date.replaceAll("-", ".")}</time>` : ""}</a></li>`).join("");
  }
  $$("[data-hours]").forEach(el => el.innerHTML = K.hours.map(h => `<div><b>${h.day}</b>${h.time}</div>`).join(""));
  $$("[data-sched-note]").forEach(el => el.textContent = K.schedule.note);
  $$("[data-tel]").forEach(el => { el.textContent = K.tel; });

  /* 통합검색: 질환명·원장 이름·메뉴 */
  const index = [];
  K.clinics.forEach(c => { index.push({ k: c.name, href: "#clinics", d: "진료과" }); c.items.forEach(i => index.push({ k: i, href: "#clinics", d: c.name + " 진료" })); });
  K.doctors.forEach(d => index.push({ k: d.name + " " + d.role, href: "#doctors", d: d.focusLine }));
  [["진료시간", "#visit"], ["오시는 길", "#visit"], ["주차", "#visit"], ["진료 일정표", "#schedule"], ["비급여 진료비", "#info"], ["증명서 발급", "#info"], ["예약", "#booking"]].forEach(([k, href]) => index.push({ k, href, d: "안내" }));
  function find(q) { q = q.replace(/\s+/g, ""); if (!q) return []; return index.filter(x => (x.k + x.d).replace(/\s+/g, "").includes(q)).slice(0, 6); }
  $$("[data-search]").forEach(form => {
    const input = $("input", form);
    const box = form.parentElement.querySelector(".results") || (() => { const b = document.createElement("div"); b.className = "results"; b.hidden = true; form.after(b); return b; })();
    box.id = box.id || "res-" + Math.random().toString(36).slice(2, 7);
    input.setAttribute("aria-controls", box.id);
    const render = () => {
      const r = find(input.value);
      if (!input.value.trim()) { box.hidden = true; return; }
      box.innerHTML = r.length ? r.map(x => `<a href="${x.href}" ${x.href === "#booking" ? "data-book" : ""}>${esc(x.k)}<span>${esc(x.d)}</span></a>`).join("") : `<p>찾는 내용이 없습니다. 전화 ${K.tel}로 문의해 주세요.</p>`;
      box.hidden = false;
      $$("a[data-book]", box).forEach(a => a.addEventListener("click", e => { e.preventDefault(); $("#booking")?.showModal(); }));
    };
    input.addEventListener("input", render);
    form.addEventListener("submit", e => { e.preventDefault(); render(); const a = $("a", box); if (a && find(input.value).length === 1) a.click(); });
    box.addEventListener("click", () => setTimeout(() => (box.hidden = true), 0));
    document.addEventListener("click", e => { if (!form.parentElement.contains(e.target)) box.hidden = true; });
  });

  /* 첫 방문 예약상담 폼: 네이버 예약 연결로 바뀌어 지금은 쓰지 않음 (폼이 없으면 아무 일도 안 함) */
  $$("[data-first]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const v = $("input", form).value;
    const tel = $("#bk-tel"); if (tel) tel.value = v;
    $("#booking")?.querySelector(".book-done")?.setAttribute("hidden", "");
    const f = $("#booking form[novalidate]"); if (f) f.hidden = false;
    $("#booking")?.showModal();
  }));

  /* 맨 위로 */
  $$("[data-top]").forEach(b => b.addEventListener("click", () => window.scrollTo({ top: 0 })));
})();
