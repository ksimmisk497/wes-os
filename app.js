
const STORE = "wes_os_v1";
const WES_AI_URL = "https://blackhole-ai.weswoodland13.workers.dev";
const WES_IMAGINE_URL = WES_AI_URL + "/api/image";


function ensureProxySW() {
  if (window.__wesSWPromise) return window.__wesSWPromise;
  if (location.protocol === "file:" || location.origin === "null") {
    window.__wesSWPromise = Promise.reject(new Error("Open Wes OS on HTTPS or localhost — the proxy cannot run from a local file."));
    return window.__wesSWPromise;
  }
  if (typeof registerSW === "function") {
    window.__wesSWPromise = registerSW()
      .then(function () { window.__wesSWReady = true; })
      .catch(function (err) {
        window.__wesSWReady = false;
        throw err;
      });
    return window.__wesSWPromise;
  }
  window.__wesSWReady = false;
  return Promise.reject(new Error("Proxy scripts failed to load."));
}
function toProxyUrl(raw) {
  var url = raw;
  if (typeof search === "function") {
    url = search(raw, "https://duckduckgo.com/?q=%s");
  } else {
    url = String(raw || "").trim();
    if (!/^https?:\/\//i.test(url)) {
      if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(url)) url = "https://" + url;
      else url = "https://duckduckgo.com/?q=" + encodeURIComponent(url);
    }
  }
  if (typeof __uv$config !== "undefined" && __uv$config.encodeUrl && __uv$config.prefix) {
    return __uv$config.prefix + __uv$config.encodeUrl(url);
  }
  return url;
}

const USER_ICON = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#6b6b6b"/><circle cx="24" cy="18" r="8" fill="#e8e8e8"/><path d="M8 42c0-8.8 7.2-14 16-14s16 5.2 16 14" fill="#e8e8e8"/></svg>`;

const FONTS = [
  { id: "segoe", name: "Segoe UI", css: '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif' },
  { id: "inter", name: "Inter", css: '"Inter", system-ui, sans-serif' },
  { id: "roboto", name: "Roboto", css: '"Roboto", system-ui, sans-serif' },
  { id: "poppins", name: "Poppins", css: '"Poppins", system-ui, sans-serif' },
  { id: "outfit", name: "Outfit", css: '"Outfit", system-ui, sans-serif' },
  { id: "space", name: "Space Grotesk", css: '"Space Grotesk", system-ui, sans-serif' },
  { id: "mono", name: "JetBrains Mono", css: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "georgia", name: "Georgia", css: 'Georgia, "Times New Roman", serif' },
  { id: "verdana", name: "Verdana", css: 'Verdana, Geneva, sans-serif' },
  { id: "trebuchet", name: "Trebuchet MS", css: '"Trebuchet MS", Helvetica, sans-serif' }
];

const WALLPAPERS = [
  { id: "dunes", name: "Dunes", file: "wallpapers/dunes.jpg" },
  { id: "default", name: "Gradient", file: null },
  { id: "itachi", name: "Itachi", file: "wallpapers/itachi.png" },
  { id: "bloom", name: "Bloom", file: "wallpapers/bloom.png" },
  { id: "japan", name: "Japan", file: "wallpapers/japan.png" },
  { id: "vice", name: "Vice", file: "wallpapers/vice.png" },
  { id: "doom", name: "Doom", file: "wallpapers/doom.png" },
  { id: "wire", name: "Wire", file: "wallpapers/wire.png" },
  { id: "blades", name: "Blades", file: "wallpapers/blades.png" }
];

const RACZ_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M5 4h9.2a5.2 5.2 0 0 1 0 10.4H9.5V20H5V4zm4.5 3.3v3.8h4.5a1.9 1.9 0 1 0 0-3.8H9.5z"/></svg>`;
const IMAGINE_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M3 16l5-4 4 3 3-2 6 4"/></svg>`;
const MONO_ICON = `<img src="mono-icon.png" alt="" class="mono-logo-img">`;

const GAMEPAD_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7.5 7h9a5.5 5.5 0 0 1 5.2 7.3l-1.2 3.2A2.8 2.8 0 0 1 17.8 20h-.6a2 2 0 0 1-1.7-1l-.6-1H9.1l-.6 1a2 2 0 0 1-1.7 1h-.6a2.8 2.8 0 0 1-2.7-2.5l-1.2-3.2A5.5 5.5 0 0 1 7.5 7zm2 3.2a1 1 0 0 0-1 1V12H7.2a1 1 0 1 0 0 2H8.5v.8a1 1 0 1 0 2 0V14h1.3a1 1 0 1 0 0-2H10.5v-.8a1 1 0 0 0-1-1zM15.6 12a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm2.4-1.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/></svg>`;

const APPS = [
  { id: "settings", name: "Settings", icon: "⚙", pinned: true, desktop: true },
  { id: "music", name: "Monochrome", icon: "MONO", pinned: true, desktop: true },
  { id: "browser", name: "Dizzy", icon: "DIZZY", pinned: true, desktop: true },
  { id: "games", name: "Games", icon: "GAMEPAD", pinned: true, desktop: true },
  { id: "imagine", name: "Wes Imagine", icon: "IMAGINE", pinned: true, desktop: true },
  { id: "racz", name: "daoban", icon: "RACZ", pinned: true, desktop: true }
];

const BROWSER_SHORTCUTS = [
  { name: "Google", url: "https://www.google.com/", icon: "https://www.google.com/s2/favicons?domain=google.com&sz=128" },
  { name: "YouTube", url: "https://www.youtube.com/", icon: "https://www.google.com/s2/favicons?domain=youtube.com&sz=128" },
  { name: "Discord", url: "https://discord.com/app", icon: "https://www.google.com/s2/favicons?domain=discord.com&sz=128" },
  { name: "Reddit", url: "https://www.reddit.com/", icon: "https://www.google.com/s2/favicons?domain=reddit.com&sz=128" },
  { name: "GitHub", url: "https://github.com/", icon: "https://www.google.com/s2/favicons?domain=github.com&sz=128" },
  { name: "Twitch", url: "https://www.twitch.tv/", icon: "https://www.google.com/s2/favicons?domain=twitch.tv&sz=128" },
  { name: "Wikipedia", url: "https://en.wikipedia.org/", icon: "https://www.google.com/s2/favicons?domain=wikipedia.org&sz=128" },
  { name: "DuckDuckGo", url: "https://duckduckgo.com/", icon: "https://www.google.com/s2/favicons?domain=duckduckgo.com&sz=128" }
];


/* Free demo tracks (SoundHelix — free example MP3s for demos) */
const MUSIC_LIBRARY = [
  { id: "s1", title: "Helix One", artist: "SoundHelix", album: "Demo Beats", color: "#1db954",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: "s2", title: "Helix Two", artist: "SoundHelix", album: "Demo Beats", color: "#e91e63",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: "s3", title: "Helix Three", artist: "SoundHelix", album: "Night Drive", color: "#3f51b5",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { id: "s4", title: "Helix Four", artist: "SoundHelix", album: "Night Drive", color: "#ff9800",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { id: "s5", title: "Helix Five", artist: "SoundHelix", album: "Focus", color: "#9c27b0",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { id: "s6", title: "Helix Six", artist: "SoundHelix", album: "Focus", color: "#00bcd4",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
  { id: "s7", title: "Helix Seven", artist: "SoundHelix", album: "Chill", color: "#8bc34a",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { id: "s8", title: "Helix Eight", artist: "SoundHelix", album: "Chill", color: "#ff5722",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { id: "s9", title: "Helix Nine", artist: "SoundHelix", album: "Pulse", color: "#607d8b",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { id: "s10", title: "Helix Ten", artist: "SoundHelix", album: "Pulse", color: "#795548",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  { id: "s11", title: "Helix Eleven", artist: "SoundHelix", album: "Horizon", color: "#009688",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
  { id: "s12", title: "Helix Twelve", artist: "SoundHelix", album: "Horizon", color: "#cddc39",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { id: "s13", title: "Helix Thirteen", artist: "SoundHelix", album: "After Hours", color: "#673ab7",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
  { id: "s14", title: "Helix Fourteen", artist: "SoundHelix", album: "After Hours", color: "#f44336",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
  { id: "s15", title: "Helix Fifteen", artist: "SoundHelix", album: "Signal", color: "#2196f3",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
  { id: "s16", title: "Helix Sixteen", artist: "SoundHelix", album: "Signal", color: "#ffc107",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" }
];


function defaultState() {
  return {
    users: [],
    sessionUserId: null,
    settings: {
      theme: "dark",
      font: "segoe",
      wallpaper: "dunes"
    }
  };
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(STORE) || "null");
    if (!d || !Array.isArray(d.users)) return defaultState();
    if (!d.settings) d.settings = defaultState().settings;
    d.settings.theme = "dark";
    if (!d.settings.font) d.settings.font = "segoe";
    if (!d.settings.wallpaper || d.settings.wallpaper === "default") d.settings.wallpaper = "dunes";
    return d;
  } catch (e) { return defaultState(); }
}
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
}

let state = load();
let selectedUserId = null;
let unlocked = false;
let zTop = 50;
const openWins = new Map();

function uid() { return "u_" + Math.random().toString(36).slice(2, 10); }
function userById(id) { return state.users.find(u => u.id === id); }
function currentUser() { return userById(state.sessionUserId); }
function ensureUser(u) {
  if (!u.data) u.data = {};
  return u;
}

function applyTheme() {
  document.documentElement.classList.add("wes-vibrance");
  document.documentElement.classList.remove("theme-light");
  state.settings.theme = "dark";
}
function applyFont() {
  const f = FONTS.find(x => x.id === state.settings.font) || FONTS[0];
  document.documentElement.style.setProperty("--font", f.css);
  document.body.style.fontFamily = f.css;
}
function applyWallpaper() {
  const el = document.getElementById("wallpaper");
  const wp = WALLPAPERS.find(w => w.id === state.settings.wallpaper) || WALLPAPERS[0];
  el.innerHTML = "";
  el.className = "";
  el.id = "wallpaper";
  if (!wp.file) {
    el.classList.remove("img-mode");
    return;
  }
  el.classList.add("img-mode");
  const img = document.createElement("img");
  img.className = "wp-layer";
  img.src = wp.file + "?v=5";
  img.alt = "";
  el.appendChild(img);
}

function tick() {
  const n = new Date();
  const t = n.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const d = n.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  const ds = n.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" });
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set("lock-clock", t); set("lock-date", d); set("tb-time", t); set("tb-date", ds);
}
setInterval(tick, 10000); tick();

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function renderUserList() {
  const list = document.getElementById("user-list");
  list.innerHTML = "";
  state.users.forEach(u => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "user-chip";
    b.innerHTML = `<div class="avatar">${USER_ICON}</div><b></b>`;
    b.querySelector("b").textContent = u.name;
    b.onclick = () => selectUser(u.id);
    list.appendChild(b);
  });
}

function selectUser(id) {
  selectedUserId = id;
  const u = userById(id);
  document.getElementById("user-list").style.display = "none";
  document.getElementById("btn-add-user-login").style.display = "none";
  document.getElementById("create-form").classList.remove("show");
  document.getElementById("login-form").classList.add("show");
  document.getElementById("login-avatar").innerHTML = USER_ICON;
  document.getElementById("login-name").textContent = u.name;
  document.getElementById("login-err").textContent = "";
  document.getElementById("login-pass").value = "";
  setTimeout(() => document.getElementById("login-pass").focus(), 40);
}

function backToUsers() {
  selectedUserId = null;
  document.getElementById("login-form").classList.remove("show");
  document.getElementById("create-form").classList.remove("show");
  document.getElementById("user-list").style.display = "";
  document.getElementById("btn-add-user-login").style.display = "";
  renderUserList();
}

function unlockUI() {
  unlocked = true;
  document.getElementById("lock").classList.add("unlocked");
  if (!state.users.length) {
    document.getElementById("user-list").style.display = "none";
    document.getElementById("btn-add-user-login").style.display = "none";
    document.getElementById("create-form").classList.add("show");
  } else backToUsers();
}

function createUser(name, pass) {
  name = String(name || "").trim();
  pass = String(pass || "");
  if (!name) return "Enter a username.";
  if (state.users.some(u => u.name.toLowerCase() === name.toLowerCase())) return "Username taken.";
  if (!pass || pass.length < 4) return "PIN required (at least 4 characters).";
  state.users.push(ensureUser({ id: uid(), name, pass, created: Date.now(), data: {} }));
  save();
  return null;
}

function signIn(user) {
  ensureUser(user);
  state.sessionUserId = user.id;
  save();
  enterSession();
}

function enterSession() {
  const u = currentUser();
  if (!u) { showScreen("lock"); return; }
  document.getElementById("session-avatar").innerHTML = USER_ICON;
  document.getElementById("session-name").textContent = u.name;
  applyTheme();
  applyFont();
  applyWallpaper();
  renderDesktop();
  renderPinned();
  showScreen("session");
  closeStart();
  ensureProxySW();
}

function lockSession() {
  openWins.forEach(win => win.remove());
  openWins.clear();
  renderTaskbar();
  state.sessionUserId = null;
  save();
  showScreen("lock");
  document.getElementById("lock").classList.remove("unlocked");
  unlocked = false;
  backToUsers();
  closeStart();
}

document.getElementById("btn-add-user-login").onclick = () => {
  document.getElementById("user-list").style.display = "none";
  document.getElementById("btn-add-user-login").style.display = "none";
  document.getElementById("login-form").classList.remove("show");
  document.getElementById("create-form").classList.add("show");
};
document.getElementById("btn-cancel-create").onclick = backToUsers;
document.getElementById("btn-create").onclick = () => {
  const err = createUser(
    document.getElementById("create-name").value,
    document.getElementById("create-pass").value
  );
  if (err) { document.getElementById("create-err").textContent = err; return; }
  signIn(state.users[state.users.length - 1]);
};
document.getElementById("btn-back-users").onclick = backToUsers;
document.getElementById("btn-sign-in").onclick = () => {
  const u = userById(selectedUserId);
  if (!u) return;
  if (u.pass && u.pass !== document.getElementById("login-pass").value) {
    document.getElementById("login-err").textContent = "Incorrect PIN.";
    return;
  }
  signIn(u);
};
document.getElementById("login-pass").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("btn-sign-in").click();
});
document.getElementById("lock").addEventListener("click", e => {
  if (!unlocked && !e.target.closest("#login-panel")) unlockUI();
});
window.addEventListener("keydown", () => {
  if (!unlocked && document.getElementById("lock").classList.contains("active")) unlockUI();
});

function renderDesktop() {
  const box = document.getElementById("desktop-icons");
  box.innerHTML = "";
  APPS.filter(a => a.desktop).forEach(app => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "desk-icon";
    let icoHtml;
    if (app.icon === "DIZZY") icoHtml = `<div class="ico ${app.id}"><img src="dizzy-icon.png" alt=""></div>`;
    else if (app.icon === "GAMEPAD") icoHtml = `<div class="ico ${app.id}">${GAMEPAD_ICON}</div>`;
    else if (app.icon === "MONO") icoHtml = `<div class="ico ${app.id}"><img src="mono-icon.png" alt=""></div>`;
    else if (app.icon === "IMAGINE") icoHtml = `<div class="ico ${app.id}">${IMAGINE_ICON}</div>`;
    else if (app.icon === "RACZ") icoHtml = `<div class="ico ${app.id}"><img src="racz-icon.png" alt=""></div>`;
    else icoHtml = `<div class="ico ${app.id}">${app.icon}</div>`;
    b.innerHTML = icoHtml + `<span>${app.name}</span>`;
    b.ondblclick = () => openApp(app.id);
    box.appendChild(b);
  });
}
function renderPinned() {
  const box = document.getElementById("pinned");
  box.innerHTML = "";
  const list = APPS.filter(a => a.pinned);
  if (!list.length) {
    box.innerHTML = '<div class="pinned-empty">No apps yet</div>';
    return;
  }
  list.forEach(app => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "start-app";
    let icoHtml;
    if (app.icon === "DIZZY") icoHtml = `<div class="ico ${app.id}"><img src="dizzy-icon.png" alt=""></div>`;
    else if (app.icon === "GAMEPAD") icoHtml = `<div class="ico ${app.id}">${GAMEPAD_ICON}</div>`;
    else if (app.icon === "MONO") icoHtml = `<div class="ico ${app.id}"><img src="mono-icon.png" alt=""></div>`;
    else if (app.icon === "IMAGINE") icoHtml = `<div class="ico ${app.id}">${IMAGINE_ICON}</div>`;
    else if (app.icon === "RACZ") icoHtml = `<div class="ico ${app.id}"><img src="racz-icon.png" alt=""></div>`;
    else icoHtml = `<div class="ico ${app.id}">${app.icon}</div>`;
    b.innerHTML = icoHtml + `<span>${app.name}</span>`;
    b.onclick = () => { closeStart(); openApp(app.id); };
    box.appendChild(b);
  });
}

const startMenu = document.getElementById("start");
function closeStart() {
  startMenu.classList.remove("open");
  document.getElementById("btn-start").classList.remove("active");
}
document.getElementById("btn-start").onclick = e => {
  e.stopPropagation();
  startMenu.classList.toggle("open");
  document.getElementById("btn-start").classList.toggle("active", startMenu.classList.contains("open"));
};
document.addEventListener("click", e => {
  if (!e.target.closest("#start") && !e.target.closest("#btn-start")) closeStart();
  if (!e.target.closest("#ctx")) document.getElementById("ctx").classList.remove("open");
});
document.getElementById("btn-lock").onclick = lockSession;
document.getElementById("start-user-btn").onclick = () => { closeStart(); openApp("settings"); };

function openApp(id) {
  if (openWins.has(id)) { focusWin(openWins.get(id)); return; }
  const app = APPS.find(a => a.id === id);
  if (!app) return;

  const win = document.createElement("div");
  win.className = "window";
  win.dataset.id = id;
  const w = Math.min(id === "settings" || id === "games" || id === "imagine" || id === "racz" ? 1000 : id === "music" || id === "browser" ? 1000 : 520, innerWidth - 16);
  const h = Math.min(id === "settings" || id === "games" || id === "imagine" || id === "racz" ? 680 : id === "music" || id === "browser" ? 660 : 380, innerHeight - 64);
  win.style.width = w + "px";
  win.style.height = h + "px";
  win.style.left = Math.max(8, (innerWidth - w) / 2) + "px";
  win.style.top = Math.max(8, (innerHeight - 48 - h) / 2) + "px";
  win.style.zIndex = ++zTop;

  const wiconInner = app.icon === "DIZZY"
    ? `<img src="dizzy-icon.png" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:2px">`
    : app.icon === "MONO"
    ? `<img src="mono-icon.png" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:2px">`
    : app.icon === "GAMEPAD"
    ? GAMEPAD_ICON
    : app.icon === "IMAGINE"
    ? IMAGINE_ICON
    : app.icon === "RACZ"
    ? `<img src="racz-icon.png" alt="" style="width:100%;height:100%;object-fit:contain">`
    : "";
  win.innerHTML = `
    <div class="wtitle" data-drag>
      <div class="wicon">${wiconInner}</div>
      <div class="wname">${app.name}</div>
      <div class="wbtns">
        <button type="button" class="wbtn min" title="Minimize">&#9472;</button>
        <button type="button" class="wbtn max" title="Maximize">&#9723;</button>
        <button type="button" class="wbtn close" title="Close">&#10005;</button>
      </div>
    </div>
    <div class="wbody"></div>`;

  const body = win.querySelector(".wbody");
  if (id === "settings") renderSettings(body);
  else if (id === "music") renderMusic(body);
  else if (id === "browser") renderBrowser(body);
  else if (id === "games") renderGames(body);
  else if (id === "imagine") renderImagine(body);
  else if (id === "racz") renderRacz(body);
  else body.innerHTML = `<div style="padding:16px">${app.name}</div>`;

  document.getElementById("windows").appendChild(win);
  requestAnimationFrame(() => requestAnimationFrame(() => win.classList.add("open")));
  openWins.set(id, win);
  wireWin(win, id);
  renderTaskbar();
  focusWin(win);
}

function closeWin(id) {
  const win = openWins.get(id);
  if (!win) return;
  win.classList.remove("open");
  setTimeout(() => {
    win.remove();
    openWins.delete(id);
    renderTaskbar();
  }, 160);
}

function wireWin(win, id) {
  const bar = win.querySelector("[data-drag]");
  let drag = null;
  bar.addEventListener("pointerdown", e => {
    if (e.target.closest("button") || win.classList.contains("maximized")) return;
    focusWin(win);
    drag = { x: e.clientX, y: e.clientY, l: win.offsetLeft, t: win.offsetTop };
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", e => {
    if (!drag) return;
    win.style.left = drag.l + (e.clientX - drag.x) + "px";
    win.style.top = Math.max(0, drag.t + (e.clientY - drag.y)) + "px";
  });
  bar.addEventListener("pointerup", () => { drag = null; });
  bar.addEventListener("dblclick", () => win.classList.toggle("maximized"));
  win.querySelector(".close").onclick = () => closeWin(id);
  win.querySelector(".min").onclick = () => { win.style.visibility = "hidden"; renderTaskbar(); };
  win.querySelector(".max").onclick = () => win.classList.toggle("maximized");
  win.addEventListener("mousedown", () => focusWin(win));
}

function focusWin(win) {
  document.querySelectorAll(".window").forEach(w => w.classList.remove("active"));
  win.classList.add("active");
  win.style.visibility = "visible";
  win.style.zIndex = ++zTop;
  renderTaskbar();
}

function renderTaskbar() {
  const bar = document.getElementById("task-apps");
  bar.innerHTML = "";
  openWins.forEach((win, id) => {
    const app = APPS.find(a => a.id === id);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tb" + (win.classList.contains("active") && win.style.visibility !== "hidden" ? " active" : "");
    b.title = app ? app.name : id;
    if (app && app.icon === "DIZZY") {
      b.innerHTML = `<img src="dizzy-icon.png" alt="" style="width:20px;height:20px;border-radius:4px;object-fit:cover">`;
    } else if (app && app.icon === "GAMEPAD") {
      b.innerHTML = GAMEPAD_ICON;
    } else if (app && app.icon === "MONO") {
      b.innerHTML = `<img src="mono-icon.png" alt="" style="width:18px;height:18px;border-radius:3px;object-fit:cover">`;
    } else if (app && app.icon === "IMAGINE") {
      b.innerHTML = IMAGINE_ICON;
    } else if (app && app.icon === "RACZ") {
      b.innerHTML = `<img src="racz-icon.png" alt="" style="width:18px;height:18px;object-fit:contain">`;
    } else {
      b.textContent = app ? app.icon : "*";
    }
    b.onclick = () => {
      if (win.style.visibility === "hidden") { win.style.visibility = "visible"; focusWin(win); }
      else if (win.classList.contains("active")) { win.style.visibility = "hidden"; renderTaskbar(); }
      else focusWin(win);
    };
    bar.appendChild(b);
  });
}




const GAMES_FALLBACK_ICON = "https://ksimmisk497.github.io/dizzy/favicon.png";
let GAMES_CACHE = null;

async function loadGamesCatalog() {
  if (GAMES_CACHE) return GAMES_CACHE;
  try {
    const r = await fetch("games-catalog.json", { cache: "force-cache" });
    GAMES_CACHE = await r.json();
  } catch (e) {
    GAMES_CACHE = [];
  }
  return GAMES_CACHE;
}

function renderGames(root) {
  root.innerHTML = `
    <div class="games-app">
      <div class="games-library" id="games-library">
        <div class="games-toolbar">
          <input id="games-search" type="search" placeholder="Search games" />
          <span id="games-count">Loading…</span>
        </div>
        <div class="games-scroll" id="games-scroll">
          <div class="games-grid" id="games-grid"></div>
        </div>
        <div class="games-foot">
          <button type="button" class="games-more" id="games-more" hidden>Load more</button>
        </div>
      </div>
      <div class="games-player" id="games-player" hidden>
        <div class="games-player-bar">
          <button type="button" id="games-back">← Back</button>
          <b id="games-title">Game</b>
        </div>
        <iframe id="games-frame" title="Game" allowfullscreen allow="gamepad; fullscreen; autoplay"></iframe>
      </div>
    </div>`;

  const library = root.querySelector("#games-library");
  const player = root.querySelector("#games-player");
  const grid = root.querySelector("#games-grid");
  const moreBtn = root.querySelector("#games-more");
  const countEl = root.querySelector("#games-count");
  const search = root.querySelector("#games-search");
  const frame = root.querySelector("#games-frame");
  const titleEl = root.querySelector("#games-title");

  let all = [];
  let filtered = [];
  let shown = 0;
  const PAGE = 60;

  function playGame(g) {
    if (!g || !g.url) return;
    titleEl.textContent = g.name || "Game";
    library.hidden = true;
    player.hidden = false;
    frame.removeAttribute("src");
    // Load through UV proxy so embeds aren't blocked by X-Frame-Options
    ensureProxySW().then(function () {
      var target = g.url;
      try {
        if (typeof toProxyUrl === "function") target = toProxyUrl(g.url);
      } catch (e) {}
      frame.src = target;
    }).catch(function () {
      // Fallback: direct URL
      frame.src = g.url;
    });
  }

  function addCards(slice) {
    slice.forEach(g => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "game-card";
      b.innerHTML = `<div class="game-thumb"><img alt="" loading="lazy" referrerpolicy="no-referrer"><span class="game-letter"></span></div><span class="game-name"></span>`;
      const img = b.querySelector("img");
      const letter = b.querySelector(".game-letter");
      letter.textContent = (g.letter || g.name || "?").toString().charAt(0);
      img.src = g.img || GAMES_FALLBACK_ICON;
      img.draggable = false;
      img.onerror = function () {
        if (this.dataset.fb === "1") {
          this.style.display = "none";
          letter.style.opacity = "1";
          return;
        }
        this.dataset.fb = "1";
        this.src = GAMES_FALLBACK_ICON;
      };
      img.onload = function () { letter.style.opacity = "0"; };
      b.querySelector(".game-name").textContent = g.name;
      b.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        playGame(g);
      });
      grid.appendChild(b);
    });
  }

  function renderPage(reset) {
    if (reset) {
      grid.innerHTML = "";
      shown = 0;
      root.querySelector("#games-scroll").scrollTop = 0;
    }
    const slice = filtered.slice(shown, shown + PAGE);
    addCards(slice);
    shown += slice.length;
    moreBtn.hidden = shown >= filtered.length;
    countEl.textContent = filtered.length + " games";
  }

  function applyFilter() {
    const q = (search.value || "").trim().toLowerCase();
    filtered = !q ? all.slice() : all.filter(g => (g.name || "").toLowerCase().includes(q));
    renderPage(true);
  }

  moreBtn.addEventListener("click", function (e) {
    e.preventDefault();
    renderPage(false);
  });
  search.oninput = () => {
    clearTimeout(search._t);
    search._t = setTimeout(applyFilter, 150);
  };
  root.querySelector("#games-back").onclick = () => {
    frame.src = "about:blank";
    player.hidden = true;
    library.hidden = false;
  };

  loadGamesCatalog().then(list => {
    all = Array.isArray(list) ? list : [];
    filtered = all.slice();
    if (!all.length) {
      countEl.textContent = "No games found";
      return;
    }
    renderPage(true);
  });
}


function renderBrowser(root) {
  const tabs = [{ id: 1, title: "New tab", url: "", history: [], index: -1 }];
  let active = 1;
  let nextId = 2;

  root.innerHTML = `
    <div class="web">
      <div class="web-tabs" id="web-tabs"></div>
      <div class="web-chrome">
        <div class="web-nav">
          <button type="button" id="web-back" title="Back">←</button>
          <button type="button" id="web-fwd" title="Forward">→</button>
          <button type="button" id="web-reload" title="Reload">↻</button>
          <button type="button" id="web-home" title="Home">⌂</button>
        </div>
        <form id="web-form" class="web-omni">
          <span class="web-lock">◎</span>
          <input id="web-url" type="text" placeholder="Search or enter address" spellcheck="false" autocomplete="off" />
        </form>
      </div>
      <div class="web-stage" id="web-stage"></div>
    </div>`;

  const tabsEl = root.querySelector("#web-tabs");
  const stage = root.querySelector("#web-stage");
  const urlInput = root.querySelector("#web-url");
  const backBtn = root.querySelector("#web-back");
  const fwdBtn = root.querySelector("#web-fwd");

  function current() { return tabs.find(t => t.id === active); }

  function normalize(raw) {
    raw = String(raw || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw)) return "https://" + raw;
    return "https://duckduckgo.com/?q=" + encodeURIComponent(raw);
  }

  function renderTabs() {
    tabsEl.innerHTML = "";
    tabs.forEach(t => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "web-tab" + (t.id === active ? " active" : "");
      const label = document.createElement("span");
      label.textContent = t.title || "New tab";
      b.appendChild(label);
      const x = document.createElement("button");
      x.type = "button"; x.className = "web-x"; x.textContent = "×";
      x.onclick = e => {
        e.stopPropagation();
        const idx = tabs.findIndex(x => x.id === t.id);
        tabs.splice(idx, 1);
        if (!tabs.length) {
          tabs.push({ id: nextId++, title: "New tab", url: "", history: [], index: -1 });
          active = tabs[0].id;
        } else if (active === t.id) {
          active = tabs[Math.max(0, idx - 1)].id;
        }
        paint();
      };
      b.appendChild(x);
      b.onclick = () => { active = t.id; paint(); };
      tabsEl.appendChild(b);
    });
    const add = document.createElement("button");
    add.type = "button"; add.className = "web-new"; add.textContent = "+";
    add.onclick = () => {
      tabs.push({ id: nextId++, title: "New tab", url: "", history: [], index: -1 });
      active = tabs[tabs.length - 1].id;
      paint();
    };
    tabsEl.appendChild(add);
  }

  function showHome() {
    stage.innerHTML = `
      <div class="web-home">
        <div class="web-home-inner">
          <div class="web-logo"><img src="dizzy-icon.png" alt=""><span>Dizzy</span></div>
          <form class="web-home-search" id="web-home-form">
            <input id="web-home-q" placeholder="Search with Dizzy" />
          </form>
          <div class="web-shortcuts" id="web-shortcuts"></div>
        </div>
      </div>`;
    const grid = stage.querySelector("#web-shortcuts");
    BROWSER_SHORTCUTS.forEach(s => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "web-sc";
      b.innerHTML = `<div class="web-sc-icon"><img alt="" loading="lazy" referrerpolicy="no-referrer" /></div><span></span>`;
      const img = b.querySelector("img");
      img.src = s.icon;
      img.onerror = function () {
        this.remove();
        b.querySelector(".web-sc-icon").textContent = (s.name || "?")[0];
      };
      b.querySelector("span").textContent = s.name;
      b.onclick = () => navigate(s.url);
      grid.appendChild(b);
    });
    stage.querySelector("#web-home-form").onsubmit = e => {
      e.preventDefault();
      navigate(stage.querySelector("#web-home-q").value);
    };
  }

  function showProxyError(err) {
    var msg = (err && err.message) ? err.message : String(err || "Failed to fetch");
    stage.innerHTML = "";
    var box = document.createElement("div");
    box.className = "web-home";
    box.innerHTML = '<div class="web-home-inner" style="max-width:520px;text-align:left">' +
      '<div class="web-logo"><span>Proxy error</span></div>' +
      '<p style="color:#ccc;line-height:1.5;font-size:14px"></p>' +
      '<p style="color:#888;font-size:12px;margin-top:10px">Host Wes OS on HTTPS (GitHub Pages / Cloudflare Pages). Bare server must be online. You can set a custom bare in localStorage key <code>wes_bare</code>.</p>' +
      '</div>';
    box.querySelector("p").textContent = msg;
    stage.appendChild(box);
  }

  function showFrame(url) {
    stage.innerHTML = "";
    const frame = document.createElement("iframe");
    frame.className = "web-frame";
    frame.setAttribute("allow", "fullscreen");
    frame.setAttribute("referrerpolicy", "no-referrer");
    try {
      frame.src = (typeof toProxyUrl === "function") ? toProxyUrl(url) : url;
    } catch (e) {
      showProxyError(e);
      return;
    }
    stage.appendChild(frame);
  }

  function navigate(raw, push) {
    const url = normalize(raw);
    if (!url) return;
    const t = current();
    if (push !== false) {
      t.history = t.history.slice(0, t.index + 1);
      t.history.push(url);
      t.index = t.history.length - 1;
    }
    t.url = url;
    try {
      t.title = new URL(url).hostname.replace(/^www\./, "") || "Tab";
    } catch (e) { t.title = "Tab"; }
    urlInput.value = url;
    ensureProxySW().then(function () {
      showFrame(url);
      renderTabs();
      updateNav();
    }).catch(function (err) {
      showProxyError(err);
      renderTabs();
      updateNav();
    });
  }

  function updateNav() {
    const t = current();
    backBtn.disabled = !t || t.index <= 0;
    fwdBtn.disabled = !t || t.index >= t.history.length - 1;
  }

  function paint() {
    const t = current();
    urlInput.value = t.url || "";
    if (!t.url) showHome();
    else showFrame(t.url);
    renderTabs();
    updateNav();
  }

  root.querySelector("#web-form").onsubmit = e => {
    e.preventDefault();
    navigate(urlInput.value);
  };
  backBtn.onclick = () => {
    const t = current();
    if (t.index > 0) {
      t.index--;
      t.url = t.history[t.index];
      urlInput.value = t.url;
      showFrame(t.url);
      renderTabs();
      updateNav();
    }
  };
  fwdBtn.onclick = () => {
    const t = current();
    if (t.index < t.history.length - 1) {
      t.index++;
      t.url = t.history[t.index];
      urlInput.value = t.url;
      showFrame(t.url);
      renderTabs();
      updateNav();
    }
  };
  root.querySelector("#web-reload").onclick = () => {
    const t = current();
    if (t.url) showFrame(t.url);
    else showHome();
  };
  root.querySelector("#web-home").onclick = () => {
    const t = current();
    t.url = "";
    t.title = "New tab";
    urlInput.value = "";
    showHome();
    renderTabs();
    updateNav();
  };

  ensureProxySW();
  paint();
}


function renderMusic(root) {
  const MONO_URL = "https://monochrome.st/";
  root.innerHTML = `
    <div class="mono-app">
      <div class="mono-bar">
        <div class="mono-brand">${MONO_ICON}<span>Monochrome</span></div>
        <button type="button" id="mono-refresh" title="Reload">Refresh</button>
      </div>
      <iframe class="mono-frame" id="mono-frame" title="Monochrome" allow="autoplay; clipboard-write; fullscreen"></iframe>
    </div>`;

  const frame = root.querySelector("#mono-frame");
  function load() {
    ensureProxySW().then(function () {
      frame.src = (typeof toProxyUrl === "function") ? toProxyUrl(MONO_URL) : MONO_URL;
    }).catch(function (err) {
      frame.removeAttribute("src");
      root.querySelector(".mono-bar").insertAdjacentHTML(
        "afterend",
        '<div style="padding:20px;color:#ccc;font-size:13px">Proxy error: ' +
          String((err && err.message) || err).replace(/</g, "&lt;") +
          '<br><br>Open Wes OS over HTTPS (not as a file). Set localStorage wes_bare to your bare server URL if needed.</div>'
      );
    });
  }
  root.querySelector("#mono-refresh").onclick = load;
  load();
}





function renderRacz(root) {
  const RACZ_URL = "https://daoban.lol/";
  // Safe domains allowed if user enables "proxied popups"
  const ALLOW_HOSTS = [
    "racz.to",
    "www.racz.to"
  ];

  root.innerHTML = `
    <div class="racz-app">
      <div class="racz-bar">
        <div class="racz-brand"><img src="racz-icon.png" alt=""><span>Racz</span></div>
        <div class="racz-actions">
          <label class="racz-toggle" title="Blocked popups stay inside Wes OS via the proxy when allowed">
            <input type="checkbox" id="racz-popups" />
            <span>Allow proxied popups</span>
          </label>
          <button type="button" id="racz-refresh">Refresh</button>
        </div>
      </div>
      <div class="racz-note" id="racz-note">Popup blocker on — unknown sites cannot open new windows.</div>
      <iframe class="racz-frame" id="racz-frame" title="Racz" referrerpolicy="no-referrer"></iframe>
    </div>`;

  const frame = root.querySelector("#racz-frame");
  const note = root.querySelector("#racz-note");
  const popups = root.querySelector("#racz-popups");

  function hostAllowed(url) {
    try {
      var h = new URL(url, RACZ_URL).hostname.toLowerCase();
      return ALLOW_HOSTS.some(function (a) {
        return h === a || h.endsWith("." + a);
      });
    } catch (e) {
      return false;
    }
  }

  function applySandbox() {
    // Always deny top-navigation. Popups only when toggled on.
    // allow-popups still cannot reach random sites: we intercept via open handler when same-origin proxy allows it.
    var sb = "allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-downloads";
    if (popups.checked) sb += " allow-popups allow-popups-to-escape-sandbox";
    frame.setAttribute("sandbox", sb);
  }

  function openProxied(url) {
    if (!url) return;
    if (!hostAllowed(url)) {
      note.textContent = "Blocked popup to unsafe site: " + String(url).slice(0, 120);
      note.classList.add("warn");
      return;
    }
    note.textContent = "Opening allowed popup through proxy…";
    note.classList.remove("warn");
    // Prefer in-app browser tab if openApp exists
    try {
      if (typeof openApp === "function") {
        openApp("browser");
        setTimeout(function () {
          // best-effort: user can paste; also navigate frame itself
        }, 100);
      }
    } catch (e) {}
    ensureProxySW().then(function () {
      var proxied = (typeof toProxyUrl === "function") ? toProxyUrl(url) : url;
      window.open(proxied, "_blank", "noopener,noreferrer");
    }).catch(function () {
      note.textContent = "Proxy unavailable — popup blocked.";
      note.classList.add("warn");
    });
  }

  // Capture page-level window.open from our side (not cross-origin page, but helps app chrome)
  var prevOpen = window.open;
  function installOpenGuard() {
    window.open = function (u, name, features) {
      if (!popups.checked) {
        note.textContent = "Popup blocked for safety.";
        note.classList.add("warn");
        return null;
      }
      openProxied(u);
      return null;
    };
  }
  function removeOpenGuard() {
    window.open = prevOpen;
  }
  installOpenGuard();

  // Cleanup when window closes
  const win = root.closest(".window");
  if (win) {
    const obs = new MutationObserver(function () {
      if (!document.body.contains(win)) {
        removeOpenGuard();
        obs.disconnect();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function load() {
    applySandbox();
    note.textContent = popups.checked
      ? "Proxied popups allowed only for racz.to"
      : "Popup blocker on — unknown sites cannot open new windows.";
    note.classList.remove("warn");
    ensureProxySW().then(function () {
      frame.src = (typeof toProxyUrl === "function") ? toProxyUrl(RACZ_URL) : RACZ_URL;
    }).catch(function (err) {
      note.textContent = "Proxy error: " + ((err && err.message) || err);
      note.classList.add("warn");
    });
  }

  popups.onchange = function () {
    applySandbox();
    load();
  };
  root.querySelector("#racz-refresh").onclick = load;
  load();
}

function renderImagine(root) {
  root.innerHTML = `
    <div class="imagine-chat">
      <div class="imagine-chat-top">
        <span>Wes Imagine</span>
        <small>Text to image</small>
      </div>
      <div class="imagine-messages" id="im-msgs"></div>
      <form class="imagine-compose" id="im-form">
        <input id="im-input" type="text" placeholder="Describe an image…" autocomplete="off" />
        <button type="submit" id="im-send">Generate</button>
      </form>
    </div>`;

  const msgs = root.querySelector("#im-msgs");
  const form = root.querySelector("#im-form");
  const input = root.querySelector("#im-input");

  function addBubble(role, html) {
    var d = document.createElement("div");
    d.className = "im-bubble im-" + role;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }

  function handlePrompt(text) {
    text = String(text || "").trim();
    if (!text) return;
    addBubble("user", "<p></p>").querySelector("p").textContent = text;
    var pending = addBubble("bot", "<p class='im-thinking'>Looking up references…</p>");
    input.disabled = true;

    var chatUrl = (typeof WES_AI_URL !== "undefined" ? WES_AI_URL : "") + "/api/chat";
    var imageUrl = (typeof WES_IMAGINE_URL !== "undefined" ? WES_IMAGINE_URL : (WES_AI_URL + "/api/image"));

    function wikiLookup(q) {
      var title = q.replace(/^(a|an|the)\s+/i, "").trim();
      // strip leading "make/draw/generate/picture of"
      title = title.replace(/^(make|draw|generate|create|paint|show|render)(\s+me)?(\s+a|\s+an|\s+the)?\s+/i, "");
      title = title.replace(/^(picture|image|photo|art)\s+(of\s+)?/i, "");
      title = title.trim().slice(0, 80);
      if (!title || title.length < 2) return Promise.resolve("");
      var url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/\s+/g, "_"));
      return fetch(url, { headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (!data || !data.extract) return "";
          return String(data.extract).slice(0, 280);
        })
        .catch(function () { return ""; });
    }

    function expandWithAI(userText, wiki) {
      var systemHint =
        "You write image-prompt descriptions only. Given a user request for a picture, output ONE detailed visual prompt for an image model. " +
        "If the subject is a known character, meme, celebrity look, game character, or internet figure, use accurate iconic traits (face, hair, outfit, colors, props). " +
        "If wiki notes are provided, use them. Do not invent wrong identities. Keep it visual, max 70 words. No quotes, no preamble.";
      var content = "User request: " + userText;
      if (wiki) content += "\nWiki notes: " + wiki;
      return fetch(chatUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "user", content: systemHint + "\n\n" + content }
          ]
        })
      }).then(function (r) {
        return r.json().then(function (data) {
          if (!r.ok) throw new Error((data && data.error) || "Lookup failed");
          var t = (data && data.text) ? String(data.text).trim() : "";
          return t || userText;
        });
      }).catch(function () { return userText; });
    }

    function generate(prompt) {
      pending.querySelector("p").textContent = "Generating… this can take a few seconds.";
      return fetch(imageUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt })
      }).then(function (r) {
        return r.text().then(function (raw) {
          var data = null;
          try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }
          if (!r.ok) {
            var msg = (data && data.error) || raw || ("Request failed (" + r.status + ")");
            if (r.status === 404 || /not found/i.test(String(msg))) {
              msg = "Image API not found. Deploy the AI worker with /api/image and an AI binding.";
            }
            throw new Error(msg);
          }
          if (!data) throw new Error("Bad response from image API.");
          return data;
        });
      });
    }

    wikiLookup(text).then(function (wiki) {
      if (wiki) {
        pending.querySelector("p").textContent = "Found references — refining the look…";
      } else {
        pending.querySelector("p").textContent = "Refining the look…";
      }
      return expandWithAI(text, wiki);
    }).then(function (expanded) {
      // Prefer expanded visual prompt; keep user intent front
      var finalPrompt = expanded;
      if (expanded && expanded.toLowerCase().indexOf(text.toLowerCase().slice(0, 24)) === -1) {
        finalPrompt = text + ", " + expanded;
      }
      finalPrompt = String(finalPrompt).slice(0, 480);
      return generate(finalPrompt).then(function (data) {
        return { data: data, prompt: finalPrompt };
      });
    }).then(function (res) {
      var data = res.data;
      var src = data.image || data.url || data.data;
      if (!src) throw new Error("No image returned from the API.");
      if (typeof src === "string" && src.indexOf("data:") !== 0 && !/^https?:\/\//i.test(src) && src.length > 100) {
        src = "data:image/png;base64," + src;
      }
      pending.className = "im-bubble im-bot";
      pending.innerHTML = "";
      var img = document.createElement("img");
      img.src = src;
      img.alt = text;
      pending.appendChild(img);
      var tip = document.createElement("div");
      tip.className = "im-tip";
      tip.textContent = "Right-click the image to save it.";
      pending.appendChild(tip);
      msgs.scrollTop = msgs.scrollHeight;
    }).catch(function (err) {
      pending.className = "im-bubble im-bot im-err";
      pending.innerHTML = "<p></p>";
      pending.querySelector("p").textContent = (err && err.message) ? err.message : String(err);
    }).finally(function () {
      input.disabled = false;
      input.focus();
    });
  }

  addBubble("bot", "<p>Describe anything — including known characters. Wes Imagine will look up references, then generate.</p>");
  form.onsubmit = function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    handlePrompt(v);
  };
  input.focus();
}

function renderSettings(root) {
  root.innerHTML = `
    <div class="settings-layout">
      <aside class="settings-nav">
        <h2>Settings</h2>
        <button type="button" class="snav active" data-panel="personalize">Personalization</button>
        <button type="button" class="snav" data-panel="fonts">Fonts</button>
        <button type="button" class="snav" data-panel="system">System</button>
      </aside>
      <main class="settings-main" id="settings-main"></main>
    </div>`;
  const main = root.querySelector("#settings-main");
  const navs = root.querySelectorAll(".snav");

  function show(panel) {
    navs.forEach(n => n.classList.toggle("active", n.dataset.panel === panel));
    if (panel === "personalize") {
      main.innerHTML = `
        <h3>Personalization</h3>
        <div class="sub">Background and colors</div>
        <div class="s-card">
          <b>Background</b>
          <p>Desktop wallpaper</p>
          <div class="wp-grid" id="wp-grid"></div>
        </div>`;
      const grid = main.querySelector("#wp-grid");
      WALLPAPERS.forEach(wp => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "wp-tile" + (state.settings.wallpaper === wp.id ? " active" : "");
        if (wp.file) {
          b.innerHTML = `<img src="${wp.file}" alt=""><span></span>`;
          b.querySelector("span").textContent = wp.name;
        } else {
          b.innerHTML = `<div class="wp-preview"></div><span>Default · live</span>`;
        }
        b.onclick = () => {
          state.settings.wallpaper = wp.id;
          save();
          applyWallpaper();
          grid.querySelectorAll(".wp-tile").forEach(x => x.classList.remove("active"));
          b.classList.add("active");
        };
        grid.appendChild(b);
      });
    }
    if (panel === "fonts") {
      main.innerHTML = `
        <h3>Fonts</h3>
        <div class="sub">System font for Wes OS</div>
        <div class="s-card"><div class="row">
          <div><b>UI font</b><p>Applies across the desktop</p></div>
          <select id="font-select"></select>
        </div></div>
        <div class="s-card">
          <b>Preview</b>
          <p id="font-preview" style="margin-top:10px;font-size:16px;line-height:1.5">
            The quick brown fox jumps over the lazy dog.<br>1234567890
          </p>
        </div>`;
      const sel = main.querySelector("#font-select");
      FONTS.forEach(f => {
        const o = document.createElement("option");
        o.value = f.id; o.textContent = f.name;
        if (f.id === state.settings.font) o.selected = true;
        sel.appendChild(o);
      });
      const prev = main.querySelector("#font-preview");
      function updatePrev() {
        const f = FONTS.find(x => x.id === sel.value) || FONTS[0];
        prev.style.fontFamily = f.css;
      }
      updatePrev();
      sel.onchange = () => {
        state.settings.font = sel.value;
        save();
        applyFont();
        updatePrev();
      };
    }
    if (panel === "system") {
      main.innerHTML = `
        <h3>System</h3>
        <div class="sub">Wes OS</div>
        <div class="s-card"><div class="row"><div><b>Edition</b><p>Wes OS</p></div></div></div>
        <div class="s-card"><div class="row"><div><b>Version</b><p>1.0.0</p></div></div></div>
        <div class="s-card"><div class="row"><div><b>Storage</b><p>localStorage</p></div></div></div>`;
    }
  }
  navs.forEach(n => n.onclick = () => show(n.dataset.panel));
  show("personalize");
}

document.getElementById("wallpaper").addEventListener("contextmenu", e => {
  e.preventDefault();
  const ctx = document.getElementById("ctx");
  ctx.innerHTML = `<button type="button" data-act="settings">Settings</button><hr><button type="button" data-act="lock">Lock</button>`;
  ctx.style.left = Math.min(e.clientX, innerWidth - 210) + "px";
  ctx.style.top = Math.min(e.clientY, innerHeight - 100) + "px";
  ctx.classList.add("open");
  ctx.onclick = ev => {
    const a = ev.target.getAttribute("data-act");
    ctx.classList.remove("open");
    if (a === "settings") openApp("settings");
    if (a === "lock") lockSession();
  };
});

// Boot
document.documentElement.classList.add("wes-vibrance");
applyTheme();
applyFont();
document.getElementById("login-avatar").innerHTML = USER_ICON;
document.getElementById("session-avatar").innerHTML = USER_ICON;
renderUserList();
state.sessionUserId = null;
save();
showScreen("lock");
