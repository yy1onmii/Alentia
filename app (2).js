const EMAILJS_PUBLIC_KEY = "zTHQkpulTG2j8sVW";
const EMAILJS_SERVICE_ID = "service_0m2c3im";
const EMAILJS_TEMPLATE_ID = "template_vhtzohi";

(function initEmailJS() {
  if (window.emailjs) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  } else {
    const s = document.createElement("script");
    s.src = "https://jsdelivr.net";
    s.onload = () => {
      if (window.emailjs) emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    };
    document.head.appendChild(s);
  }
})();

let currentUser = JSON.parse(localStorage.getItem("alentia_current_user") || "null");
let usersDB = JSON.parse(localStorage.getItem("alentia_users") || "[]");

let activeCategory = "ALL";
let activeScale = "";

let selectedGrade = "";
let activeQuestions = [];
let currentQuestionIdx = 0;
let userAnswers = {};
let timerInterval = null;
let secondsLeft = 3600;

const CLUSTER_CATEGORIES = {
  ALL: [
    "Matematika", "Sains & IPA", "Informatika & Coding", "Robotika & Teknik",
    "Bahasa Indonesia", "Bahasa Inggris", "Karya Tulis Ilmiah", "Debat & Pidato",
    "IPS & Kebumian", "Desain Grafis", "Fotografi & Video", "Seni Musik & Tari",
    "Kewirausahaan", "Olahraga", "Esports"
  ],
  STEM: ["Matematika", "Sains & IPA", "Informatika & Coding", "Robotika & Teknik"],
  HUMANIORA: ["Bahasa Indonesia", "Bahasa Inggris", "Karya Tulis Ilmiah", "Debat & Pidato", "IPS & Kebumian"],
  KREATIF: ["Desain Grafis", "Fotografi & Video", "Seni Musik & Tari"],
  BISNIS_FISIK: ["Kewirausahaan", "Olahraga", "Esports"]
};

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector("#loginView form");
  if (loginForm && !document.getElementById("loginIdentifier")) {
    const inp = document.createElement("input");
    inp.id = "loginIdentifier";
    inp.type = "text";
    inp.required = true;
    inp.placeholder = "Email atau Username";
    loginForm.insertBefore(inp, loginForm.firstChild);
  }

  renderCategoryButtons();
  initLumenCanvas();
  handleResetLinkToken();

  if (currentUser) {
    goToPage2(currentUser);
  }
});
function openAuthModal(view) {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  switchAuthTab(view);
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.add("hidden");
}

function switchAuthTab(view) {
  ["registerView", "loginView", "forgotView"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  const activeEl = document.getElementById(view + "View");
  if (activeEl) activeEl.classList.remove("hidden");
}

function checkPasswordStrength(val) {
  const msg = document.getElementById("passStrengthMsg");
  if (!msg) return true;

  const strong =
    val.length >= 8 &&
    /[A-Z]/.test(val) &&
    /[a-z]/.test(val) &&
    /[0-9]/.test(val) &&
    /[^A-Za-z0-9]/.test(val);

  if (strong) {
    msg.textContent = "Password kuat dan aman.";
    msg.style.color = "#059669";
    return true;
  } else if (val.length >= 8) {
    msg.textContent = "Cukup kuat. Tambahkan huruf besar, angka, dan simbol.";
    msg.style.color = "#d97706";
    return true;
  } else {
    msg.textContent = "Gunakan huruf besar, kecil, angka, dan simbol (Min. 8 karakter).";
    msg.style.color = "#e11d48";
    return false;
  }
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;

  if (password.length < 8) {
    alert("Password minimal 8 karakter.");
    return;
  }

  const exists = usersDB.some(
    (u) => u.email.toLowerCase() === email || u.username.toLowerCase() === username.toLowerCase()
  );
  if (exists) {
    alert("Email atau Username sudah terdaftar. Silakan Login.");
    switchAuthTab("login");
    return;
  }

  const newUser = { email, username, password };
  usersDB.push(newUser);
  localStorage.setItem("alentia_users", JSON.stringify(usersDB));

  currentUser = newUser;
  localStorage.setItem("alentia_current_user", JSON.stringify(newUser));
  closeAuthModal();
  goToPage2(newUser);
}

function handleLogin(e) {
  e.preventDefault();
  const idInput = document.getElementById("loginIdentifier");
  const identifier = (idInput ? idInput.value : "").trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const found = usersDB.find(
    (u) =>
      (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier) &&
      u.password === password
  );

  if (!found) {
    alert("Email/Username atau Password tidak cocok!");
    return;
  }

  currentUser = found;
  localStorage.setItem("alentia_current_user", JSON.stringify(found));
  closeAuthModal();
  goToPage2(found);
}

function handleGoogleAuth() {
  const emailPrompt = prompt("Masukkan email Google (@gmail.com) kamu:");
  if (!emailPrompt) return;

  const email = emailPrompt.trim().toLowerCase();
  if (!email.includes("@")) {
    alert("Alamat email tidak valid.");
    return;
  }

  let user = usersDB.find((u) => u.email.toLowerCase() === email);
  if (!user) {
    user = { email, username: email.split("@")[0], password: "", google: true };
    usersDB.push(user);
    localStorage.setItem("alentia_users", JSON.stringify(usersDB));
  }

  currentUser = user;
  localStorage.setItem("alentia_current_user", JSON.stringify(user));
  closeAuthModal();
  goToPage2(user);
}

async function handleForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
  const feedback = document.getElementById("forgotFeedback");

  const user = usersDB.find((u) => u.email.toLowerCase() === email);
  feedback.classList.remove("hidden");

  if (!user) {
    feedback.style.background = "#fff1f2";
    feedback.style.color = "#be123c";
    feedback.textContent = "Email tidak ditemukan dalam sistem.";
    return;
  }

  const token = btoa(JSON.stringify({ email: user.email, exp: Date.now() + 3600000 }));
  const resetLink = `${window.location.origin}${window.location.pathname}?reset_token=${encodeURIComponent(token)}`;

  feedback.style.background = "#eff6ff";
  feedback.style.color = "#1d4ed8";
  feedback.textContent = "Mengirim tautan reset password ke email...";

  if (!window.emailjs) {
    feedback.style.background = "#fff1f2";
    feedback.style.color = "#be123c";
    feedback.textContent = "Layanan EmailJS belum termuat. Periksa koneksi internet.";
    return;
  }

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: user.email,
      email: user.email,
      to_name: user.username,
      name: user.username,
      subject: "Reset Password Akun Alentia",
      message: `Klik tautan berikut untuk mengatur ulang password akun Alentia Anda:\n${resetLink}`,
      link: resetLink
    });

    feedback.style.background = "#f0fdfa";
    feedback.style.color = "#0f766e";
    feedback.textContent = `Tautan reset password telah dikirim ke ${user.email}. Cek inbox atau folder spam.`;
  } catch (err) {
    console.error("EmailJS Error:", err);
    feedback.style.background = "#fff1f2";
    feedback.style.color = "#be123c";
    feedback.textContent = "Gagal mengirim email reset. Periksa konfigurasi EmailJS.";
  }
}

function handleResetLinkToken() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("reset_token");
  if (!token) return;

  try {
    const parsed = JSON.parse(atob(decodeURIComponent(token)));
    if (Date.now() > parsed.exp) {
      alert("Tautan reset password sudah kedaluwarsa.");
      return;
    }

    const newPass = prompt(`Masukkan password baru untuk ${parsed.email} (minimal 8 karakter):`);
    if (newPass && newPass.length >= 8) {
      const idx = usersDB.findIndex((u) => u.email.toLowerCase() === parsed.email.toLowerCase());
      if (idx !== -1) {
        usersDB[idx].password = newPass;
        localStorage.setItem("alentia_users", JSON.stringify(usersDB));
        alert("Password berhasil diubah! Silakan login.");
        window.history.replaceState({}, document.title, window.location.pathname);
        openAuthModal("login");
      }
    }
  } catch (err) {
    console.error("Invalid reset token:", err);
  }
}

function goToPage2(user) {
  document.getElementById("page1")?.classList.add("hidden");
  document.getElementById("page2")?.classList.remove("hidden");

  const header = document.getElementById("brandHeader");
  if (header) {
    header.classList.remove("brand-center");
    header.classList.add("brand-top");
  }

  const badge = document.getElementById("userBadge");
  if (badge) badge.textContent = `Halo, ${user.username}!`;

  initLumenCanvas();
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("alentia_current_user");
  clearInterval(timerInterval);

  document.getElementById("page2")?.classList.add("hidden");
  document.getElementById("page1")?.classList.remove("hidden");

  const header = document.getElementById("brandHeader");
  if (header) {
    header.classList.remove("brand-top");
    header.classList.add("brand-center");
  }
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
}
function initLumenCanvas() {
  const canvas = document.getElementById("lumenCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const img = new Image();
  img.src = "lumen.png";
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    } catch (e) {}
  };
}

function getLombaSource() {
  if (typeof dataLomba !== "undefined") return dataLomba;
  if (typeof lombaData !== "undefined") return lombaData;
  if (typeof lombaList !== "undefined") return lombaList;
  if (typeof LOMBA_DATA !== "undefined") return LOMBA_DATA;
  if (typeof lomba !== "undefined") return lomba;
  return [];
}

function renderCategoryButtons() {
  const cluster = document.getElementById("clusterFilter")?.value || "ALL";
  const container = document.getElementById("categoryButtons");
  if (!container) return;

  activeCategory = "ALL";
  const list = CLUSTER_CATEGORIES[cluster] || CLUSTER_CATEGORIES.ALL;

  container.innerHTML =
    `<button type="button" onclick="selectCategory('ALL')" data-cat="ALL" class="cat-btn" style="margin:3px;padding:6px 12px;border-radius:999px;border:1px solid #4f46e5;background:#4f46e5;color:#fff;font-size:12px;cursor:pointer;">Semua</button>` +
    list
      .map(
        (cat) =>
          `<button type="button" onclick="selectCategory('${cat}')" data-cat="${cat}" class="cat-btn" style="margin:3px;padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;cursor:pointer;">${cat}</button>`
      )
      .join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.style.background = active ? "#4f46e5" : "#fff";
    btn.style.color = active ? "#fff" : "#334155";
    btn.style.borderColor = active ? "#4f46e5" : "#cbd5e1";
  });
}

function selectScale(scale) {
  activeScale = activeScale === scale ? "" : scale;
  document.querySelectorAll(".scale-btn").forEach((btn) => {
    const active = btn.dataset.scale === activeScale;
    btn.style.background = active ? "#0d9488" : "#fff";
    btn.style.color = active ? "#fff" : "#334155";
    btn.style.borderColor = active ? "#0d9488" : "#cbd5e1";
  });
}

function executeProgramSearch() {
  const source = getLombaSource();
  const cluster = document.getElementById("clusterFilter")?.value || "ALL";
  const dateFilter = document.getElementById("searchDate")?.value || "";

  const resContainer = document.getElementById("programResultsContainer");
  const titleEl = document.getElementById("resultSummaryTitle");
  const countEl = document.getElementById("resultCountBadge");
  const grid = document.getElementById("programCardsGrid");

  const clusterCats = (CLUSTER_CATEGORIES[cluster] || []).map((c) => c.toLowerCase());

  const results = source.filter((item) => {
    const cat = String(item.kategori || item.category || item.bidang || "").toLowerCase();
    const scale = String(item.skala || item.tingkat || item.scale || "").toLowerCase();
    const deadline = String(item.deadline || item.tanggal || item.batas_waktu || "");

    const matchCluster =
      cluster === "ALL" || clusterCats.some((c) => cat.includes(c) || c.includes(cat));
    const matchCat =
      activeCategory === "ALL" ||
      cat.includes(activeCategory.toLowerCase()) ||
      activeCategory.toLowerCase().includes(cat);
    const matchScale = !activeScale || scale.includes(activeScale.toLowerCase());
    const matchDate = !dateFilter || !deadline || deadline >= dateFilter;

    return matchCluster && matchCat && matchScale && matchDate;
  });

  resContainer?.classList.remove("hidden");
  if (titleEl) {
    titleEl.textContent = `Program & Perlombaan (${activeCategory === "ALL" ? "Semua Bidang" : activeCategory}${activeScale ? " • " + activeScale : ""})`;
  }
  if (countEl) countEl.textContent = `${results.length} Kompetisi Tersedia`;

  if (!grid) return;
  if (results.length === 0) {
    grid.innerHTML = `<p style="padding:14px;background:#f8fafc;border-radius:12px;color:#475569;margin-top:10px;">Tidak ada perlombaan yang cocok dengan filter pilihanmu.</p>`;
    return;
  }

  grid.innerHTML = results
    .map((item) => {
      const nama = item.nama || item.judul || item.title || "Kompetisi Pelajar";
      const kategori = item.kategori || item.category || item.bidang || "Umum";
      const skala = item.skala || item.tingkat || item.scale || "Nasional";
      const penyelenggara = item.penyelenggara || item.organizer || "-";
      const deadline = item.deadline || item.tanggal || item.batas_waktu || "-";
      const deskripsi = item.deskripsi || item.description || "";
      const link = item.link || item.url || "#";

      return `
        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;margin-top:12px;">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span style="background:#eef2ff;color:#4338ca;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;">${kategori}</span>
            <span style="background:#f0fdfa;color:#0f766e;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;">${skala}</span>
          </div>
          <h4 style="margin:4px 0 6px;font-size:15px;color:#1e293b;">${nama}</h4>
          <p style="font-size:12px;color:#64748b;margin:0 0 6px;">Penyelenggara: <strong>${penyelenggara}</strong> • Deadline: <strong>${deadline}</strong></p>
          ${deskripsi ? `<p style="font-size:12px;color:#475569;margin:0 0 10px;">${deskripsi}</p>` : ""}
          ${link !== "#" ? `<a href="${link}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#4f46e5;color:#fff;border-radius:8px;font-size:12px;font-weight:700;text-decoration:none;">Info & Pendaftaran &rarr;</a>` : ""}
        </div>
      `;
    })
    .join("");
}
function getSoalSource() {
  if (typeof bankSoal !== "undefined") return bankSoal;
  if (typeof soalData !== "undefined") return soalData;
  if (typeof soalList !== "undefined") return soalList;
  if (typeof SOAL_DATA !== "undefined") return SOAL_DATA;
  if (typeof soal !== "undefined") return soal;
  return [];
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

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startAssessment() {
  if (!selectedGrade) {
    alert("Pilih tingkat kelas terlebih dahulu (Kelas 10, 11, atau 12).");
    return;
  }

  const raw = getSoalSource();
  if (!raw.length) {
    alert("Bank soal di soal.js belum tersedia.");
    return;
  }

  const byGrade = raw.filter((q) => {
    const k = String(q.kelas || q.grade || "").toLowerCase();
    return !k || k.includes(selectedGrade.toLowerCase()) || selectedGrade.toLowerCase().includes(k);
  });
  const pool = byGrade.length >= 30 ? byGrade : raw;

  const uniqueMap = new Map();
  pool.forEach((q, idx) => {
    const key = q.pertanyaan || q.soal || q.question || idx;
    if (!uniqueMap.has(key)) uniqueMap.set(key, q);
  });
  const unique = Array.from(uniqueMap.values());

  const numerasi = shuffleList(
    unique.filter((q) => {
      const d = String(q.domain || q.kategori || q.tipe || "").toLowerCase();
      return d.includes("numerasi") || d.includes("matematika");
    })
  );
  const literasi = shuffleList(
    unique.filter((q) => {
      const d = String(q.domain || q.kategori || q.tipe || "").toLowerCase();
      return d.includes("literasi") || d.includes("bahasa");
    })
  );

  let picked = [...numerasi.slice(0, 15), ...literasi.slice(0, 15)];
  if (picked.length < 30) {
    const used = new Set(picked);
    const rest = shuffleList(unique.filter((q) => !used.has(q)));
    picked = [...picked, ...rest.slice(0, 30 - picked.length)];
  }

  activeQuestions = shuffleList(picked).slice(0, 30);
  currentQuestionIdx = 0;
  userAnswers = {};
  secondsLeft = 3600;

  document.getElementById("classSelectBox")?.classList.add("hidden");
  document.getElementById("quizResultBox")?.classList.add("hidden");
  document.getElementById("quizWorkspace")?.classList.remove("hidden");

  const gradeLabel = document.getElementById("quizGradeLabel");
  if (gradeLabel) gradeLabel.textContent = `Tingkat: ${selectedGrade}`;

  renderPalette();
  renderCurrentQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  const display = document.getElementById("timerDisplay");

  const update = () => {
    const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
    const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
    const s = String(secondsLeft % 60).padStart(2, "0");
    if (display) display.textContent = `${h}:${m}:${s}`;

    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      alert("Waktu habis! Jawaban otomatis dikumpulkan.");
      finishAssessment(true);
    }
    secondsLeft--;
  };

  update();
  timerInterval = setInterval(update, 1000);
}
function renderPalette() {
  const palette = document.getElementById("questionPalette");
  if (!palette) return;

  palette.innerHTML = activeQuestions
    .map((_, idx) => {
      const answered = userAnswers[idx] !== undefined;
      const current = idx === currentQuestionIdx;
      return `<button type="button" onclick="goToQuestion(${idx})" style="padding:6px 0;border-radius:8px;background:${answered ? "#14b8a6" : "#fff"};color:${answered ? "#fff" : "#334155"};border:${current ? "2px solid #4f46e5" : "1px solid #cbd5e1"};font-size:12px;font-weight:700;cursor:pointer;">${idx + 1}</button>`;
    })
    .join("");
}

function goToQuestion(idx) {
  currentQuestionIdx = idx;
  renderCurrentQuestion();
  renderPalette();
}

function navigateQuestion(dir) {
  const next = currentQuestionIdx + dir;
  if (next >= 0 && next < activeQuestions.length) {
    currentQuestionIdx = next;
    renderCurrentQuestion();
    renderPalette();
  }
}

function renderCurrentQuestion() {
  const q = activeQuestions[currentQuestionIdx];
  if (!q) return;

  const total = activeQuestions.length;
  const answeredCount = Object.keys(userAnswers).length;

  document.getElementById("answeredCounter").textContent = answeredCount;
  document.getElementById("qNumberBadge").textContent = `Soal ${currentQuestionIdx + 1} dari ${total}`;
  document.getElementById("qDomainBadge").textContent = q.domain || q.kategori || q.tipe || "Umum";
  document.getElementById("qText").textContent = q.pertanyaan || q.soal || q.question || "";

  const rawOpts = q.pilihan || q.opsi || q.options || [];
  const letters = ["A", "B", "C", "D", "E"];
  const entries = Array.isArray(rawOpts)
    ? rawOpts.map((t, i) => [letters[i], t])
    : Object.entries(rawOpts);

  document.getElementById("qOptions").innerHTML = entries
    .map(([key, text]) => {
      const selected = userAnswers[currentQuestionIdx] === key;
      return `
        <button type="button" onclick="chooseOption('${key}')" style="display:block;width:100%;text-align:left;padding:10px 14px;margin-bottom:8px;border-radius:10px;border:2px solid ${selected ? "#4f46e5" : "#e2e8f0"};background:${selected ? "#eef2ff" : "#fff"};font-size:13px;cursor:pointer;">
          <strong>${key}.</strong> ${text}
        </button>
      `;
    })
    .join("");

  const prevBtn = document.getElementById("prevQBtn");
  const nextBtn = document.getElementById("nextQBtn");
  const finishBtn = document.getElementById("finishQuizBtn");
  const warning = document.getElementById("unansweredWarning");

  if (prevBtn) prevBtn.disabled = currentQuestionIdx === 0;
  if (nextBtn) nextBtn.style.display = currentQuestionIdx === total - 1 ? "none" : "inline-block";

  if (answeredCount === total) {
    finishBtn?.classList.remove("hidden");
    warning?.classList.add("hidden");
  } else {
    finishBtn?.classList.add("hidden");
    if (currentQuestionIdx === total - 1) warning?.classList.remove("hidden");
    else warning?.classList.add("hidden");
  }
}

function chooseOption(key) {
  userAnswers[currentQuestionIdx] = key;
  renderCurrentQuestion();
  renderPalette();
}

async function finishAssessment(auto = false) {
  const total = activeQuestions.length;
  if (!auto && Object.keys(userAnswers).length < total) {
    alert("Jawab semua 30 soal sebelum menyelesaikan tes.");
    return;
  }

  clearInterval(timerInterval);

  let numScore = 0;
  let litScore = 0;
  let reviewList = "";

  activeQuestions.forEach((q, idx) => {
    const dom = String(q.domain || q.kategori || q.tipe || "").toLowerCase();
    const key = String(q.jawaban || q.kunci || q.answer || "").trim().toUpperCase();
    const ans = String(userAnswers[idx] || "-").trim().toUpperCase();
    const ok = ans === key;

    if (dom.includes("numerasi") || dom.includes("matematika")) {
      if (ok) numScore++;
    } else {
      if (ok) litScore++;
    }

    const pembahasan = q.pembahasan || q.explanation || `Kunci jawaban: ${key}.`;
    reviewList += `
      <div style="border-bottom:1px solid #e2e8f0;padding:10px 0;font-size:12px;">
        <p style="margin:0 0 4px;"><strong>${idx + 1}. ${q.pertanyaan || q.soal || q.question}</strong></p>
        <p style="margin:0 0 4px;color:${ok ? "#059669" : "#e11d48"};">Jawabanmu: <strong>${ans}</strong> | Kunci: <strong>${key}</strong></p>
        <p style="margin:0;color:#475569;">${pembahasan}</p>
      </div>
    `;
  });

  const totalScore = numScore + litScore;
  let indicator = "";
  if (totalScore >= 25) {
    indicator = "Sangat Tinggi (Unggul) — Potensi akademik sangat kuat untuk kompetisi Nasional & Internasional.";
  } else if (totalScore >= 18) {
    indicator = "Tinggi (Kompeten) — Siap bersaing di kompetisi tingkat Provinsi & Nasional.";
  } else {
    indicator = "Cukup (Berkembang) — Terus tingkatkan latihan literasi & numerasi secara berkala.";
  }

  document.getElementById("quizWorkspace")?.classList.add("hidden");
  document.getElementById("quizResultBox")?.classList.remove("hidden");
  document.getElementById("abilityIndicatorText").textContent = indicator;
  document.getElementById("numScoreText").textContent = `${numScore} / 15`;
  document.getElementById("litScoreText").textContent = `${litScore} / 15`;
  document.getElementById("inlineSolutionDrawer").innerHTML = reviewList;

  const targetEmail = currentUser?.email || "-";
  document.getElementById("sentEmailTarget").textContent = targetEmail;

  localStorage.setItem("alentia_last_result", JSON.stringify({ numScore, litScore, totalScore, indicator }));

  if (currentUser?.email && window.emailjs) {
    const linkPembahasan = `${window.location.origin}${window.location.pathname}#pembahasan`;
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: currentUser.email,
        email: currentUser.email,
        to_name: currentUser.username,
        name: currentUser.username,
        subject: "Hasil & Pembahasan Tes Minat Bakat Alentia",
        message: `Halo ${currentUser.username},\n\nSkor Numerasi: ${numScore}/15\nSkor Literasi: ${litScore}/15\nIndikator: ${indicator}\n\nLihat pembahasan: ${linkPembahasan}`,
        link: linkPembahasan
      });
    } catch (err) {
      console.error("EmailJS Result Error:", err);
    }
  }
}

function toggleInlineReview(e) {
  if (e) e.preventDefault();
  document.getElementById("inlineSolutionDrawer")?.classList.toggle("hidden");
}

function resetAssessmentView() {
  clearInterval(timerInterval);
  document.getElementById("quizResultBox")?.classList.add("hidden");
  document.getElementById("quizWorkspace")?.classList.add("hidden");
  document.getElementById("classSelectBox")?.classList.remove("hidden");
}
function toggleAIChat() {
  document.getElementById("aiChatWindow")?.classList.toggle("hidden");
}

function sendAIMessage(e) {
  e.preventDefault();
  const input = document.getElementById("aiInput");
  const box = document.getElementById("aiMessages");
  if (!input || !box) return;

  const text = input.value.trim();
  if (!text) return;

  box.innerHTML += `<div style="background:#4f46e5;color:#fff;padding:8px 12px;border-radius:12px;margin-bottom:8px;margin-left:24px;text-align:right;">${text}</div>`;
  input.value = "";
  box.scrollTop = box.scrollHeight;

  const reply = getAIReply(text);
  setTimeout(() => {
    box.innerHTML += `<div style="background:#fff;padding:10px;border-radius:12px;margin-bottom:8px;margin-right:20px;border:1px solid #e2e8f0;"><strong>Alentia AI:</strong> ${reply}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 250);
}

function getAIReply(msg) {
  const q = msg.toLowerCase();
  const last = JSON.parse(localStorage.getItem("alentia_last_result") || "null");

  if (q.includes("rekomendasi") || q.includes("skor") || q.includes("hasil") || q.includes("minat")) {
    if (!last) {
      return "Kamu belum mengerjakan Tes Minat & Bakat. Silakan selesaikan 30 soalnya terlebih dahulu agar aku bisa menganalisis potensi Numerasi dan Literasimu!";
    }
    if (last.numScore > last.litScore) {
      return `Skor Numerasimu (${last.numScore}/15) lebih tinggi dari Literasi (${last.litScore}/15). Kamu sangat cocok mengikuti Olimpiade Sains/Matematika, Informatika/Coding, Robotika, atau Business Plan (analisis keuangan).`;
    }
    if (last.litScore > last.numScore) {
      return `Skor Literasimu (${last.litScore}/15) lebih tinggi dari Numerasi (${last.numScore}/15). Lomba Karya Tulis Ilmiah (LKTI), Debat Bahasa Indonesia/Inggris, Esai, atau Storytelling sangat sesuai dengan potensimu!`;
    }
    return `Skor Numerasi (${last.numScore}/15) dan Literasimu (${last.litScore}/15) seimbang! Kamu cocok mengikuti lomba riset multidisiplin seperti LKTI berbasis data atau Business Case Competition.`;
  }

  if (q.includes("lomba") || q.includes("cari") || q.includes("daftar")) {
    return "Klik tombol 'Cari Program/Perlombaan' di dashboard, lalu pilih bidang dari 15 kategori dan skala kompetisi (Kota/Kabupaten hingga Internasional) untuk menemukan lomba yang sesuai.";
  }

  return "Saya siap membantu seputar rekomendasi lomba, persiapan kompetisi pelajar SMA/SMK, maupun analisis hasil tes minat bakatmu. Silakan tanyakan apa saja!";
}
