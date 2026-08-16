const contacts = {
  center: { name: "상담센터", number: "1566-2470", color: "#8e8e93", company: true },
  jaehyun: { name: "김재현", number: "010-4721-8830", color: "#007aff" },
  haneul: { name: "정하늘", number: "010-3358-2194", color: "#34c759" },
  jieun: { name: "한지은", number: "010-6281-4402", color: "#af52de" },
  minsu: { name: "최민수", number: "010-5519-0736", color: "#ff9500" },
  soonyoung: { name: "이순영", number: "010-2190-6671", color: "#5b7cfa" },
  mom: { name: "엄마", number: "010-9033-1182", color: "#ff2d55" },
};

const calls = [
  {
    id: "c-center-today",
    contact: "center",
    type: "outgoing",
    when: "오후 12:26",
    day: "today",
    start: "12:26:11",
    end: "12:39:00",
    duration: "12분 49초",
    durationRaw: "00:12:49",
    location: "후문 인근 기지국 구간 고정 · 이동 없음",
    key: true,
  },
  {
    id: "c-haneul-today",
    contact: "haneul",
    type: "incoming",
    when: "오전 11:51",
    day: "today",
    start: "11:51:08",
    end: "11:52:16",
    duration: "1분 8초",
  },
  {
    id: "c-jieun-missed",
    contact: "jieun",
    type: "missed",
    when: "오전 10:22",
    day: "today",
    start: "10:22:41",
    duration: "부재중",
  },
  {
    id: "c-mom-today",
    contact: "mom",
    type: "incoming",
    when: "오전 9:05",
    day: "today",
    start: "09:05:19",
    end: "09:07:30",
    duration: "2분 11초",
  },
  {
    id: "c-jaehyun-yday",
    contact: "jaehyun",
    type: "outgoing",
    when: "어제",
    day: "yesterday",
    start: "19:14:22",
    end: "19:22:44",
    duration: "8분 22초",
    note: "전날 금전 관련 통화",
  },
  {
    id: "c-center-yday",
    contact: "center",
    type: "outgoing",
    when: "어제",
    day: "yesterday",
    start: "18:48:03",
    end: "18:49:07",
    duration: "1분 4초",
  },
  {
    id: "c-minsu",
    contact: "minsu",
    type: "incoming",
    when: "어제",
    day: "yesterday",
    start: "15:22:10",
    end: "15:22:55",
    duration: "45초",
  },
  {
    id: "c-soonyoung",
    contact: "soonyoung",
    type: "outgoing",
    when: "금요일",
    day: "older",
    start: "11:02:33",
    end: "11:02:55",
    duration: "22초",
  },
];

const typeLabel = {
  outgoing: "발신 전화",
  incoming: "수신 전화",
  missed: "부재중 전화",
};

let filter = "all";
let currentTab = "recents";

function initial(name) {
  return name.replace(/[^가-힣A-Za-z]/g, "").slice(0, 1) || "?";
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.toggle("screen-active", el.id === id);
  });
}

function renderRecents() {
  const list = document.getElementById("recents-list");
  const rows = calls.filter((c) => (filter === "missed" ? c.type === "missed" : true));
  list.innerHTML = rows
    .map((call) => {
      const person = contacts[call.contact];
      return `
        <button class="row ${call.type === "missed" ? "missed" : ""}" data-open="${call.contact}" type="button">
          <span>
            <span class="row-name">${person.name}</span>
            <span class="row-sub"><i class="call-glyph"></i>${typeLabel[call.type]}  ${person.company ? "대한민국" : "휴대전화"}</span>
          </span>
          <span class="row-time">${call.when}</span>
          <span class="info" data-open="${call.contact}">i</span>
        </button>
      `;
    })
    .join("");
}

function renderContacts() {
  const list = document.getElementById("contacts-list");
  const people = Object.entries(contacts).sort((a, b) => a[1].name.localeCompare(b[1].name, "ko"));
  list.innerHTML = people
    .map(
      ([id, p]) => `
      <button class="contact-row" type="button" data-open="${id}">
        <span class="mini-av" style="background:${p.color}">${initial(p.name)}</span>
        <span>${p.name}</span>
      </button>
    `
    )
    .join("");
}

const icons = {
  msg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.7 3.9 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 7h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm13 3.2 5-2.7v9l-5-2.7V10.2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm0 1.4 9 6.2 9-6.2V7L12 13 3 7v.4z"/></svg>',
};

function renderDetail(contactId) {
  const person = contacts[contactId];
  const history = calls.filter((c) => c.contact === contactId);
  const disabled = person.company ? "disabled" : "";
  const numberLabel = person.company ? "대표번호" : "휴대전화";

  const historyHtml = history
    .map((call) => {
      const loc = call.location
        ? `<div class="location-flag">기지국 위치  ${call.location}<br>시작 ${call.start}  ·  종료 ${call.end}  ·  ${call.durationRaw}</div>`
        : "";
      return `
        <div class="cell">
          <div class="call-chip">
            <div>
              <strong>${call.day === "today" ? "오늘" : call.when}</strong>
              <small>${typeLabel[call.type]}${call.start ? `  ${call.start}` : ""}</small>
            </div>
            <div class="dur">${call.duration}</div>
          </div>
          ${loc}
        </div>
      `;
    })
    .join("");

  document.getElementById("detail-body").innerHTML = `
    <div class="avatar" style="background:${person.color}">${initial(person.name)}</div>
    <div class="detail-name">${person.name}</div>
    <div class="detail-actions">
      <button class="action ${disabled}" type="button"><i>${icons.msg}</i>메시지</button>
      <button class="action" type="button"><i>${icons.phone}</i>통화</button>
      <button class="action ${disabled}" type="button"><i>${icons.video}</i>FaceTime</button>
      <button class="action ${disabled}" type="button"><i>${icons.mail}</i>메일</button>
    </div>
    <div class="group">
      <div class="group-card">
        <div class="cell">
          <div class="cell-k">${numberLabel}</div>
          <div class="cell-v blue">${person.number}</div>
        </div>
      </div>
    </div>
    <div class="section-label">최근 통화</div>
    <div class="group">
      <div class="group-card">${historyHtml}</div>
    </div>
  `;
  showScreen("screen-detail");
}

document.querySelectorAll(".seg").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    filter = btn.dataset.filter;
    document.querySelectorAll(".seg").forEach((b) => b.classList.toggle("seg-active", b === btn));
    renderRecents();
  });
});

document.querySelectorAll(".tabbar button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    currentTab = btn.dataset.tab;
    document.querySelectorAll(".tabbar button").forEach((b) => b.classList.toggle("tab-active", b === btn));
    showScreen(`screen-${currentTab}`);
  });
});

document.getElementById("detail-back").addEventListener("click", (e) => {
  e.preventDefault();
  showScreen(currentTab === "contacts" ? "screen-contacts" : "screen-recents");
});

document.addEventListener(
  "click",
  (e) => {
    const open = e.target.closest("[data-open]");
    if (!open) return;
    e.preventDefault();
    renderDetail(open.dataset.open);
  },
  true
);

let dial = "";
document.querySelectorAll(".keys button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    dial += btn.dataset.key;
    document.getElementById("dial-display").textContent = dial;
  });
});

document.getElementById("dial-delete").addEventListener("click", (e) => {
  e.preventDefault();
  dial = dial.slice(0, -1);
  document.getElementById("dial-display").textContent = dial;
});

if (location.protocol !== "file:" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

document.documentElement.classList.add(
  /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    window.matchMedia("(max-width: 900px)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    location.protocol === "file:"
    ? "native-app"
    : "desktop-app"
);

renderRecents();
renderContacts();
