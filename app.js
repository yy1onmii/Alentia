const EMAILJS_PUBLIC_KEY = "zTHQkpulTG2j8sVW";
const EMAILJS_SERVICE_ID = "service_0m2c3im";
const EMAILJS_TEMPLATE_ID = "template_vhtzohi";

function ensureEmailJSReady() {
  return new Promise((resolve) => {
    if (window.emailjs && typeof window.emailjs.send === "function") {
      try { window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); } catch (e) { window.emailjs.init(EMAILJS_PUBLIC_KEY); }
      return resolve(true);
    }

    const cdnUrls = [
      "https://jsdelivr.net",
      "https://unpkg.com"
    ];

    let idx = 0;
    const tryLoad = () => {
      if (idx >= cdnUrls.length) return resolve(false);
      const s = document.createElement("script");
      s.src = cdnUrls[idx++];
      s.async = true;
      s.onload = () => {
        if (window.emailjs) {
          try { window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); } catch (e) { window.emailjs.init(EMAILJS_PUBLIC_KEY); }
          resolve(true);
        } else {
          tryLoad();
        }
      };
      s.onerror = tryLoad;
      document.head.appendChild(s);
    };

    tryLoad();
  });
}

let currentUser = JSON.parse(localStorage.getItem("alentia_current_user") || "null");
let registeredUsers = JSON.parse(localStorage.getItem("alentia_users") || "[]");

let selectedCategory = "ALL";
let selectedScale = "";
let currentFilteredPrograms = [];
let visibleProgramCount = 24;

let selectedGrade = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerInterval = null;
let remainingSeconds = 3600;

const CATEGORY_CLUSTERS = {
  ALL: [
    "Akademik", "Sains dan Teknologi", "Matematika", "Bahasa dan Sastra",
    "Seni dan Desain", "Olahraga", "Debat dan Public Speaking", "Karya Tulis Ilmiah",
    "Bisnis dan Kewirausahaan", "Coding dan Pemrograman", "Fotografi dan Videografi",
    "Lingkungan dan Sosial", "Inovasi dan Penelitian", "Keagamaan", "Esports dan Game"
  ],
  STEM: ["Sains dan Teknologi", "Matematika", "Coding dan Pemrograman", "Inovasi dan Penelitian"],
  HUMANIORA: ["Akademik", "Bahasa dan Sastra", "Debat dan Public Speaking", "Karya Tulis Ilmiah", "Lingkungan dan Sosial", "Keagamaan"],
  KREATIF: ["Seni dan Desain", "Fotografi dan Videografi"],
  BISNIS_FISIK: ["Bisnis dan Kewirausahaan", "Olahraga", "Esports dan Game"]
};

document.addEventListener("DOMContentLoaded", () => {
  ensureEmailJSReady();
  fixLoginInputField();
  fixAIChatPosition();
  renderCategoryButtons();
  renderLumenMascot();
  processResetPasswordToken();

  if (currentUser) {
    showDashboardPage(currentUser, false);
  } else {
    resetBrandToCenter(false);
  }
});

function fixLoginInputField() {
  const loginForm = document.querySelector("#loginView form");
  if (loginForm && !document.getElementById("loginIdentifier")) {
    const input = document.createElement("input");
    input.id = "loginIdentifier";
    input.type = "text";
    input.required = true;
    input.placeholder = "Username atau Email";
    loginForm.insertBefore(input, loginForm.firstChild);
  }
}

function fixAIChatPosition() {
  const wrapper = document.querySelector(".fixed-ai");
  const chatWin = document.getElementById("aiChatWindow");

  if (wrapper) {
    Object.assign(wrapper.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      zIndex: "9999",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "10px"
    });
  }

  if (chatWin) {
    Object.assign(chatWin.style, {
      width: "320px",
      maxWidth: "calc(100vw - 32px)",
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 14px 35px rgba(15, 23, 42, 0.2)",
      border: "1px solid #e2e8f0",
      overflow: "hidden"
    });
  }
}
function openAuthModal(tab) {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  switchAuthTab(tab);
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.add("hidden");
}

function switchAuthTab(tab) {
  ["registerView", "loginView", "forgotView"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  const active = document.getElementById(tab + "View");
  if (active) active.classList.remove("hidden");
}

function checkPasswordStrength(password) {
  const msg = document.getElementById("passStrengthMsg");
  if (!msg) return true;

  const isStrong =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password);

  if (isStrong) {
    msg.textContent = "Password kuat dan aman.";
    msg.style.color = "#059669";
    return true;
  } else if (password.length >= 8) {
    msg.textContent = "Cukup kuat. Tambahkan huruf besar, angka, dan simbol.";
    msg.style.color = "#d97706";
    return true;
  } else {
    msg.textContent = "Gunakan huruf besar, kecil, angka, dan simbol (Min. 8 karakter).";
    msg.style.color = "#e11d48";
    return false;
  }
}

function handleRegister(event) {
  event.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (password.length < 8) {
    alert("Password minimal 8 karakter.");
    return;
  }

  let users = [];
  try {
    users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  } catch (e) {
    users = [];
  }

  const idx = users.findIndex(
    (u) => u.email.toLowerCase() === email || u.username.toLowerCase() === username.toLowerCase()
  );

  const userData = { email, username, password };
  if (idx !== -1) {
    users[idx] = userData;
  } else {
    users.push(userData);
  }

  registeredUsers = users;
  localStorage.setItem("alentia_users", JSON.stringify(users));

  currentUser = userData;
  localStorage.setItem("alentia_current_user", JSON.stringify(userData));

  closeAuthModal();
  showDashboardPage(userData, true);
}

function handleLogin(event) {
  event.preventDefault();
  fixLoginInputField();

  const identifier = (document.getElementById("loginIdentifier")?.value || "").trim().toLowerCase();
  const password = (document.getElementById("loginPassword")?.value || "").trim();

  if (!identifier || !password) {
    alert("Harap isi Username/Email dan Password.");
    return;
  }

  let users = [];
  try {
    users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  } catch (e) {
    users = [];
  }

  if (users.length === 0) {
    alert("Akun belum terdaftar di browser ini. Silakan klik 'Daftar' terlebih dahulu.");
    switchAuthTab("register");
    return;
  }

  const user = users.find(
    (u) =>
      String(u.username || "").trim().toLowerCase() === identifier ||
      String(u.email || "").trim().toLowerCase() === identifier
  );

  if (!user) {
    alert("Username atau Email tidak ditemukan! Pastikan ejaannya sama seperti saat Daftar.");
    return;
  }

  if (!user.password) {
    alert("Akun ini terdaftar lewat Google dan belum memiliki password. Masuk lewat Google atau klik 'Lupa password?'.");
    return;
  }

  if (String(user.password).trim() !== password) {
    alert("Password tidak cocok! Periksa kembali penulisan password kamu.");
    return;
  }

  currentUser = user;
  localStorage.setItem("alentia_current_user", JSON.stringify(user));

  closeAuthModal();
  showDashboardPage(user, true);
}

function handleGoogleAuth() {
  const emailInput = prompt("Masukkan alamat Gmail kamu untuk masuk dengan Google:");
  if (!emailInput) return;

  const email = emailInput.trim().toLowerCase();
  if (!email.includes("@")) {
    alert("Format email tidak valid.");
    return;
  }

  registeredUsers = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  let user = registeredUsers.find((u) => u.email.toLowerCase() === email);

  if (!user) {
    user = {
      email,
      username: email.split("@")[0],
      password: "",
      provider: "google"
    };
    registeredUsers.push(user);
    localStorage.setItem("alentia_users", JSON.stringify(registeredUsers));
  }

  currentUser = user;
  localStorage.setItem("alentia_current_user", JSON.stringify(user));
  closeAuthModal();
  showDashboardPage(user, true);
}

async function handleForgotPassword(event) {
  event.preventDefault();
  const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
  const feedback = document.getElementById("forgotFeedback");

  registeredUsers = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  let user = registeredUsers.find((u) => u.email.toLowerCase() === email);

  feedback.classList.remove("hidden");

  if (!user) {
    user = { email, username: email.split("@")[0], password: "" };
    registeredUsers.push(user);
    localStorage.setItem("alentia_users", JSON.stringify(registeredUsers));
  }

  const payload = btoa(JSON.stringify({ email: user.email, exp: Date.now() + 3600000 }));
  const resetUrl = `${window.location.origin}${window.location.pathname}?reset_token=${encodeURIComponent(payload)}`;

  feedback.style.background = "#eff6ff";
  feedback.style.color = "#1d4ed8";
  feedback.textContent = "Menghubungkan ke layanan email dan mengirim tautan reset...";

  const sdkReady = await ensureEmailJSReady();
  if (!sdkReady || !window.emailjs) {
    feedback.style.background = "#fff1f2";
    feedback.style.color = "#be123c";
    feedback.textContent = "Gagal memuat script EmailJS. Pastikan koneksi internet stabil dan AdBlock nonaktif.";
    return;
  }

  try {
    await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: user.email,
      email: user.email,
      to_name: user.username,
      name: user.username,
      subject: "Reset Password Akun Alentia",
      message: `Halo ${user.username},\n\nKlik tautan berikut untuk membuat password baru akun Alentia Anda:\n${resetUrl}`,
      link: resetUrl
    });

    feedback.style.background = "#f0fdfa";
    feedback.style.color = "#0f766e";
    feedback.textContent = `Tautan reset password berhasil dikirim ke ${user.email}. Silakan cek Inbox atau folder Spam.`;
  } catch (error) {
    console.error("EmailJS Forgot Password Error:", error);
    feedback.style.background = "#fff1f2";
    feedback.style.color = "#be123c";
    feedback.textContent = `Gagal mengirim email (${error?.text || "Periksa Template EmailJS"}).`;
  }
}

function processResetPasswordToken() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("reset_token");
  if (!token) return;

  try {
    const data = JSON.parse(atob(decodeURIComponent(token)));
    if (Date.now() > data.exp) {
      alert("Tautan reset password sudah kedaluwarsa.");
      window.history.replaceState({}, document.title, window.location.pathname);
      return;
    }

    const newPassword = prompt(`Reset Password untuk ${data.email}\nMasukkan password baru (minimal 8 karakter):`);
    if (newPassword === null) return;

    if (newPassword.trim().length < 8) {
      alert("Password baru minimal 8 karakter. Muat ulang halaman untuk mencoba lagi.");
      return;
    }

    registeredUsers = JSON.parse(localStorage.getItem("alentia_users") || "[]");
    const idx = registeredUsers.findIndex((u) => u.email.toLowerCase() === data.email.toLowerCase());

    if (idx !== -1) {
      registeredUsers[idx].password = newPassword.trim();
    } else {
      registeredUsers.push({ email: data.email, username: data.email.split("@")[0], password: newPassword.trim() });
    }
    localStorage.setItem("alentia_users", JSON.stringify(registeredUsers));

    alert("Password berhasil diperbarui! Silakan login menggunakan password baru.");
    window.history.replaceState({}, document.title, window.location.pathname);
    openAuthModal("login");
  } catch (err) {
    console.error("Token reset tidak valid:", err);
  }
}
function resetBrandToCenter(animate = false) {
  const header = document.getElementById("brandHeader");
  if (!header) return;

  header.removeAttribute("style");
  header.classList.remove("brand-top");
  header.classList.add("brand-center");

  Object.assign(header.style, {
    position: "relative",
    top: "auto",
    left: "auto",
    right: "auto",
    width: "100%",
    height: "auto",
    paddingTop: "24px",
    paddingBottom: "12px",
    margin: "0 auto",
    textAlign: "center",
    transform: "none",
    background: "transparent",
    boxShadow: "none",
    zIndex: "10",
    transition: animate ? "all 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none"
  });

  const h1 = header.querySelector("h1");
  if (h1) {
    h1.removeAttribute("style");
    Object.assign(h1.style, {
      margin: "0 auto",
      padding: "0",
      textAlign: "center",
      transition: animate ? "all 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none"
    });
  }
}

function showDashboardPage(user, animate = true) {
  const header = document.getElementById("brandHeader");
  const h1 = header ? header.querySelector("h1") : null;
  const startRect = h1 ? h1.getBoundingClientRect() : null;

  document.getElementById("page1")?.classList.add("hidden");
  document.getElementById("page2")?.classList.remove("hidden");

  if (header) {
    header.classList.remove("brand-center");
    header.classList.add("brand-top");

    const applyTargetStyle = () => {
      Object.assign(header.style, {
        position: "fixed",
        top: "16px",
        left: "20px",
        right: "auto",
        width: "auto",
        height: "auto",
        padding: "0",
        margin: "0",
        transform: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        textAlign: "left",
        background: "transparent",
        boxShadow: "none",
        zIndex: "45"
      });
      if (h1) {
        Object.assign(h1.style, {
          fontSize: "1.55rem",
          lineHeight: "1.2",
          margin: "0",
          padding: "0"
        });
      }
    };

    if (animate && startRect && startRect.width > 0) {
      Object.assign(header.style, {
        position: "fixed",
        top: startRect.top + "px",
        left: startRect.left + "px",
        right: "auto",
        width: "auto",
        height: "auto",
        padding: "0",
        margin: "0",
        transform: "none",
        background: "transparent",
        boxShadow: "none",
        zIndex: "45",
        transition: "all 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
      });

      if (h1) {
        h1.style.transition = "all 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          applyTargetStyle();
        });
      });
    } else {
      applyTargetStyle();
    }
  }

  const badge = document.getElementById("userBadge");
  if (badge) {
    badge.textContent = `Halo, ${user.username}!`;
  }

  renderLumenMascot();
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("alentia_current_user");
  clearInterval(timerInterval);

  document.getElementById("page2")?.classList.add("hidden");
  document.getElementById("page1")?.classList.remove("hidden");

  resetBrandToCenter(true);
}

function showFeatureSection(sectionId) {
  ["programSection", "tesSection"].forEach((id) => {
    document.getElementById(id)?.classList.add("hidden");
  });

  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.remove("hidden");
    target.scrollIntoView({ behavior: "smooth" });
  }

  if (sectionId === "programSection") {
    executeProgramSearch();
  }
}
function renderLumenMascot() {
  const canvas = document.getElementById("lumenCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const img = new Image();
  img.src = "lumen.png";
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] > 235 && data[i + 1] > 235 && data[i + 2] > 235) {
          data[i + 3] = 0;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    } catch (e) {}
  };
}

function renderCategoryButtons() {
  const cluster = document.getElementById("clusterFilter")?.value || "ALL";
  const container = document.getElementById("categoryButtons");
  if (!container) return;

  selectedCategory = "ALL";
  const categories = CATEGORY_CLUSTERS[cluster] || CATEGORY_CLUSTERS.ALL;

  container.innerHTML =
    `<button type="button" onclick="selectCategory('ALL')" data-cat="ALL" class="cat-btn" style="margin:3px;padding:6px 12px;border-radius:999px;border:1px solid #4f46e5;background:#4f46e5;color:#fff;font-size:12px;font-weight:600;cursor:pointer;">Semua Bidang</button>` +
    categories
      .map(
        (cat) =>
          `<button type="button" onclick="selectCategory('${cat}')" data-cat="${cat}" class="cat-btn" style="margin:3px;padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;font-weight:600;cursor:pointer;">${cat}</button>`
      )
      .join("");
}

function selectCategory(cat) {
  selectedCategory = cat;
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.style.background = active ? "#4f46e5" : "#fff";
    btn.style.color = active ? "#fff" : "#334155";
    btn.style.borderColor = active ? "#4f46e5" : "#cbd5e1";
  });
  executeProgramSearch();
}

function selectScale(scale) {
  selectedScale = selectedScale === scale ? "" : scale;
  document.querySelectorAll(".scale-btn").forEach((btn) => {
    const active = btn.dataset.scale === selectedScale;
    btn.style.background = active ? "#0d9488" : "#fff";
    btn.style.color = active ? "#fff" : "#334155";
    btn.style.borderColor = active ? "#0d9488" : "#cbd5e1";
  });
  executeProgramSearch();
}

function executeProgramSearch() {
  const db = Array.isArray(window.REAL_PROGRAMS_DB) ? window.REAL_PROGRAMS_DB : [];
  const cluster = document.getElementById("clusterFilter")?.value || "ALL";
  const dateFilter = (document.getElementById("searchDate")?.value || "").trim();

  const resultsContainer = document.getElementById("programResultsContainer");
  const titleEl = document.getElementById("resultSummaryTitle");
  const countEl = document.getElementById("resultCountBadge");

  const allowedCategories = (CATEGORY_CLUSTERS[cluster] || CATEGORY_CLUSTERS.ALL).map((c) =>
    c.trim().toLowerCase()
  );
  const targetCategory = selectedCategory.trim().toLowerCase();
  const targetScale = selectedScale.trim().toLowerCase();

  currentFilteredPrograms = db.filter((item) => {
    const itemCat = String(item.category || "").trim().toLowerCase();
    const itemScale = String(item.scale || "").trim().toLowerCase();
    const itemDeadline = String(item.deadline || "").trim();

    const matchCluster = cluster === "ALL" || allowedCategories.includes(itemCat);
    const matchCategory = targetCategory === "all" || itemCat === targetCategory;
    const matchScale = !targetScale || itemScale === targetScale;
    const matchDate = !dateFilter || !itemDeadline || itemDeadline >= dateFilter;

    return matchCluster && matchCategory && matchScale && matchDate;
  });

  visibleProgramCount = 24;

  if (resultsContainer) resultsContainer.classList.remove("hidden");
  if (titleEl) {
    const catLabel = selectedCategory === "ALL" ? "Semua Bidang" : selectedCategory;
    const scaleLabel = selectedScale ? ` • Skala ${selectedScale}` : " • Semua Skala";
    titleEl.textContent = `Daftar Kompetisi: ${catLabel}${scaleLabel}`;
  }
  if (countEl) {
    countEl.textContent = `${currentFilteredPrograms.length} Program Ditemukan`;
  }

  renderProgramCards();
}

function loadMorePrograms() {
  visibleProgramCount += 24;
  renderProgramCards();
}

function renderProgramCards() {
  const grid = document.getElementById("programCardsGrid");
  if (!grid) return;

  if (currentFilteredPrograms.length === 0) {
    grid.innerHTML = `<p style="padding:14px;background:#f8fafc;border-radius:12px;color:#475569;margin-top:10px;">Tidak ada perlombaan yang cocok dengan kombinasi kategori dan skala yang dipilih.</p>`;
    return;
  }

  const shownItems = currentFilteredPrograms.slice(0, visibleProgramCount);
  const remaining = currentFilteredPrograms.length - shownItems.length;

  const cardsHtml = shownItems
    .map(
      (item) => `
      <div style="background:${item.bg || "#ffffff"};border:1px solid #e2e8f0;border-radius:16px;padding:16px;margin-top:12px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span style="background:rgba(255,255,255,0.9);color:#4338ca;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;">${item.category}</span>
          <span style="background:rgba(255,255,255,0.9);color:#0f766e;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;">${item.scale}</span>
        </div>
        <h4 style="margin:4px 0 6px;font-size:15px;font-weight:800;color:#1e293b;">${item.title}</h4>
        <p style="font-size:12px;color:#334155;margin:0 0 4px;">Penyelenggara: <strong>${item.organizer}</strong></p>
        <p style="font-size:12px;color:#334155;margin:0 0 12px;">Batas Pendaftaran: <strong>${item.deadline}</strong></p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${item.guidebook}" target="_blank" rel="noopener noreferrer" style="padding:7px 14px;background:#ffffff;color:#1e293b;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;">Panduan</a>
          <a href="${item.registerUrl}" target="_blank" rel="noopener noreferrer" style="padding:7px 14px;background:#4f46e5;color:#ffffff;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;">Daftar Lomba &rarr;</a>
        </div>
      </div>
    `
    )
    .join("");

  const loadMoreHtml =
    remaining > 0
      ? `<div style="text-align:center;margin-top:18px;">
           <button type="button" onclick="loadMorePrograms()" style="padding:11px 24px;border-radius:999px;border:1px solid #4f46e5;background:#ffffff;color:#4f46e5;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(79,70,229,0.12);">
             Muat Lebih Banyak (${remaining} lomba tersisa) &darr;
           </button>
         </div>`
      : `<p style="text-align:center;font-size:12px;color:#64748b;margin-top:16px;">Semua ${currentFilteredPrograms.length} program telah ditampilkan.</p>`;

  grid.innerHTML = cardsHtml + loadMoreHtml;
}
function selectGrade(grade) {
  selectedGrade = grade;
  document.querySelectorAll(".grade-btn").forEach((btn) => {
    const active = btn.dataset.grade === grade;
    btn.style.background = active ? "#4f46e5" : "#fff";
    btn.style.color = active ? "#fff" : "#1e293b";
    btn.style.borderColor = active ? "#4f46e5" : "#cbd5e1";
  });
}

function startAssessment() {
  if (!selectedGrade) {
    alert("Silakan pilih tingkat kelas (Kelas 10, 11, atau 12) terlebih dahulu.");
    return;
  }

  if (typeof window.getUniqueAssessmentQuestions !== "function") {
    alert("Fungsi soal di soal.js belum dimuat. Pastikan file soal.js terhubung.");
    return;
  }

  const questions = window.getUniqueAssessmentQuestions(selectedGrade);
  if (!Array.isArray(questions) || questions.length === 0) {
    alert("Soal asesmen tidak tersedia.");
    return;
  }

  currentQuestions = questions.slice(0, 30);
  currentQuestionIndex = 0;
  userAnswers = {};
  remainingSeconds = 3600;

  document.getElementById("classSelectBox")?.classList.add("hidden");
  document.getElementById("quizResultBox")?.classList.add("hidden");
  document.getElementById("quizWorkspace")?.classList.remove("hidden");

  const gradeLabel = document.getElementById("quizGradeLabel");
  if (gradeLabel) gradeLabel.textContent = `Tingkat: ${selectedGrade}`;

  renderQuestionPalette();
  renderCurrentQuestion();
  startAssessmentTimer();
}

function startAssessmentTimer() {
  clearInterval(timerInterval);
  const display = document.getElementById("timerDisplay");

  const updateClock = () => {
    const h = String(Math.floor(remainingSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(remainingSeconds % 60).padStart(2, "0");
    if (display) display.textContent = `${h}:${m}:${s}`;

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      alert("Waktu pengerjaan 1 jam telah habis! Jawaban otomatis dikumpulkan.");
      finishAssessment(true);
    }
    remainingSeconds--;
  };

  updateClock();
  timerInterval = setInterval(updateClock, 1000);
}

function renderQuestionPalette() {
  const palette = document.getElementById("questionPalette");
  if (!palette) return;

  palette.innerHTML = currentQuestions
    .map((_, idx) => {
      const answered = userAnswers[idx] !== undefined;
      const current = idx === currentQuestionIndex;
      return `<button type="button" onclick="jumpToQuestion(${idx})" style="padding:6px 0;border-radius:8px;background:${answered ? "#14b8a6" : "#fff"};color:${answered ? "#fff" : "#334155"};border:${current ? "2px solid #4f46e5" : "1px solid #cbd5e1"};font-size:12px;font-weight:700;cursor:pointer;">${idx + 1}</button>`;
    })
    .join("");
}

function jumpToQuestion(idx) {
  currentQuestionIndex = idx;
  renderCurrentQuestion();
  renderQuestionPalette();
}

function navigateQuestion(step) {
  const next = currentQuestionIndex + step;
  if (next >= 0 && next < currentQuestions.length) {
    currentQuestionIndex = next;
    renderCurrentQuestion();
    renderQuestionPalette();
  }
}

function renderCurrentQuestion() {
  const q = currentQuestions[currentQuestionIndex];
  if (!q) return;

  const total = currentQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;

  document.getElementById("answeredCounter").textContent = answeredCount;
  document.getElementById("qNumberBadge").textContent = `Soal ${currentQuestionIndex + 1} dari ${total}`;
  document.getElementById("qDomainBadge").textContent = q.domain || "Asesmen";
  document.getElementById("qText").textContent = q.question || "";

  const letters = ["A", "B", "C", "D"];
  const options = Array.isArray(q.options) ? q.options : [];

  document.getElementById("qOptions").innerHTML = options
    .map((optText, optIdx) => {
      const selected = userAnswers[currentQuestionIndex] === optIdx;
      return `
        <button type="button" onclick="selectOption(${optIdx})" style="display:block;width:100%;text-align:left;padding:10px 14px;margin-bottom:8px;border-radius:10px;border:2px solid ${selected ? "#4f46e5" : "#e2e8f0"};background:${selected ? "#eef2ff" : "#fff"};color:#1e293b;font-size:13px;cursor:pointer;">
          <strong>${letters[optIdx] || optIdx + 1}.</strong> ${optText}
        </button>
      `;
    })
    .join("");

  const prevBtn = document.getElementById("prevQBtn");
  const nextBtn = document.getElementById("nextQBtn");
  const finishBtn = document.getElementById("finishQuizBtn");
  const warning = document.getElementById("unansweredWarning");

  if (prevBtn) prevBtn.disabled = currentQuestionIndex === 0;
  if (nextBtn) nextBtn.style.display = currentQuestionIndex === total - 1 ? "none" : "inline-block";

  if (answeredCount === total) {
    finishBtn?.classList.remove("hidden");
    warning?.classList.add("hidden");
  } else {
    finishBtn?.classList.add("hidden");
    if (currentQuestionIndex === total - 1) warning?.classList.remove("hidden");
    else warning?.classList.add("hidden");
  }
}

function selectOption(optionIndex) {
  userAnswers[currentQuestionIndex] = optionIndex;
  renderCurrentQuestion();
  renderQuestionPalette();
}
async function finishAssessment(isTimeout = false) {
  const total = currentQuestions.length;
  if (!isTimeout && Object.keys(userAnswers).length < total) {
    alert("Harap jawab semua 30 soal terlebih dahulu sebelum menekan Selesai.");
    return;
  }

  clearInterval(timerInterval);

  const letters = ["A", "B", "C", "D"];
  let numScore = 0;
  let litScore = 0;
  let reviewHtml = "";

  currentQuestions.forEach((q, idx) => {
    const userIdx = userAnswers[idx];
    const isCorrect = userIdx === q.correctIndex;

    if (String(q.domain).toLowerCase().includes("numerasi")) {
      if (isCorrect) numScore++;
    } else {
      if (isCorrect) litScore++;
    }

    const userLabel = userIdx !== undefined ? `${letters[userIdx]}. ${q.options[userIdx]}` : "Tidak dijawab";
    const correctLabel = `${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`;

    reviewHtml += `
      <div style="border-bottom:1px solid #e2e8f0;padding:10px 0;font-size:12px;">
        <p style="margin:0 0 4px;"><strong>${idx + 1}. ${q.question}</strong></p>
        <p style="margin:0 0 4px;color:${isCorrect ? "#059669" : "#e11d48"};">
          Jawabanmu: <strong>${userLabel}</strong> | Kunci: <strong>${correctLabel}</strong>
        </p>
        <p style="margin:0;color:#475569;"><em>Pembahasan:</em> ${q.explanation || "-"}</p>
      </div>
    `;
  });

  const totalScore = numScore + litScore;
  let indicator = "";
  if (totalScore >= 25) {
    indicator = "Sangat Tinggi (Unggul) — Kesiapan akademik luar biasa untuk bersaing di kompetisi Nasional & Internasional.";
  } else if (totalScore >= 18) {
    indicator = "Tinggi (Kompeten) — Potensi literasi & numerasi sangat baik untuk kompetisi tingkat Provinsi & Nasional.";
  } else {
    indicator = "Cukup (Berkembang) — Terus tingkatkan latihan soal penalaran numerasi dan literasi secara berkala.";
  }

  document.getElementById("quizWorkspace")?.classList.add("hidden");
  document.getElementById("quizResultBox")?.classList.remove("hidden");
  document.getElementById("abilityIndicatorText").textContent = indicator;
  document.getElementById("numScoreText").textContent = `${numScore} / 15`;
  document.getElementById("litScoreText").textContent = `${litScore} / 15`;
  document.getElementById("inlineSolutionDrawer").innerHTML = reviewHtml;

  const targetEmail = currentUser?.email || "-";
  document.getElementById("sentEmailTarget").textContent = targetEmail;

  localStorage.setItem(
    "alentia_last_result",
    JSON.stringify({ numScore, litScore, totalScore, indicator, grade: selectedGrade })
  );

  if (currentUser?.email) {
    const sdkReady = await ensureEmailJSReady();
    if (sdkReady && window.emailjs) {
      const reviewLink = `${window.location.origin}${window.location.pathname}#pembahasan`;
      try {
        await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          to_email: currentUser.email,
          email: currentUser.email,
          to_name: currentUser.username,
          name: currentUser.username,
          subject: "Hasil & Pembahasan Asesmen Minat Bakat Alentia",
          message: `Halo ${currentUser.username},\n\nHasil Tes Minat & Bakat (${selectedGrade}):\n- Skor Numerasi: ${numScore} / 15\n- Skor Literasi: ${litScore} / 15\n- Indikator: ${indicator}\n\nBuka pembahasan soal di: ${reviewLink}`,
          link: reviewLink
        });
      } catch (err) {
        console.error("EmailJS Result Error:", err);
      }
    }
  }
}

function toggleInlineReview(event) {
  if (event) event.preventDefault();
  document.getElementById("inlineSolutionDrawer")?.classList.toggle("hidden");
}

function resetAssessmentView() {
  clearInterval(timerInterval);
  document.getElementById("quizResultBox")?.classList.add("hidden");
  document.getElementById("quizWorkspace")?.classList.add("hidden");
  document.getElementById("classSelectBox")?.classList.remove("hidden");
}

function toggleAIChat() {
  fixAIChatPosition();
  const chatWin = document.getElementById("aiChatWindow");
  if (!chatWin) return;
  chatWin.classList.toggle("hidden");
  if (!chatWin.classList.contains("hidden")) {
    document.getElementById("aiInput")?.focus();
  }
}

function sendAIMessage(event) {
  event.preventDefault();
  const input = document.getElementById("aiInput");
  const messages = document.getElementById("aiMessages");
  if (!input || !messages) return;

  const userText = input.value.trim();
  if (!userText) return;

  messages.innerHTML += `
    <div style="background:#4f46e5;color:#fff;padding:8px 12px;border-radius:12px 12px 2px 12px;margin-bottom:8px;margin-left:28px;text-align:right;line-height:1.4;">
      ${userText}
    </div>
  `;
  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  const reply = generateMentorReply(userText);
  setTimeout(() => {
    messages.innerHTML += `
      <div style="background:#fff;color:#1e293b;padding:10px 12px;border-radius:12px 12px 12px 2px;margin-bottom:8px;margin-right:24px;border:1px solid #e2e8f0;line-height:1.45;">
        <strong>Alentia AI:</strong> ${reply}
      </div>
    `;
    messages.scrollTop = messages.scrollHeight;
  }, 250);
}

function generateMentorReply(promptText) {
  const q = promptText.toLowerCase();
  const last = JSON.parse(localStorage.getItem("alentia_last_result") || "null");

  if (q.includes("rekomendasi") || q.includes("hasil") || q.includes("skor") || q.includes("cocok") || q.includes("bakat")) {
    if (!last) {
      return "Kamu belum menyelesaikan Tes Minat & Bakat. Yuk kerjakan 30 soalnya dulu agar aku bisa menganalisis potensi Numerasi dan Literasimu!";
    }
    if (last.numScore > last.litScore) {
      return `Skor Numerasimu (${last.numScore}/15) lebih unggul dibanding Literasi (${last.litScore}/15). Kamu sangat cocok mengikuti lomba kategori <strong>Matematika</strong>, <strong>Sains dan Teknologi</strong>, <strong>Coding dan Pemrograman</strong>, atau <strong>Bisnis dan Kewirausahaan</strong>.`;
    }
    if (last.litScore > last.numScore) {
      return `Skor Literasimu (${last.litScore}/15) lebih unggul dibanding Numerasi (${last.numScore}/15). Kamu berpotensi besar di kategori <strong>Karya Tulis Ilmiah</strong>, <strong>Debat dan Public Speaking</strong>, <strong>Bahasa dan Sastra</strong>, atau <strong>Lingkungan dan Sosial</strong>.`;
    }
    return `Skor Numerasi (${last.numScore}/15) dan Literasimu (${last.litScore}/15) sangat seimbang! Kamu cocok mengikuti kompetisi riset multidisiplin seperti <strong>Inovasi dan Penelitian</strong> atau <strong>Akademik</strong>.`;
  }

  if (q.includes("lomba") || q.includes("program") || q.includes("daftar")) {
    return "Klik tombol <strong>Cari Program/Perlombaan</strong>, pilih salah satu dari 15 bidang kategori dan skala lomba (Kota/Kabupaten hingga Internasional), lalu klik tombol <strong>Panduan</strong> atau <strong>Daftar Lomba</strong>.";
  }

  if (q.includes("tips") || q.includes("juara") || q.includes("menang")) {
    return "Tips juara untuk pelajar SMA/SMK: (1) Unduh dan pelajari <em>Guidebook</em> lomba agar sesuai kriteria juri, (2) Susun jadwal latihan bersama pembimbing minimal 3 minggu sebelum deadline, dan (3) Perkuat data serta argumen saat presentasi.";
  }

  return "Halo! Saya siap membantu memberikan rekomendasi lomba dari 15 bidang tersedia, tips persiapan kompetisi, maupun analisis hasil tes minat bakatmu. Apa yang ingin kamu tanyakan?";
}
