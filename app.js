// Shared Configuration, Branding & Security Engine for AITT 2026
// Organised by Hidden Gems Community (HGC)

const SUPABASE_URL = "https://lyrlppgledsvdznxnpxo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Iz9U4wesY9-xXZ8qK3Nlfg_v_zVcgLY";
const EXAM_DURATION_MINUTES = 30;

const LIMITS = {
  MAX_TAB_SWITCHES: 2,
  MAX_SCREEN_STOPS: 2,
  MAX_FACE_VIOLATIONS: 2
};

const LOGO_PATHS = {
  hgc: "./HGC/hgc.jpeg",
  resear: "./HGC/ReSear.jpeg"
};

const DOMAINS_DATA = [
  {
    id: "soft-skills",
    code: "01",
    title: "Soft Skills, Communication & Presentation",
    color: "#0284c7",
    topics: ["Communication", "Grammar", "Listening & Speaking", "Public Speaking", "Teamwork & Leadership", "Time Management", "Problem Solving", "Presentation Skills"]
  },
  {
    id: "tech",
    code: "02",
    title: "Basic & Advanced Technologies",
    color: "#10b981",
    topics: ["Computer Fundamentals", "Hardware & Software", "Internet & Web", "Programming Basics", "HTML, CSS, JavaScript", "Databases", "Cybersecurity", "IoT & Robotics"]
  },
  {
    id: "ai",
    code: "03",
    title: "AI & Core Concepts",
    color: "#8b5cf6",
    topics: ["What is AI?", "Machine Learning", "Supervised/Unsupervised", "Neural Networks", "Generative AI", "AI Ethics", "Data & Datasets", "AI Applications"]
  },
  {
    id: "arts",
    code: "04",
    title: "Arts & Design Thinking",
    color: "#f59e0b",
    topics: ["Creativity & Design", "Elements & Principles", "Colour Theory", "Typography", "Sketching & Drawing", "Design Thinking", "Innovation", "Problem Identification"]
  }
];

const sb = (window.supabase && SUPABASE_URL.startsWith("http"))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function enforceDesktopOnly() {
  const ua = navigator.userAgent || "";
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  if (isMobile || window.innerWidth < 1024) {
    document.body.innerHTML = `
      <div style="min-height:100vh; display:flex; align-items:center; justify-content:center; padding:2rem; background:#070b14; color:#f8fafc; text-align:center;">
        <div class="card" style="max-width:480px; border-color:var(--accent-red); padding:2rem;">
          <h2 style="color:var(--accent-red); margin-bottom:0.75rem;">Laptop / Desktop Required</h2>
          <p style="color:var(--text-muted); font-size:0.95rem;">
            AITT 2026 cannot be taken on mobile phones or tablets. Please open this portal on a <strong>Laptop or Desktop</strong> (width &ge; 1024px) with a working webcam and microphone.
          </p>
        </div>
      </div>`;
    return false;
  }
  return true;
}

function handleLogoError(imgEl, fallbackText, bgColor) {
  const badge = document.createElement("span");
  badge.className = "logo-fallback-badge";
  badge.style.background = bgColor;
  badge.textContent = fallbackText;
  imgEl.replaceWith(badge);
}

function renderBrandHeader(activePage) {
  const headerContainer = document.getElementById("global-brand-header");
  if (!headerContainer) return;

  const navHTML = activePage === "exam"
    ? `<span class="badge-pill" style="margin:0;">LIVE PROCTORED EXAM</span>`
    : `<nav class="nav-links">
         <a href="index.html" class="${activePage === 'index' ? 'active' : ''}">1. Student Login</a>
         <a href="instructions.html" class="${activePage === 'instructions' ? 'active' : ''}">2. Instructions</a>
         <a href="admin.html" class="${activePage === 'admin' ? 'active' : ''}">3. Admin &amp; Tech</a>
       </nav>`;

  headerContainer.innerHTML = `
    <header class="brand-bar">
      <div class="brand-bar-inner">
        <div class="logos-strip">
          <div class="logo-pill organiser-highlight">
            <img src="${LOGO_PATHS.hgc}" alt="HGC" class="brand-logo-img main-logo" onerror="handleLogoError(this, 'HGC', '#0284c7')" />
            <div>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="logo-title" style="color:#38bdf8;">Hidden Gems Community</span>
                <span class="tag">HGC • Organiser</span>
              </div>
              <span class="logo-sub" style="color:#e2e8f0;">FROM HIDDEN TO HEARD</span>
            </div>
          </div>
          <div class="logo-pill">
            <img src="${LOGO_PATHS.resear}" alt="ReSearHRs" class="brand-logo-img" onerror="handleLogoError(this, 'RH', '#ea580c')" />
            <div><span class="logo-title" style="color:#fb923c;">ReSearHRs</span><span class="logo-sub">Empowering People</span></div>
          </div>
        </div>
        ${navHTML}
      </div>
    </header>
  `;
}

function setStudentSession(student) {
  sessionStorage.setItem("aitt_student", JSON.stringify(student));
}

function getStudentSession() {
  const raw = sessionStorage.getItem("aitt_student");
  return raw ? JSON.parse(raw) : null;
}

function randomHex(byteCount = 16) {
  const bytes = new Uint8Array(byteCount);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function generateCandidateId() {
  return `AITT26-P-${randomHex(8).toUpperCase()}`;
}

function getStudentDeviceToken(candidateId) {
  return sessionStorage.getItem(`aitt_device_token:${candidateId.toUpperCase()}`);
}

function setStudentDeviceToken(candidateId, token) {
  sessionStorage.setItem(`aitt_device_token:${candidateId.toUpperCase()}`, token);
}

function removeStudentAccessSession(candidateId) {
  sessionStorage.removeItem("aitt_student");
  if (candidateId) sessionStorage.removeItem(`aitt_device_token:${candidateId.toUpperCase()}`);
}