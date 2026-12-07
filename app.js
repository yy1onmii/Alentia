const EMAILJS_PUBLIC_KEY = "zTHQkpulTG2j8sVWl";
const EMAILJS_SERVICE_ID = "service_0m2c3im";
const EMAILJS_TEMPLATE_ID = "template_vhtzohi";

let currentUser = null;

function sendRealEmail(targetEmail, linkText) {
  return new Promise(function(resolve, reject) {
    function doSend() {
      try {
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
        window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          email: targetEmail,
          to_email: targetEmail,
          link: linkText
        }).then(resolve).catch(reject);
      } catch (err) {
        reject(err);
      }
    }
    if (window.emailjs) return doSend();
    var s = document.createElement("script");
    s.src = "https://jsdelivr.net";
    s.onload = doSend;
    s.onerror = function() { reject("Gagal memuat EmailJS."); };
    document.head.appendChild(s);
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
  const idEl = document.getElementById("loginIdentity");
  const pwEl = document.getElementById("loginPassword");
  const id = idEl ? idEl.value.trim().toLowerCase() : "";
  const pw = pwEl ? pwEl.value : "";

  if (!id || !pw) return alert("Masukkan username/email dan password Anda.");

  const users = JSON.parse(localStorage.getItem("alentia_users") || "[]");
  const found = users.find(u => (u.email.toLowerCase() === id || u.username.toLowerCase() === id) && u.password === pw);
  if (found) return completeLogin(found);

  const existing = users.find(u => u.email.toLowerCase() === id || u.username.toLowerCase() === id);
  if (existing) return alert("Password salah. Klik Lupa password jika lupa kata sandi Anda.");

  const newUser = {
    username: id.includes("@") ? id.split("@")[0] : id,
    email: id.includes("@") ? id : id + "@gmail.com",
    password: pw
  };
  users.push(newUser);
  localStorage.setItem("alentia_users", JSON.stringify(users));
  completeLogin(newUser);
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
  fb.textContent = "Sedang mengirim tautan reset password ke " + email + "...";
  fb.classList.remove("hidden");

  const resetUrl = window.location.origin + window.location.pathname + "?reset=" + encodeURIComponent(email);
  sendRealEmail(email, resetUrl)
    .then(function() {
      fb.textContent = "Tautan reset password berhasil terkirim ke Gmail " + email + "! Cek Kotak Masuk atau folder Spam.";
    })
    .catch(function(err) {
      fb.textContent = "Gagal mengirim email: " + (err && err.text ? err.text : JSON.stringify(err));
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
    b.style.background = active ? "#4f46e5" : "#fff";
    b.style.color = active ? "#fff" : "#334155";
  });
}
