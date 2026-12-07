/**
 * app.js - Main Application Logic (Alentia / Lumen)
 * Terintegrasi dengan EmailJS, Autentikasi, Direktori Lomba, Asesmen & AI Mentor
 */

const EMAILJS_SERVICE_ID = "service_0m2c3im";
const EMAILJS_TEMPLATE_ID = "template_vhtzohi";
const EMAILJS_PUBLIC_KEY = "zTHQkpulTG2j8sVW";

// ==========================================
// 1. INISIALISASI GLOBAL & STATE APLIKASI
// ==========================================
let currentUser = null;
let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let quizTimerInterval = null;
let timeRemaining = 3600; // 1 Jam (3600 detik)

document.addEventListener("DOMContentLoaded", () => {
  initEmailJS();
  initMascotTransparentBg();
  initAuthSystem();
  checkResetTokenInURL();
  initNavigationAndViews();
  initLombaDirectory();
  initQuizSystem();
  initAIMentor();
});

// ==========================================
// 2. KONFIGURASI EMAILJS
// ==========================================
function initEmailJS() {
  if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY) {
    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    } catch (err) {
      console.warn("EmailJS init warning:", err);
    }
  } else {
    console.warn("SDK EmailJS belum dimuat di index.html.");
  }
}

async function sendEmailNotification(params) {
  if (typeof emailjs === "undefined") {
    throw new Error("Library EmailJS tidak ditemukan.");
  }
  return await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    params,
    EMAILJS_PUBLIC_KEY
  );
}

// ==========================================
// 3. PENGHAPUS LATAR BELAKANG MASKOT (LUMEN)
// ==========================================
function initMascotTransparentBg() {
  const mascotImgs = document.querySelectorAll(
    'img[src*="lumen.png"], #lumen-mascot, .lumen-mascot'
  );

  mascotImgs.forEach((img) => {
    const processImage = () => {
      try {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Hapus piksel putih / mendekati putih
          if (r > 235 && g > 235 && b > 235) {
            data[i + 3] = 0;
          }
        }

        ctx.putImageData(imgData, 0, 0);
        img.src = canvas.toDataURL("image/png");
      } catch (e) {
        // Fallback jika dibuka lewat file:// lokal (CORS canvas)
        img.style.mixBlendMode = "multiply";
      }
    };

    if (img.complete) {
      processImage();
    } else {
      img.addEventListener("load", processImage, { once: true });
    }
  });
}

// ==========================================
// 4. SISTEM AUTENTIKASI & LUPA KATA SANDI
// ==========================================
function getUsersDB() {
  try {
    return JSON.parse(localStorage.getItem("alentia_users") || "[]");
  } catch {
    return [];
  }
}

function saveUsersDB(users) {
  localStorage.setItem("alentia_users", JSON.stringify(users));
}

function validatePasswordStrength(password) {
  const minLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  return minLength && hasUpper && hasLower && hasNumber;
}

function initAuthSystem() {
  // Cek sesi aktif
  const savedSession = localStorage.getItem("alentia_session");
  if (savedSession) {
    try {
      currentUser = JSON.parse(savedSession);
      updateAuthUI(true);
    } catch {
      localStorage.removeItem("alentia_session");
    }
  } else {
    updateAuthUI(false);
  }

  // Toggle tab/form Auth (Login / Register / Forgot)
  const showLoginBtns = document.querySelectorAll("[data-auth-switch='login'], #show-login-btn");
  const showRegisterBtns = document.querySelectorAll("[data-auth-switch='register'], #show-register-btn");
  const showForgotBtns = document.querySelectorAll("[data-auth-switch='forgot'], #show-forgot-btn");

  showLoginBtns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      switchAuthForm("login");
    })
  );
  showRegisterBtns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      switchAuthForm("register");
    })
  );
  showForgotBtns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      switchAuthForm("forgot");
    })
  );

  // Form Register
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = (document.getElementById("reg-username")?.value || "").trim();
      const email = (document.getElementById("reg-email")?.value || "").trim().toLowerCase();
      const password = document.getElementById("reg-password")?.value || "";
      const confirmPass = document.getElementById("reg-confirm-password")?.value;

      if (!username || !email || !password) {
        return showToast("Semua kolom pendaftaran wajib diisi!", "error");
      }

      if (!validatePasswordStrength(password)) {
        return showToast(
          "Kata sandi minimal 8 karakter, mengandung huruf besar, huruf kecil, dan angka.",
          "error"
        );
      }

      if (confirmPass !== undefined && password !== confirmPass) {
        return showToast("Konfirmasi kata sandi tidak cocok!", "error");
      }

      const users = getUsersDB();
      const exists = users.some(
        (u) => u.email.toLowerCase() === email || u.username.toLowerCase() === username.toLowerCase()
      );
      if (exists) {
        return showToast("Username atau email sudah terdaftar!", "error");
      }

      const newUser = {
        id: "usr_" + Date.now(),
        username,
        email,
        password,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveUsersDB(users);
      setCurrentSession(newUser);
      showToast("Pendaftaran berhasil! Selamat datang, " + username, "success");
    });
  }

  // Form Login (mendukung username maupun email, case-insensitive)
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const identifier = (
        document.getElementById("login-identifier")?.value ||
        document.getElementById("login-email")?.value ||
        ""
      )
        .trim()
        .toLowerCase();
      const password = document.getElementById("login-password")?.value || "";

      if (!identifier || !password) {
        return showToast("Masukkan username/email dan kata sandi!", "error");
      }

      const users = getUsersDB();
      const matchedUser = users.find(
        (u) =>
          (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier) &&
          u.password === password
      );

      if (!matchedUser) {
        return showToast("Username/email atau kata sandi salah!", "error");
      }

      setCurrentSession(matchedUser);
      showToast("Berhasil masuk! Halo, " + matchedUser.username, "success");
    });
  }

  // Tombol Google Login Simulasi / OAuth
  const googleBtns = document.querySelectorAll("#google-login-btn, .google-auth-btn");
  googleBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const googleEmail = prompt("Masukkan akun Gmail Anda untuk masuk dengan Google:");
      if (!googleEmail || !googleEmail.includes("@")) {
        return showToast("Alamat Gmail tidak valid.", "error");
      }
      const cleanEmail = googleEmail.trim().toLowerCase();
      const users = getUsersDB();
      let user = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!user) {
        user = {
          id: "usr_g_" + Date.now(),
          username: cleanEmail.split("@")[0],
          email: cleanEmail,
          password: "",
          provider: "google"
        };
        users.push(user);
        saveUsersDB(users);
      }
      setCurrentSession(user);
      showToast("Berhasil masuk dengan Google (" + user.email + ")", "success");
    });
  });

  // Form Lupa Kata Sandi (Kirim Link ke Email via EmailJS)
  const forgotForm = document.getElementById("forgot-form");
  if (forgotForm) {
    forgotForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = (document.getElementById("forgot-email")?.value || "").trim().toLowerCase();
      if (!email) {
        return showToast("Masukkan alamat email terdaftar Anda.", "error");
      }

      const users = getUsersDB();
      const user = users.find((u) => u.email.toLowerCase() === email);
      if (!user) {
        return showToast("Email tidak ditemukan dalam sistem.", "error");
      }

      const token = btoa(JSON.stringify({ email: user.email, exp: Date.now() + 3600000 }));
      const baseUrl = window.location.href.split("?")[0].split("#")[0];
      const resetLink = `${baseUrl}?reset_token=${encodeURIComponent(token)}`;

      const submitBtn = forgotForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await sendEmailNotification({
          to_email: user.email,
          to_name: user.username,
          subject: "Pemulihan Kata Sandi Akun Alentia",
          message: `Halo ${user.username}, klik tautan berikut untuk mengatur ulang kata sandi Anda (berlaku 1 jam): ${resetLink}`,
          reset_link: resetLink
        });
        showToast("Tautan pemulihan kata sandi telah dikirim ke " + user.email, "success");
        switchAuthForm("login");
      } catch (error) {
        console.error("Gagal kirim email reset:", error);
        showToast("Gagal mengirim email pemulihan. Periksa koneksi atau konfigurasi EmailJS.", "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // Logout
  const logoutBtns = document.querySelectorAll("#logout-btn, .logout-btn");
  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      currentUser = null;
      localStorage.removeItem("alentia_session");
      updateAuthUI(false);
      showToast("Anda telah keluar dari akun.", "info");
    });
  });
}

function checkResetTokenInURL() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("reset_token");
  if (!token) return;

  try {
    const payload = JSON.parse(atob(decodeURIComponent(token)));
    if (Date.now() > payload.exp) {
      showToast("Tautan pemulihan kata sandi sudah kedaluwarsa.", "error");
      return;
    }

    const resetSection = document.getElementById("reset-password-section");
    if (resetSection) {
      switchAuthForm("reset");
    }

    const resetForm = document.getElementById("reset-password-form");
    if (resetForm) {
      resetForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const newPass = document.getElementById("new-password")?.value || "";
        if (!validatePasswordStrength(newPass)) {
          return showToast(
            "Kata sandi baru minimal 8 karakter (huruf besar, huruf kecil, dan angka).",
            "error"
          );
        }

        const users = getUsersDB();
        const idx = users.findIndex((u) => u.email.toLowerCase() === payload.email.toLowerCase());
        if (idx !== -1) {
          users[idx].password = newPass;
          saveUsersDB(users);
          showToast("Kata sandi berhasil diperbarui! Silakan login.", "success");
          window.history.replaceState({}, document.title, window.location.pathname);
          switchAuthForm("login");
        }
      });
    } else {
      // Fallback prompt jika form reset tersembunyi tidak ada di DOM
      const newPass = prompt(`Masukkan kata sandi baru untuk ${payload.email} (min. 8 karakter, huruf besar, kecil & angka):`);
      if (newPass && validatePasswordStrength(newPass)) {
        const users = getUsersDB();
        const idx = users.findIndex((u) => u.email.toLowerCase() === payload.email.toLowerCase());
        if (idx !== -1) {
          users[idx].password = newPass;
          saveUsersDB(users);
          showToast("Kata sandi berhasil diubah! Silakan masuk.", "success");
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }
    }
  } catch (err) {
    console.error("Invalid reset token:", err);
  }
}

function switchAuthForm(mode) {
  const forms = {
    login: document.getElementById("login-form") || document.getElementById("login-section"),
    register: document.getElementById("register-form") || document.getElementById("register-section"),
    forgot: document.getElementById("forgot-form") || document.getElementById("forgot-section"),
    reset: document.getElementById("reset-password-form") || document.getElementById("reset-password-section")
  };

  Object.entries(forms).forEach(([key, el]) => {
    if (el) {
      el.style.display = key === mode ? "block" : "none";
      el.classList.toggle("hidden", key !== mode);
    }
  });
}

function setCurrentSession(user) {
  currentUser = {
    id: user.id,
    username: user.username,
    email: user.email
  };
  localStorage.setItem("alentia_session", JSON.stringify(currentUser));
  updateAuthUI(true);
}

function updateAuthUI(isLoggedIn) {
  const authContainers = document.querySelectorAll(".auth-only, #auth-modal, #auth-section");
  const appContainers = document.querySelectorAll(".app-only, #main-app");
  const userNameDisplays = document.querySelectorAll(".user-display-name, #header-username");

  authContainers.forEach((el) => {
    if (el.id === "auth-modal") {
      el.style.display = isLoggedIn ? "none" : el.style.display;
    } else {
      el.classList.toggle("hidden", isLoggedIn);
    }
  });

  appContainers.forEach((el) => {
    el.classList.toggle("hidden", !isLoggedIn);
  });

  userNameDisplays.forEach((el) => {
    el.textContent = isLoggedIn && currentUser ? currentUser.username : "Tamu";
  });
}

// ==========================================
// 5. NAVIGASI TAB / HALAMAN UTAMA
// ==========================================
function initNavigationAndViews() {
  const navButtons = document.querySelectorAll("[data-target-view], [data-section]");
  navButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-target-view") || btn.getAttribute("data-section");
      if (!targetId) return;

      document.querySelectorAll(".view-section, .tab-content").forEach((sec) => {
        sec.classList.add("hidden");
        sec.style.display = "none";
      });

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.classList.remove("hidden");
        targetEl.style.display = "block";
      }

      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

// ==========================================
// 6. DIREKTORI & FILTER LOMBA (lomba.js)
// ==========================================
function getLombaData() {
  if (typeof dataLomba !== "undefined" && Array.isArray(dataLomba)) return dataLomba;
  if (typeof lombaData !== "undefined" && Array.isArray(lombaData)) return lombaData;
  if (typeof daftarLomba !== "undefined" && Array.isArray(daftarLomba)) return daftarLomba;
  return [];
}

function initLombaDirectory() {
  const container = document.getElementById("lomba-list") || document.getElementById("lomba-container");
  const categorySelect = document.getElementById("filter-kategori") || document.getElementById("lomba-category");
  const scaleSelect = document.getElementById("filter-skala") || document.getElementById("lomba-scale");
  const searchInput = document.getElementById("search-lomba");

  if (!container) return;

  const allLomba = getLombaData();

  function renderLombaCards() {
    const selectedCategory = (categorySelect?.value || "all").toLowerCase();
    const selectedScale = (scaleSelect?.value || "all").toLowerCase();
    const keyword = (searchInput?.value || "").trim().toLowerCase();

    const filtered = allLomba.filter((item) => {
      const title = (item.nama || item.judul || item.title || "").toLowerCase();
      const category = (item.kategori || item.category || "").toLowerCase();
      const scale = (item.skala || item.tingkat || item.scale || "").toLowerCase();
      const organizer = (item.penyelenggara || item.organizer || "").toLowerCase();

      const matchCat =
        selectedCategory === "all" || selectedCategory === "" || category.includes(selectedCategory);
      const matchScale =
        selectedScale === "all" || selectedScale === "" || scale.includes(selectedScale);
      const matchSearch =
        !keyword || title.includes(keyword) || category.includes(keyword) || organizer.includes(keyword);

      return matchCat && matchScale && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">Tidak ada lomba yang sesuai dengan filter pilihan Anda.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const judul = item.nama || item.judul || item.title || "Kompetisi";
        const kategori = item.kategori || item.category || "Umum";
        const skala = item.skala || item.tingkat || item.scale || "Nasional";
        const penyelenggara = item.penyelenggara || item.organizer || "-";
        const deadline = item.deadline || item.tanggal || "Segera";
        const link = item.link || item.url || "#";

        return `
          <div class="lomba-card">
            <div class="lomba-badges">
              <span class="badge badge-category">${kategori}</span>
              <span class="badge badge-scale">${skala}</span>
            </div>
            <h3 class="lomba-title">${judul}</h3>
            <p class="lomba-org">Penyelenggara: <strong>${penyelenggara}</strong></p>
            <p class="lomba-deadline">Batas Pendaftaran: ${deadline}</p>
            <a href="${link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              Lihat Detail & Daftar
            </a>
          </div>
        `;
      })
      .join("");
  }

  categorySelect?.addEventListener("change", renderLombaCards);
  scaleSelect?.addEventListener("change", renderLombaCards);
  searchInput?.addEventListener("input", renderLombaCards);

  renderLombaCards();
}

// ==========================================
// 7. ASESMEN MINAT & BAKAT (soal.js + TIMER)
// ==========================================
function getSoalData() {
  if (typeof bankSoal !== "undefined" && Array.isArray(bankSoal)) return bankSoal;
  if (typeof dataSoal !== "undefined" && Array.isArray(dataSoal)) return dataSoal;
  if (typeof soalList !== "undefined" && Array.isArray(soalList)) return soalList;
  return [];
}

function initQuizSystem() {
  const startBtn = document.getElementById("start-quiz-btn");
  const prevBtn = document.getElementById("prev-question-btn");
  const nextBtn = document.getElementById("next-question-btn");
  const submitBtn = document.getElementById("submit-quiz-btn");

  startBtn?.addEventListener("click", () => {
    const rawSoal = getSoalData();
    if (rawSoal.length === 0) {
      return showToast("Data soal belum tersedia. Pastikan file soal.js sudah dimuat.", "error");
    }

    // Ambil maksimal 30 soal unik secara acak
    const shuffled = [...rawSoal].sort(() => Math.random() - 0.5);
    currentQuizQuestions = shuffled.slice(0, 30);
    currentQuestionIndex = 0;
    userAnswers = {};
    timeRemaining = 3600;

    document.getElementById("quiz-intro")?.classList.add("hidden");
    document.getElementById("quiz-result")?.classList.add("hidden");
    document.getElementById("quiz-workspace")?.classList.remove("hidden");

    startQuizTimer();
    renderCurrentQuestion();
  });

  prevBtn?.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderCurrentQuestion();
    }
  });

  nextBtn?.addEventListener("click", () => {
    if (currentQuestionIndex < currentQuizQuestions.length - 1) {
      currentQuestionIndex++;
      renderCurrentQuestion();
    }
  });

  submitBtn?.addEventListener("click", () => {
    finishQuiz();
  });
}

function startQuizTimer() {
  clearInterval(quizTimerInterval);
  const timerEl = document.getElementById("quiz-timer");

  const updateTimerText = () => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    if (timerEl) {
      timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
  };

  updateTimerText();
  quizTimerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerText();
    if (timeRemaining <= 0) {
      clearInterval(quizTimerInterval);
      showToast("Waktu asesmen telah habis! Jawaban otomatis dikumpulkan.", "info");
      finishQuiz();
    }
  }, 1000);
}

function renderCurrentQuestion() {
  const q = currentQuizQuestions[currentQuestionIndex];
  if (!q) return;

  const numEl = document.getElementById("question-number");
  const catEl = document.getElementById("question-category");
  const textEl = document.getElementById("question-text");
  const optionsEl = document.getElementById("question-options");

  const total = currentQuizQuestions.length;
  if (numEl) numEl.textContent = `Soal ${currentQuestionIndex + 1} dari ${total}`;
  if (catEl) catEl.textContent = q.kategori || q.bidang || "Umum";
  if (textEl) textEl.textContent = q.pertanyaan || q.soal || q.question || "";

  const options = q.pilihan || q.opsi || q.options || [];
  if (optionsEl) {
    optionsEl.innerHTML = options
      .map((opt, idx) => {
        const optionLabel = typeof opt === "object" ? opt.teks || opt.text : opt;
        const optionValue = typeof opt === "object" ? opt.kode || opt.id || idx : idx;
        const isChecked = userAnswers[currentQuestionIndex] === optionValue;

        return `
          <label class="option-item ${isChecked ? "selected" : ""}">
            <input type="radio" name="quiz_option" value="${optionValue}" ${isChecked ? "checked" : ""} />
            <span>${optionLabel}</span>
          </label>
        `;
      })
      .join("");

    optionsEl.querySelectorAll('input[name="quiz_option"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        const val = isNaN(Number(e.target.value)) ? e.target.value : Number(e.target.value);
        userAnswers[currentQuestionIndex] = val;
        renderCurrentQuestion();
      });
    });
  }

  const prevBtn = document.getElementById("prev-question-btn");
  const nextBtn = document.getElementById("next-question-btn");
  const submitBtn = document.getElementById("submit-quiz-btn");

  if (prevBtn) prevBtn.disabled = currentQuestionIndex === 0;
  if (nextBtn) nextBtn.style.display = currentQuestionIndex === total - 1 ? "none" : "inline-block";
  if (submitBtn) submitBtn.style.display = currentQuestionIndex === total - 1 ? "inline-block" : "none";
}

async function finishQuiz() {
  clearInterval(quizTimerInterval);

  let numCorrect = 0;
  let numTotal = 0;
  let litCorrect = 0;
  let litTotal = 0;

  currentQuizQuestions.forEach((q, idx) => {
    const domain = (q.kategori || q.bidang || "").toLowerCase();
    const correctAns = q.jawaban ?? q.kunci ?? q.answer;
    const userAns = userAnswers[idx];
    const isRight = userAns !== undefined && String(userAns) === String(correctAns);

    if (domain.includes("numerasi") || domain.includes("logika") || domain.includes("matematika")) {
      numTotal++;
      if (isRight) numCorrect++;
    } else {
      litTotal++;
      if (isRight) litCorrect++;
    }
  });

  const numScore = numTotal > 0 ? Math.round((numCorrect / numTotal) * 100) : 0;
  const litScore = litTotal > 0 ? Math.round((litCorrect / litTotal) * 100) : 0;
  const avgScore = Math.round((numScore + litScore) / 2);

  let strengthLabel = "Seimbang (Numerasi & Literasi)";
  if (numScore > litScore + 10) strengthLabel = "Dominan Numerasi & Analisis Kuantitatif";
  else if (litScore > numScore + 10) strengthLabel = "Dominan Literasi & Pemahaman Verbal";

  document.getElementById("quiz-workspace")?.classList.add("hidden");
  const resultSection = document.getElementById("quiz-result");
  if (resultSection) {
    resultSection.classList.remove("hidden");
    const numEl = document.getElementById("score-numerasi");
    const litEl = document.getElementById("score-literasi");
    const avgEl = document.getElementById("score-total");
    const indEl = document.getElementById("ability-indicator");

    if (numEl) numEl.textContent = `${numScore}% (${numCorrect}/${numTotal})`;
    if (litEl) litEl.textContent = `${litScore}% (${litCorrect}/${litTotal})`;
    if (avgEl) avgEl.textContent = `${avgScore}%`;
    if (indEl) indEl.textContent = strengthLabel;
  }

  // Kirim ringkasan hasil asesmen ke email pengguna jika login
  if (currentUser && currentUser.email) {
    try {
      await sendEmailNotification({
        to_email: currentUser.email,
        to_name: currentUser.username,
        subject: "Hasil Asesmen Minat & Bakat Alentia",
        message: `Halo ${currentUser.username}, berikut hasil asesmen Anda:
- Skor Numerasi: ${numScore}%
- Skor Literasi: ${litScore}%
- Profil Kemampuan: ${strengthLabel}`
      });
      showToast("Hasil asesmen berhasil dikirim ke " + currentUser.email, "success");
    } catch (err) {
      console.warn("Notifikasi hasil email tidak terkirim:", err);
    }
  }
}

// ==========================================
// 8. ALENTIA AI MENTOR
// ==========================================
function initAIMentor() {
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");
  const chatBox = document.getElementById("ai-chat-messages");

  if (!chatForm || !chatInput || !chatBox) return;

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const promptText = chatInput.value.trim();
    if (!promptText) return;

    appendChatBubble("user", promptText);
    chatInput.value = "";

    setTimeout(() => {
      const reply = generateMentorReply(promptText);
      appendChatBubble("ai", reply);
    }, 450);
  });

  function appendChatBubble(sender, text) {
    const div = document.createElement("div");
    div.className = `chat-bubble ${sender === "user" ? "chat-user" : "chat-ai"}`;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function generateMentorReply(query) {
    const q = query.toLowerCase();
    if (q.includes("lomba") || q.includes("kompetisi")) {
      return "Untuk memilih lomba yang tepat, sesuaikan dengan kekuatan skor asesmen Anda (Numerasi atau Literasi) lalu filter skala kompetisi di menu Direktori Lomba.";
    }
    if (q.includes("numerasi") || q.includes("matematika") || q.includes("logika")) {
      return "Skor Numerasi tinggi sangat cocok untuk olimpiade sains, kompetisi bisnis/case study, analisis data, dan pemrograman kompetitif.";
    }
    if (q.includes("literasi") || q.includes("menulis") || q.includes("esai") || q.includes("debat")) {
      return "Kekuatan Literasi sangat ideal untuk lomba karya tulis ilmiah (LKTI), esai nasional, debat bahasa, hingga kompetisi kebijakan publik.";
    }
    return "Halo! Saya Alentia AI Mentor. Ceritakan minat bidang lomba atau hasil skor asesmen Anda, dan saya akan bantu menyusun strategi persiapannya.";
  }
}

// ==========================================
// 9. UTILITAS NOTIFIKASI TOAST
// ==========================================
function showToast(message, type = "info") {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.cssText =
      "position:fixed;bottom:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  const bgColors = {
    success: "#16a34a",
    error: "#dc2626",
    info: "#2563eb"
  };
  toast.style.cssText = `background:${bgColors[type] || bgColors.info};color:#fff;padding:12px 16px;border-radius:8px;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,0.15);max-width:320px;`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}
