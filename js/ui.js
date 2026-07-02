// ============================================================
//  ui.js — shared rendering helpers
// ============================================================

export function initials(name = "") {
  return name.split(/[\s_]+/).map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

export function fmtDate(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" });
}

export function fmtRelative(ts) {
  if (!ts) return "";
  const d   = ts.toDate ? ts.toDate() : new Date(ts);
  const sec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (sec < 60)   return "just now";
  if (sec < 3600) return Math.floor(sec/60) + "m ago";
  if (sec < 86400)return Math.floor(sec/3600) + "h ago";
  return Math.floor(sec/86400) + "d ago";
}

export function fmtNum(n) {
  if (!n) return "0";
  return n >= 1000 ? (n/1000).toFixed(1) + "k" : String(n);
}

export function toast(msg, type = "default") {
  let el = document.getElementById("__toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "__toast";
    Object.assign(el.style, {
      position:"fixed", bottom:"1.5rem", right:"1.5rem",
      padding:"11px 20px", borderRadius:"8px", fontSize:"14px",
      zIndex:"9999", opacity:"0", transform:"translateY(8px)",
      transition:"all 0.25s", pointerEvents:"none", maxWidth:"320px",
      fontFamily:"var(--font, sans-serif)"
    });
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.background = type === "error" ? "#8b2020" : "#1a1714";
  el.style.color = "#fff";
  el.style.opacity = "1";
  el.style.transform = "translateY(0)";
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity="0"; el.style.transform="translateY(8px)"; }, 3200);
}

export function setLoading(btn, on) {
  if (on) { btn.dataset.orig = btn.textContent; btn.textContent = "Loading…"; btn.disabled = true; }
  else    { btn.textContent = btn.dataset.orig || btn.textContent; btn.disabled = false; }
}

export function showAlert(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg; el.classList.add("show");
}

export function hideAlert(id) { document.getElementById(id)?.classList.remove("show"); }

export function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function requireAuth(user, redirect = "../pages/login.html") {
  if (!user) { window.location.href = redirect; return true; }
  return false;
}

export function requireAdmin(user, redirect = "../pages/dashboard.html") {
  if (!user || user.role !== "admin") { window.location.href = redirect; return true; }
  return false;
}

// Navbar — injected into #navLinks
export function renderNavbar(user, basePath = "") {
  const el = document.getElementById("navLinks");
  if (!el) return;
  if (user) {
    if (user.role === "admin") {
      el.innerHTML = `
        <a class="nb-tab" href="${basePath}pages/admin-dashboard.html">Admin</a>
        <div class="nb-avatar" style="display:flex;background:${user.bg};color:${user.color};"
          onclick="window.location='${basePath}pages/profile.html'" title="Profile">
          ${initials(user.name)}
        </div>`;
    } else {
      el.innerHTML = `
        <a class="nb-tab" href="${basePath}pages/dashboard.html">Dashboard</a>
        <div class="nb-avatar" style="display:flex;background:${user.bg};color:${user.color};"
          onclick="window.location='${basePath}pages/profile.html'" title="Profile">
          ${initials(user.name)}
        </div>`;
    }
  } else {
    el.innerHTML = `
      <a class="nb-btn" href="${basePath}pages/login.html">Sign in</a>
      <a class="nb-btn primary" href="${basePath}pages/register.html">Join free</a>`;
  }
}
