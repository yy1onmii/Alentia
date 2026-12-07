const EMAILJS_PUBLIC_KEY = "zTHQkpulTG2j8sVWl";
const EMAILJS_SERVICE_ID = "service_0m2c3im";
const EMAILJS_TEMPLATE_ID = "template_vhtzohi";

let currentUser = null;

function ensureEmailJSLoaded() {
  return new Promise(function(resolve, reject) {
    if (window.emailjs) {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      return resolve(window.emailjs);
    }
    var script = document.createElement("script");
    script.src = "https://jsdelivr.net";
    script.onload = function() {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      resolve(window.emailjs);
    };
    script.onerror = function() {
      reject("Gagal memuat pustaka EmailJS dari internet.");
    };
    document.head.appendChild(script);
  });
}

function sendRealEmail(targetEmail, linkText) {
  return ensureEmailJSLoaded().then(function(ejs) {
    return ejs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      email: targetEmail,
      to_email: targetEmail,
      link: linkText
    });
  });
}

function initMascotWithoutBackground() {
  const canvas = document.getElementById("lumenCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const img = new Image();
  img.crossOrigin = "Anonymous";
  img.src = "lumen.png";
  img.onload = function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] > 240 && d[i + 1] > 240 && d[i + 2] > 240) d[i + 3] = 0;
    }
    ctx.putImageData(imgData, 0, 0);
  };
}
function openAuthModal(tab) {
  const modal = document.getElementById("authModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  switchAuthTab(tab);
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function switchAuthTab(tab) {
  document.getElementById("registerView").classList.add("hidden");
  document.getElementById("loginView").classList.add("hidden");
  document.getElementById("forgotView").classList.add("hidden");
  document.getElementById("forgotFeedback").classList.add("hidden");
  document.getElementById(tab + "View").classList.remove("hidden");
}

function checkPasswordStrength(pwd) {
  const msg = document.getElementById("passStrengthMsg");
  const ok = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(pwd);
  msg.textContent = ok ? "Password kuat!" : "Min. 8 karakter (huruf besar, kecil, angka, simbol).";
  msg.style.color = ok ? "#059669" : "#e11d48";
  return ok;
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;
  if (!checkPasswordStrength(password)) return alert("Gunakan password yang kuat!");

  const users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  if (users.some(u => u.email === email || u.username.toLowerCase() === username.toLowerCase())) {
    alert("Email atau username sudah terdaftar, silakan login.");
    return switchAuthTab("login");
  }
  const user = { email, username, password };
  users.push(user);
  localStorage.setItem("alentia_users", JSON.stringify(users));
  alert("Pendaftaran berhasil! Selamat datang, " + username);
  completeLogin(user);
}

function handleLogin(e) {
  e.preventDefault();
  const id = document.getElementById("loginIdentity").value.trim().toLowerCase();
  const pw = document.getElementById("loginPassword").value;
  const users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  const found = users.find(u => (u.email.toLowerCase() === id || u.username.toLowerCase() === id) && u.password === pw);

  if (!found) {
    return alert("Akun belum ditemukan atau password salah. Silakan Daftar terlebih dahulu.");
  }
  completeLogin(found);
}

function handleGoogleAuth() {
  const email = prompt("Masukkan email Akun Google Anda:", "pelajar.indonesia@gmail.com");
  if (email && email.includes("@")) {
    const cleanEmail = email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
    let user = users.find(u => u.email === cleanEmail);
    if (!user) {
      user = { username: cleanEmail.split("@")[0], email: cleanEmail, password: "GoogleAuthUser#1" };
      users.push(user);
      localStorage.setItem("alentia_users", JSON.stringify(users));
    }
    completeLogin(user);
  }
}

function handleForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
  const fb = document.getElementById("forgotFeedback");
  const users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  const found = users.find(u => u.email === email);

  if (!found) {
    fb.textContent = "Email " + email + " belum terdaftar di sistem.";
    fb.classList.remove("hidden");
    return;
  }

  fb.textContent = "Mengirim tautan reset password ke " + email + "...";
  fb.classList.remove("hidden");

  const resetUrl = window.location.origin + window.location.pathname + "?reset=" + encodeURIComponent(email);
  sendRealEmail(email, resetUrl)
    .then(() => {
      fb.textContent = "Tautan reset password berhasil terkirim ke " + email + "! Cek kotak masuk atau folder Spam Gmail Anda.";
    })
    .catch((err) => {
      fb.textContent = "Gagal mengirim email: " + JSON.stringify(err);
    });
}

function completeLogin(user) {
  currentUser = user;
  localStorage.setItem("alentia_active_session", JSON.stringify(user));
  closeAuthModal();
  document.getElementById("userBadge").textContent = "Halo, " + user.username;
  const brand = document.getElementById("brandHeader");
  brand.classList.remove("brand-center");
  brand.classList.add("brand-top-left");
  document.getElementById("page1").classList.add("hidden");
  document.getElementById("page2").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("alentia_active_session");
  const brand = document.getElementById("brandHeader");
  brand.classList.remove("brand-top-left");
  brand.classList.add("brand-center");
  document.getElementById("page2").classList.add("hidden");
  document.getElementById("page1").classList.remove("hidden");
}

function showFeatureSection(id) {
  document.getElementById("programSection").classList.add("hidden");
  document.getElementById("tesSection").classList.add("hidden");
  const el = document.getElementById(id);
  el.classList.remove("hidden");
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
const CATEGORIES = [
  { name: "Akademik", cluster: "HUMANIORA" },
  { name: "Sains dan Teknologi", cluster: "STEM" },
  { name: "Matematika", cluster: "STEM" },
  { name: "Bahasa dan Sastra", cluster: "HUMANIORA" },
  { name: "Seni dan Desain", cluster: "KREATIF" },
  { name: "Olahraga", cluster: "BISNIS_FISIK" },
  { name: "Debat dan Public Speaking", cluster: "HUMANIORA" },
  { name: "Karya Tulis Ilmiah", cluster: "STEM" },
  { name: "Bisnis dan Kewirausahaan", cluster: "BISNIS_FISIK" },
  { name: "Coding dan Pemrograman", cluster: "STEM" },
  { name: "Fotografi dan Videografi", cluster: "KREATIF" },
  { name: "Lingkungan dan Sosial", cluster: "HUMANIORA" },
  { name: "Inovasi dan Penelitian", cluster: "STEM" },
  { name: "Keagamaan", cluster: "HUMANIORA" },
  { name: "Esports dan Game", cluster: "BISNIS_FISIK" }
];

let selectedCategory = "Akademik";
let selectedScale = "Nasional";

function selectScale(scale) {
  selectedScale = scale;
  document.querySelectorAll(".scale-btn").forEach(function(b) {
    var active = b.dataset.scale === scale;
    b.style.background = active ? "#4f46e5" : "#ffffff";
    b.style.color = active ? "#ffffff" : "#334155";
    b.style.borderColor = active ? "#4f46e5" : "#cbd5e1";
    b.style.fontWeight = active ? "700" : "600";
  });
}

function renderCategoryButtons() {
  var cluster = document.getElementById("clusterFilter").value;
  var box = document.getElementById("categoryButtons");
  box.innerHTML = "";
  var list = cluster === "ALL" ? CATEGORIES : CATEGORIES.filter(function(c) { return c.cluster === cluster; });
  if (!list.some(function(c) { return c.name === selectedCategory; }) && list.length > 0) {
    selectedCategory = list[0].name;
  }

  list.forEach(function(c) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = c.name;
    var active = c.name === selectedCategory;
    btn.style.background = active ? "#4f46e5" : "#ffffff";
    btn.style.color = active ? "#ffffff" : "#334155";
    btn.style.border = active ? "1px solid #4f46e5" : "1px solid #cbd5e1";
    btn.style.fontWeight = active ? "700" : "500";
    btn.style.padding = "8px 14px";
    btn.style.borderRadius = "10px";
    btn.style.fontSize = "12px";
    btn.style.cursor = "pointer";
    btn.onclick = function() {
      selectedCategory = c.name;
      renderCategoryButtons();
    };
    box.appendChild(btn);
  });
}

function executeProgramSearch() {
  var dateVal = document.getElementById("searchDate").value;
  if (!dateVal) return alert("Pilih tanggal pencarian terlebih dahulu.");
  var db = window.REAL_PROGRAMS_DB || [];
  var allCat = db.filter(function(p) { return p.category === selectedCategory; });
  var sorted = allCat.filter(function(p) { return p.scale === selectedScale; })
    .concat(allCat.filter(function(p) { return p.scale !== selectedScale; }));

  document.getElementById("resultSummaryTitle").textContent = selectedCategory + " • Skala: " + selectedScale + " (" + dateVal + ")";
  document.getElementById("resultCountBadge").textContent = sorted.length + " Program Aktif";
  var grid = document.getElementById("programCardsGrid");
  grid.innerHTML = "";

  sorted.forEach(function(item) {
    var card = document.createElement("div");
    card.style.cssText = "background:#fff;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 20px rgba(0,0,0,0.05);display:flex;flex-direction:column;justify-content:space-between;";

    var banner = document.createElement("div");
    banner.style.cssText = "background:" + item.bg + ";padding:16px;min-height:110px;";
    var badge = document.createElement("span");
    badge.textContent = item.scale;
    badge.style.cssText = "background:rgba(255,255,255,0.92);padding:4px 10px;border-radius:8px;font-size:11px;font-weight:700;";
    var titleEl = document.createElement("p");
    titleEl.textContent = item.title;
    titleEl.style.cssText = "font-weight:800;font-size:14px;color:#1e293b;margin:10px 0 0;";
    banner.appendChild(badge);
    banner.appendChild(titleEl);

    var info = document.createElement("div");
    info.style.cssText = "padding:14px 16px;font-size:12px;line-height:1.6;";
    var orgP = document.createElement("p");
    orgP.textContent = "Penyelenggara: " + item.organizer;
    var deadP = document.createElement("p");
    deadP.textContent = "Deadline: " + item.deadline;
    deadP.style.color = "#e11d48";
    deadP.style.fontWeight = "700";
    info.appendChild(orgP);
    info.appendChild(deadP);

    var actions = document.createElement("div");
    actions.style.cssText = "padding:0 16px 16px;display:flex;gap:8px;";
    var linkG = document.createElement("a");
    linkG.href = item.guidebook;
    linkG.target = "_blank";
    linkG.textContent = "Guidebook";
    linkG.style.cssText = "flex:1;text-align:center;padding:8px;border-radius:10px;border:1px solid #c7d2fe;background:#eef2ff;color:#4338ca;font-weight:700;font-size:12px;text-decoration:none;";
    var linkR = document.createElement("a");
    linkR.href = item.registerUrl;
    linkR.target = "_blank";
    linkR.textContent = "Daftar";
    linkR.style.cssText = "flex:1;text-align:center;padding:8px;border-radius:10px;background:#4f46e5;color:#fff;font-weight:700;font-size:12px;text-decoration:none;";
    actions.appendChild(linkG);
    actions.appendChild(linkR);

    card.appendChild(banner);
    card.appendChild(info);
    card.appendChild(actions);
    grid.appendChild(card);
  });
  document.getElementById("programResultsContainer").classList.remove("hidden");
}
let selectedGrade = "Kelas 10";
let quizQuestions = [];
let userAnswers = {};
let currentQIndex = 0;
let timerInterval = null;
let secondsRemaining = 3600;

function selectGrade(grade) {
  selectedGrade = grade;
  document.querySelectorAll(".grade-btn").forEach(function(b) {
    var active = b.dataset.grade === grade;
    b.style.background = active ? "#4f46e5" : "#ffffff";
    b.style.color = active ? "#ffffff" : "#334155";
    b.style.borderColor = active ? "#4f46e5" : "#cbd5e1";
  });
}

function buildQuestionBank(grade) {
  var mult = grade === "Kelas 10" ? 1 : (grade === "Kelas 11" ? 2 : 3);
  var bank = [];

  for (var i = 1; i <= 15; i++) {
    var a = (i + 2) * mult;
    var b = i * 3 + 4;
    var ans = b + a * 2;
    bank.push({
      domain: "Numerasi",
      question: "[" + grade + " • Numerasi #" + i + "] Sampel awal = " + b + " unit, bertambah " + a + " unit per hari. Berapa total sampel setelah 2 hari?",
      options: [(ans - a) + " unit", ans + " unit", (ans + b) + " unit", (ans + a * 2) + " unit"],
      correctIndex: 1,
      explanation: "Total = " + b + " + (2 x " + a + ") = " + ans + " unit."
    });
    bank.push({
      domain: "Literasi",
      question: "[" + grade + " • Literasi #" + i + "] 'Inovasi pendidikan berkelanjutan membutuhkan kolaborasi aktif pelajar dan guru.' Gagasan utama kalimat tersebut adalah...",
      options: [
        "Kolaborasi pelajar dan guru kunci inovasi pendidikan berkelanjutan.",
        "Inovasi pendidikan tidak membutuhkan peran guru.",
        "Pelajar bekerja sendiri tanpa dukungan sekolah.",
        "Pendidikan berkelanjutan sulit diterapkan."
      ],
      correctIndex: 0,
      explanation: "Kalimat utama menegaskan pentingnya sinergi pelajar dan guru."
    });
  }

  for (var k = bank.length - 1; k > 0; k--) {
    var j = Math.floor(Math.random() * (k + 1));
    var tmp = bank[k];
    bank[k] = bank[j];
    bank[j] = tmp;
  }
  return bank;
}

function startAssessment() {
  quizQuestions = buildQuestionBank(selectedGrade);
  userAnswers = {};
  currentQIndex = 0;
  secondsRemaining = 3600;
  document.getElementById("classSelectBox").classList.add("hidden");
  document.getElementById("quizResultBox").classList.add("hidden");
  document.getElementById("quizWorkspace").classList.remove("hidden");
  document.getElementById("quizGradeLabel").textContent = "Asesmen " + selectedGrade;
  renderCurrentQuestion();

  clearInterval(timerInterval);
  timerInterval = setInterval(function() {
    secondsRemaining--;
    var h = String(Math.floor(secondsRemaining / 3600)).padStart(2, "0");
    var m = String(Math.floor((secondsRemaining % 3600) / 60)).padStart(2, "0");
    var s = String(secondsRemaining % 60).padStart(2, "0");
    document.getElementById("timerDisplay").textContent = h + ":" + m + ":" + s;
    if (secondsRemaining <= 0) finishAssessment(true);
  }, 1000);
}
function renderCurrentQuestion() {
  var q = quizQuestions[currentQIndex];
  document.getElementById("qNumberBadge").textContent = "Soal " + (currentQIndex + 1) + " dari 30";
  document.getElementById("qDomainBadge").textContent = q.domain;
  document.getElementById("qText").textContent = q.question;

  var optBox = document.getElementById("qOptions");
  optBox.innerHTML = "";
  var letters = ["A", "B", "C", "D"];
  q.options.forEach(function(opt, idx) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = letters[idx] + ". " + opt;
    var sel = userAnswers[currentQIndex] === idx;
    btn.style.cssText = sel
      ? "display:block;width:100%;text-align:left;padding:12px 14px;margin-bottom:8px;border-radius:12px;cursor:pointer;background:#eef2ff;border:2px solid #4f46e5;color:#312e81;font-weight:700;"
      : "display:block;width:100%;text-align:left;padding:12px 14px;margin-bottom:8px;border-radius:12px;cursor:pointer;background:#ffffff;border:1px solid #cbd5e1;color:#334155;";
    btn.onclick = function() {
      userAnswers[currentQIndex] = idx;
      renderCurrentQuestion();
    };
    optBox.appendChild(btn);
  });

  var palBox = document.getElementById("questionPalette");
  palBox.innerHTML = "";
  quizQuestions.forEach(function(_, idx) {
    var pBtn = document.createElement("button");
    pBtn.type = "button";
    pBtn.textContent = idx + 1;
    var bg = idx === currentQIndex ? "#4f46e5" : (userAnswers[idx] !== undefined ? "#ccfbf1" : "#ffffff");
    var col = idx === currentQIndex ? "#ffffff" : (userAnswers[idx] !== undefined ? "#115e59" : "#334155");
    pBtn.style.cssText = "padding:6px 0;border-radius:8px;border:1px solid #cbd5e1;font-size:11px;font-weight:700;background:" + bg + ";color:" + col + ";";
    pBtn.onclick = function() {
      currentQIndex = idx;
      renderCurrentQuestion();
    };
    palBox.appendChild(pBtn);
  });

  var count = Object.keys(userAnswers).length;
  document.getElementById("answeredCounter").textContent = count;
  document.getElementById("prevQBtn").disabled = currentQIndex === 0;
  var isLast = currentQIndex === 29;
  document.getElementById("nextQBtn").classList.toggle("hidden", isLast);
  document.getElementById("finishQuizBtn").classList.toggle("hidden", !(isLast && count === 30));
  document.getElementById("unansweredWarning").classList.toggle("hidden", !(isLast && count < 30));
}

function navigateQuestion(step) {
  currentQIndex += step;
  renderCurrentQuestion();
}

function finishAssessment(timeOut) {
  if (!timeOut && Object.keys(userAnswers).length < 30) return alert("Jawab semua 30 soal terlebih dahulu!");
  clearInterval(timerInterval);
  var num = 0, lit = 0;
  quizQuestions.forEach(function(q, i) {
    if (userAnswers[i] === q.correctIndex) {
      if (q.domain === "Numerasi") num++;
      else lit++;
    }
  });

  var msg = "Hebat! kemampuan literasimu luar biasa. Tingkatkan terus!";
  if (num === 15 && lit === 15) msg = "Hebat! Kemampuan numerasi dan literasimu luar biasa! Tingkatkan terus!";
  else if (num >= lit) msg = "Hebat! kemampuan numerasimu luar biasa. Tingkatkan terus.";

  var emailAddr = currentUser ? currentUser.email : "yy1onmii@gmail.com";
  var reviewUrl = window.location.origin + window.location.pathname + "#pembahasan-" + selectedGrade.replace(" ", "");
  sendRealEmail(emailAddr, "Skor " + selectedGrade + " (Numerasi: " + num + "/15, Literasi: " + lit + "/15) - Link Pembahasan: " + reviewUrl);

  document.getElementById("quizWorkspace").classList.add("hidden");
  document.getElementById("quizResultBox").classList.remove("hidden");
  document.getElementById("abilityIndicatorText").textContent = '"' + msg + '"';
  document.getElementById("numScoreText").textContent = num + " / 15";
  document.getElementById("litScoreText").textContent = lit + " / 15";
  document.getElementById("sentEmailTarget").textContent = emailAddr;

  var letters = ["A", "B", "C", "D"];
  var drawer = document.getElementById("inlineSolutionDrawer");
  drawer.innerHTML = "";
  quizQuestions.forEach(function(q, i) {
    var box = document.createElement("div");
    box.style.cssText = "padding:10px;background:#fff;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:8px;font-size:12px;";
    var p1 = document.createElement("p");
    p1.style.fontWeight = "700";
    p1.textContent = "Soal #" + (i + 1) + " (" + q.domain + ")";
    var p2 = document.createElement("p");
    p2.textContent = q.question;
    var p3 = document.createElement("p");
    p3.style.color = "#047857";
    p3.style.fontWeight = "700";
    p3.textContent = "Kunci: " + letters[q.correctIndex] + " — " + q.explanation;
    box.appendChild(p1);
    box.appendChild(p2);
    box.appendChild(p3);
    drawer.appendChild(box);
  });
}

function toggleInlineReview(e) {
  e.preventDefault();
  document.getElementById("inlineSolutionDrawer").classList.toggle("hidden");
}

function resetAssessmentView() {
  document.getElementById("quizResultBox").classList.add("hidden");
  document.getElementById("classSelectBox").classList.remove("hidden");
}

function toggleAIChat() {
  document.getElementById("aiChatWindow").classList.toggle("hidden");
}

function sendAIMessage(e) {
  e.preventDefault();
  var input = document.getElementById("aiInput");
  var txt = input.value.trim();
  if (!txt) return;
  var box = document.getElementById("aiMessages");
  var uMsg = document.createElement("div");
  uMsg.style.cssText = "margin-left:auto;max-width:80%;background:#4f46e5;color:#fff;padding:8px 12px;border-radius:12px;margin-bottom:8px;";
  uMsg.textContent = txt;
  box.appendChild(uMsg);
  input.value = "";

  setTimeout(function() {
    var aiMsg = document.createElement("div");
    aiMsg.style.cssText = "max-width:85%;background:#fff;padding:8px 12px;border-radius:12px;margin-bottom:8px;border:1px solid #e2e8f0;";
    aiMsg.textContent = "Saran Alentia AI untuk '" + txt + "': Sesuaikan pilihan lombamu dengan hasil Tes Numerasi/Literasi, baca guidebook resmi penyelenggara, dan latihan soal rutin minimal 3 kali seminggu.";
    box.appendChild(aiMsg);
    box.scrollTop = box.scrollHeight;
  }, 400);
}

window.addEventListener("DOMContentLoaded", function() {
  initMascotWithoutBackground();
  var saved = localStorage.getItem("alentia_active_session");
  if (saved) completeLogin(JSON.parse(saved));
  var dateEl = document.getElementById("searchDate");
  if (dateEl) dateEl.value = new Date().toISOString().split("T")[0];
  renderCategoryButtons();
  selectScale("Nasional");
  selectGrade("Kelas 10");
});
