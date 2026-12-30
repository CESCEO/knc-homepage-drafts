/* 시안 공통 동작: 팝업, 예약 다이얼로그, 오늘 진료 상태, 모바일 메뉴, 진료일정표 */
(function () {
  const K = window.KNC;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* 오늘 진료 상태 (한국 시간 기준) */
  function nowKST() {
    const d = new Date();
    return new Date(d.getTime() + (d.getTimezoneOffset() + 540) * 60000);
  }
  function status() {
    const t = nowKST();
    const day = t.getDay(); // 0 일
    const m = t.getHours() * 60 + t.getMinutes();
    if (day === 0) return { open: false, text: "오늘은 휴진입니다", sub: "월요일 오전 9시에 진료를 시작합니다" };
    const close = day === 6 ? 12 * 60 + 30 : 18 * 60;
    if (m < 9 * 60) return { open: false, text: "진료 전입니다", sub: "오전 9시에 진료를 시작합니다" };
    if (m >= close) return { open: false, text: "오늘 진료가 끝났습니다", sub: day === 6 ? "월요일 오전 9시에 진료합니다" : "내일 오전 9시에 진료합니다" };
    if (day !== 6 && m >= 13 * 60 && m < 14 * 60) return { open: false, text: "점심시간입니다", sub: "오후 2시에 진료를 다시 시작합니다" };
    const end = day === 6 ? "12:30" : "18:00";
    return { open: true, text: "지금 진료 중", sub: end + "까지 접수합니다" };
  }
  function todayDoctors() {
    const day = nowKST().getDay();
    if (day === 0) return [];
    const idx = day - 1;
    return K.doctors.filter(d => K.schedule.doctors[d.id][idx] !== "s").map(d => ({ ...d, mark: K.schedule.doctors[d.id][idx] }));
  }
  $$("[data-status]").forEach(el => {
    const s = status();
    el.dataset.open = s.open;
    const t = el.querySelector("[data-status-text]");
    const sub = el.querySelector("[data-status-sub]");
    if (t) t.textContent = s.text;
    if (sub) sub.textContent = s.sub;
  });
  $$("[data-today-doctors]").forEach(el => {
    const list = todayDoctors();
    el.textContent = list.length ? list.map(d => d.name + " 원장" + (d.mark === "a" ? "(격주)" : "")).join(", ") : "진료 없음";
  });

  /* 주간 진료일정표 */
  $$("[data-schedule]").forEach(tbl => {
    const label = { o: "진료", s: "수술일", a: "격주" };
    const head = "<thead><tr><th scope=\"col\">의료진</th>" + K.schedule.days.map(d => `<th scope="col">${d}</th>`).join("") + "</tr></thead>";
    const body = "<tbody>" + K.doctors.map(d => "<tr><th scope=\"row\">" + d.name + " <span>" + d.role + "</span></th>" +
      K.schedule.doctors[d.id].map(v => `<td data-v="${v}">${label[v]}</td>`).join("") + "</tr>").join("") + "</tbody>";
    tbl.innerHTML = head + body;
  });

  /* 팝업: 관리자에서 등록한 공지. '오늘 하루 보지 않기'는 날짜를 저장 */
  const pop = $("#notice-popup");
  if (pop) {
    const key = "knc-popup-hide";
    const today = nowKST().toISOString().slice(0, 10);
    if (localStorage.getItem(key) !== today) setTimeout(() => pop.showModal(), 600);
    pop.addEventListener("close", () => {
      if (pop.returnValue === "today") localStorage.setItem(key, today);
      pop.returnValue = "";
    });
  }

  /* 예약: 홈페이지 자체 예약 폼 대신 네이버 예약으로 연결 (2026-12-30 결정).
     예약 확인·알림 문자는 네이버 예약이 처리한다.
     TODO: 아래 주소는 네이버 지도(플레이스) 링크를 임시로 넣은 것. 실제 네이버 예약 주소는 병원 확인 후 교체. */
  const NAVER_BOOKING = (K && K.naverBooking) || "https://naver.me/FHYfzFKO";
  window.KNC_NAVER_BOOKING = NAVER_BOOKING;
  const bookSel = "[data-book], [data-part-book], a[href='#booking']";
  const asLink = a => { a.href = NAVER_BOOKING; a.target = "_blank"; a.rel = "noopener"; };
  $$("a").filter(a => a.matches(bookSel)).forEach(asLink);
  new MutationObserver(() => $$("a").filter(a => a.matches(bookSel) && a.href !== NAVER_BOOKING).forEach(asLink))
    .observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", e => {
    const t = e.target.closest(bookSel);
    if (!t) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    window.open(NAVER_BOOKING, "_blank", "noopener");
  }, true);
  $("#booking")?.remove();

  /* 모바일 메뉴 */
  const drawer = $("#drawer");
  if (drawer) {
    $$("[data-menu-open]").forEach(b => b.addEventListener("click", () => { drawer.showModal(); b.setAttribute("aria-expanded", "true"); }));
    drawer.addEventListener("close", () => $$("[data-menu-open]").forEach(b => b.setAttribute("aria-expanded", "false")));
    $$("a", drawer).forEach(a => a.addEventListener("click", () => drawer.close()));
  }
  window.KNCUI = { status, todayDoctors };
})();
