// 몽글 테이머 웹 쿠폰 페이지(#1077, 기획서 06 · 10절 «쿠폰»). 아이폰 앱은 쿠폰 입력 칸 대신 이 페이지를 연다.
// 앱이 받은 30분짜리 입장권이 주소 끝(#t=…)에 붙어 온다. 주소에서는 바로 지우고 이 탭의 sessionStorage에만 둔다.
// 등록은 POST /v1/coupon/web-redeem {ticket, code}. 보상은 앱과 같이 우편함으로 온다.
"use strict";

const API_PROD = "https://rlxnjqaugctjxhkuygll.supabase.co/functions/v1/api";
const LANGS = ["ko", "en", "ja", "zh-Hant"];
const LANG_KEY = "mongle-site-lang";   // 소개 페이지(main.js)와 같은 키: 고른 언어를 같이 쓴다
const TICKET_KEY = "mongle-coupon-ticket";
const TICKET = /^[0-9a-f]{48}$/;

// 오류 문구는 게임(scenes/main/main.gd의 COUPON_*)과 그 번역(data/i18n/)과 같다.
const T = {
  ko: {
    name: "몽글 테이머", langLabel: "언어", title: "쿠폰 등록", codeLabel: "쿠폰 코드", send: "등록", sending: "등록 중…",
    hint: "보상은 우편함으로 와요.",
    done: "쿠폰을 등록했어요. 게임의 우편함에서 받아 주세요",
    wrong: "쿠폰 코드를 확인해 주세요", used: "이미 등록한 쿠폰이에요", expired: "기한이 지난 쿠폰이에요",
    soldOut: "준비한 수량이 모두 나갔어요", tooMany: "잘못된 코드를 여러 번 넣었어요. 잠시 뒤 다시 해 주세요",
    failed: "등록하지 못했어요. 잠시 뒤 다시 시도해 주세요",
    noTicket: "게임에서 이 페이지를 열어야 쿠폰을 넣을 수 있어요.",
    ticketGone: "열어 둔 지 30분이 지났어요. 게임에서 이 페이지를 다시 열어 주세요.",
    replaced: "다른 기기에서 이 계정에 접속했어요. 지금 쓰는 기기의 게임에서 이 페이지를 다시 열어 주세요.",
    notStarted: "게임을 시작한 뒤에 쓸 수 있어요.",
    step1: "게임의 사냥 화면에서 왼쪽 위 프로필을 눌러 «설정»을 열어요.",
    step2: "«쿠폰» 칸의 «쿠폰 사이트 열기»를 눌러요.",
    step3: "열린 이 페이지에서 쿠폰 코드를 넣어요.",
    note: "한 번 열면 30분 동안 쓸 수 있어요. 쿠폰은 계정마다 한 번씩 쓸 수 있어요.",
    discord: "지금 쓸 수 있는 쿠폰은 공식 디스코드에서 볼 수 있어요",
    support: "고객지원",
  },
  en: {
    name: "Mongle Tamer", langLabel: "Language", title: "Redeem a Coupon", codeLabel: "Coupon code", send: "Redeem",
    sending: "Redeeming…", hint: "Rewards arrive in your Mail.",
    done: "Coupon redeemed! Claim it from your Mail in the game",
    wrong: "Please check the coupon code", used: "Coupon already redeemed", expired: "This coupon has expired",
    soldOut: "This coupon has run out", tooMany: "Too many wrong codes. Please try again soon",
    failed: "Couldn't redeem it. Please try again soon",
    noTicket: "Open this page from the game to redeem a coupon.",
    ticketGone: "This page was opened more than 30 minutes ago. Please open it again from the game.",
    replaced: "This account was signed in on another device. Please open this page again from the game on the device you're using.",
    notStarted: "Available after you start the game.",
    step1: "In the game, tap your profile at the top left of the hunting screen to open Settings.",
    step2: "Tap “Open coupon page” on the Coupon card.",
    step3: "Enter your coupon code on the page that opens.",
    note: "The page works for 30 minutes after you open it. Each coupon can be used once per account.",
    discord: "See the coupons available now on our official Discord",
    support: "Support",
  },
  ja: {
    name: "もんぐるテイマー", langLabel: "言語", title: "クーポン登録", codeLabel: "クーポンコード", send: "登録",
    sending: "登録中…", hint: "報酬はメールボックスに届きます。",
    done: "クーポンを登録しました。ゲームのメールボックスで受け取ってください",
    wrong: "クーポンコードを確認してください", used: "すでに登録したクーポンです", expired: "期限が切れたクーポンです",
    soldOut: "用意した数がすべてなくなりました", tooMany: "間違ったコードを何度も入力しました。しばらくしてからもう一度お試しください",
    failed: "登録できませんでした。しばらくしてからもう一度お試しください",
    noTicket: "ゲームからこのページを開くとクーポンを登録できます。",
    ticketGone: "開いてから30分が過ぎました。ゲームからこのページをもう一度開いてください。",
    replaced: "別の端末でこのアカウントに接続しました。今使っている端末のゲームからこのページをもう一度開いてください。",
    notStarted: "ゲームを始めてから使えます。",
    step1: "ゲームの狩り画面で左上のプロフィールをタップして「設定」を開きます。",
    step2: "「クーポン」欄の「クーポンサイトを開く」をタップします。",
    step3: "開いたこのページでクーポンコードを入力します。",
    note: "開いてから30分間使えます。クーポンはアカウントごとに1回ずつ使えます。",
    discord: "今使えるクーポンは公式Discordで確認できます",
    support: "サポート",
  },
  "zh-Hant": {
    name: "夢咕馴獸師", langLabel: "語言", title: "兌換序號", codeLabel: "序號代碼", send: "兌換", sending: "兌換中…",
    hint: "獎勵會送到郵件。",
    done: "序號已兌換。請至遊戲的郵件領取",
    wrong: "請確認序號", used: "此序號已兌換過", expired: "序號已過期",
    soldOut: "已全數兌換完畢", tooMany: "輸入錯誤次數過多。請稍後再試",
    failed: "兌換失敗。請稍後再試",
    noTicket: "請從遊戲開啟此頁面才能兌換序號。",
    ticketGone: "此頁面已開啟超過30分鐘。請從遊戲再開啟一次。",
    replaced: "此帳號已在其他裝置登入。請從目前使用的裝置的遊戲再開啟此頁面。",
    notStarted: "開始遊戲後才能使用。",
    step1: "在遊戲的狩獵畫面點左上角的個人資料，開啟「設定」。",
    step2: "點「序號」欄的「開啟序號網站」。",
    step3: "在開啟的此頁面輸入序號。",
    note: "開啟後30分鐘內可使用。每個序號每個帳號可使用一次。",
    discord: "目前可用的序號請到官方Discord查看",
    support: "客服",
  },
};

const REJECTED = {
  invalid_code: "wrong", coupon_not_found: "wrong", coupon_already_used: "used", coupon_expired: "expired",
  coupon_sold_out: "soldOut", coupon_too_many_tries: "tooMany",
};
// 이 페이지를 더 쓸 수 없는 오류: 입력 칸을 닫고 게임에서 다시 열라고 한다.
const CLOSING = {
  coupon_ticket_invalid: "ticketGone", session_replaced: "replaced", account_deleted: "ticketGone",
  not_bootstrapped: "notStarted",
};

const $ = (id) => document.getElementById(id);
let lang = pickLang();
let busy = false;
let pending = null;   // 결과를 모르는 요청 {code, key}: 같은 코드로 다시 보내면 같은 키를 쓴다(우편이 두 통 오지 않게)
let closedKey = "noTicket";

function pickLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* 저장소를 못 쓰는 브라우저 */ }
  for (const l of navigator.languages || [navigator.language || "ko"]) {
    const s = String(l).toLowerCase();
    if (s.startsWith("ko")) return "ko";
    if (s.startsWith("ja")) return "ja";
    if (s.startsWith("zh")) return /hant|tw|hk|mo/.test(s) ? "zh-Hant" : "en";
    if (s.startsWith("en")) return "en";
  }
  return "en";
}

function t(key) {
  return (T[lang] && T[lang][key]) || T.ko[key] || key;
}

function apiBase() {
  // 로컬에서 시험할 때만 ?api=로 바꾼다. 배포한 페이지는 늘 운영 서버로 보낸다.
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const custom = new URLSearchParams(location.search).get("api");
  return local && custom ? custom.replace(/\/+$/, "") : API_PROD;
}

// 주소의 #t=…를 꺼내 이 탭에 두고 주소에서는 지운다(북마크 · 공유 · 화면 녹화에 남지 않게).
function takeTicket() {
  const m = /(?:^#|&)t=([0-9a-f]{48})(?:&|$)/.exec(location.hash);
  if (m) {
    try { sessionStorage.setItem(TICKET_KEY, m[1]); } catch (e) { /* 저장소를 못 쓰면 이 화면에서만 쓴다 */ }
    history.replaceState(null, "", location.pathname + location.search);
    return m[1];
  }
  try {
    const saved = sessionStorage.getItem(TICKET_KEY) || "";
    return TICKET.test(saved) ? saved : "";
  } catch (e) {
    return "";
  }
}

let ticket = takeTicket();

function applyLang() {
  document.documentElement.lang = lang;
  document.title = `${t("title")} - ${t("name")}`;
  document.querySelectorAll("[data-t]").forEach((el) => {
    if (el.id === "msg" && el.dataset.state) return;
    el.textContent = t(el.dataset.t);
  });
  document.querySelectorAll("[data-t-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.tPlaceholder); });
  const msg = $("msg");
  if (msg.dataset.state) msg.textContent = t(msg.dataset.key);
  $("closed-msg").textContent = t(closedKey);
  $("send").textContent = busy ? t("sending") : t("send");
  $("lang").value = lang;
}

function say(key, state) {
  const msg = $("msg");
  msg.dataset.key = key;
  msg.dataset.state = state;
  msg.className = `coupon-msg ${state}`;
  msg.textContent = t(key);
}

function close(key) {
  closedKey = key;
  ticket = "";
  try { sessionStorage.removeItem(TICKET_KEY); } catch (e) { /* 무시 */ }
  $("form").hidden = true;
  $("closed").hidden = false;
  $("closed-msg").textContent = t(key);
}

function setBusy(on) {
  busy = on;
  $("send").disabled = on;
  $("code").readOnly = on;
  $("send").textContent = on ? t("sending") : t("send");
}

async function redeem(event) {
  event.preventDefault();
  if (busy || !ticket) return;
  const code = $("code").value.trim();
  if (code === "") {
    say("wrong", "bad");
    $("code").focus();
    return;
  }
  const key = pending && pending.code === code ? pending.key : crypto.randomUUID();
  pending = { code, key };
  setBusy(true);
  let status = 0;
  let body = null;
  try {
    const response = await fetch(`${apiBase()}/v1/coupon/web-redeem`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ ticket, code }),
    });
    status = response.status;
    body = await response.json().catch(() => null);
  } catch (e) {
    status = 0;   // 연결 실패: 결과를 모르므로 pending을 남긴다
  }
  setBusy(false);
  const error = body && typeof body.error === "string" ? body.error : "";
  if (status === 200) {
    pending = null;
    $("code").value = "";
    say("done", "ok");
    return;
  }
  if (CLOSING[error]) {
    pending = null;
    close(CLOSING[error]);
    return;
  }
  if (status === 422 && REJECTED[error]) {
    pending = null;
    say(REJECTED[error], "bad");
    $("code").select();
    return;
  }
  if (status >= 400 && status < 500 && status !== 409 && status !== 429) pending = null;
  say("failed", "bad");
}

$("lang").addEventListener("change", (e) => {
  lang = e.target.value;
  try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* 무시 */ }
  applyLang();
});
$("form").addEventListener("submit", redeem);
$("code").addEventListener("input", () => {
  const msg = $("msg");
  if (msg.dataset.state === "bad") {
    delete msg.dataset.state;
    msg.className = "coupon-msg";
    msg.textContent = t("hint");
  }
});

if (ticket) {
  $("form").hidden = false;
} else {
  close("noTicket");
}
applyLang();
