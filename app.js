let currentUser = null;

function initMascotWithoutBackground() {
  const canvas = document.getElementById('lumenCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.crossOrigin = 'Anonymous';
  img.src = 'lumen.png';

  img.onload = function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] > 240 && d[i + 1] > 240 && d[i + 2] > 240) {
        d[i + 3] = 0;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  };
}

function openAuthModal(tab) {
  const modal = document.getElementById('authModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  switchAuthTab(tab);
}

function closeAuthModal() {
  const modal = document.getElementById('authModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}
function switchAuthTab(tab) {
  document.getElementById('registerView').classList.add('hidden');
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('forgotView').classList.add('hidden');
  document.getElementById('forgotFeedback').classList.add('hidden');
  document.getElementById(tab + 'View').classList.remove('hidden');
}

function checkPasswordStrength(pwd) {
  const msg = document.getElementById('passStrengthMsg');
  const ok = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(pwd);
  msg.textContent = ok ? 'Password kuat!' : 'Harus min. 8 karakter (huruf besar, kecil, angka, simbol).';
  msg.className = ok ? 'text-xs text-emerald-600 font-semibold' : 'text-xs text-rose-500';
  return ok;
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('regEmail').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value;
  if (!checkPasswordStrength(password)) return alert('Gunakan password yang kuat!');

  const users = JSON.parse(localStorage.getItem('alentia_users') || '[]');
  if (users.some(u => u.email === email || u.username === username)) {
    alert('Akun sudah terdaftar, silakan login.');
    return switchAuthTab('login');
  }
  const user = { email, username, password };
  users.push(user);
  localStorage.setItem('alentia_users', JSON.stringify(users));
  completeLogin(user);
}
function handleLogin(e) {
  e.preventDefault();
  const id = document.getElementById('loginIdentity').value.trim();
  const pw = document.getElementById('loginPassword').value;
  const users = JSON.parse(localStorage.getItem('alentia_users') || '[]');
  const found = users.find(u => (u.email === id || u.username === id) && u.password === pw);

  if (!found && users.length > 0) return alert('Username/email atau password salah.');
  completeLogin(found || { username: id.split('@')[0], email: id.includes('@') ? id : id + '@pelajar.id' });
}

function handleGoogleAuth() {
  const email = prompt('Masukkan email Akun Google Anda:', 'pelajar.indonesia@gmail.com');
  if (email && email.includes('@')) completeLogin({ username: email.split('@')[0], email });
}

function handleForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value.trim();
  const fb = document.getElementById('forgotFeedback');
  fb.innerHTML = 'Tautan reset password telah dikirim ke <strong>' + email + '</strong>.';
  fb.classList.remove('hidden');
}

function completeLogin(user) {
  currentUser = user;
  closeAuthModal();
  document.getElementById('userBadge').textContent = 'Halo, ' + user.username;
  const brand = document.getElementById('brandHeader');
  brand.classList.remove('brand-center', 'pt-12');
  brand.classList.add('brand-top-left');
  document.getElementById('page1').classList.add('hidden');
  document.getElementById('page2').classList.remove('hidden');
}

function logoutUser() {
  currentUser = null;
  const brand = document.getElementById('brandHeader');
  brand.classList.remove('brand-top-left');
  brand.classList.add('brand-center', 'pt-12');
  document.getElementById('page2').classList.add('hidden');
  document.getElementById('page1').classList.remove('hidden');
}

function showFeatureSection(id) {
  document.getElementById('programSection').classList.add('hidden');
  document.getElementById('tesSection').classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');
}
const CATEGORIES = [
  { name: 'Akademik', cluster: 'HUMANIORA' },
  { name: 'Sains dan Teknologi', cluster: 'STEM' },
  { name: 'Matematika', cluster: 'STEM' },
  { name: 'Bahasa dan Sastra', cluster: 'HUMANIORA' },
  { name: 'Seni dan Desain', cluster: 'KREATIF' },
  { name: 'Olahraga', cluster: 'BISNIS_FISIK' },
  { name: 'Debat dan Public Speaking', cluster: 'HUMANIORA' },
  { name: 'Karya Tulis Ilmiah', cluster: 'STEM' },
  { name: 'Bisnis dan Kewirausahaan', cluster: 'BISNIS_FISIK' },
  { name: 'Coding dan Pemrograman', cluster: 'STEM' },
  { name: 'Fotografi dan Videografi', cluster: 'KREATIF' },
  { name: 'Lingkungan dan Sosial', cluster: 'HUMANIORA' },
  { name: 'Inovasi dan Penelitian', cluster: 'STEM' },
  { name: 'Keagamaan', cluster: 'HUMANIORA' },
  { name: 'Esports dan Game', cluster: 'BISNIS_FISIK' }
];

const OFFICIAL_LINKS = {
  'Akademik': { org: 'Puspresnas Kemendikdasmen RI', guide: 'https://kemdikbud.go.id', reg: 'https://kemdikbud.go.id' },
  'Sains dan Teknologi': { org: 'BPTI & Eduversal ISPO', guide: 'https://ispo.or.id', reg: 'https://kemdikbud.go.id' },
  'Matematika': { org: 'Puspresnas & KPM KMNR', guide: 'https://kpmseikhlasnya.com', reg: 'https://kemdikbud.go.id' },
  'Bahasa dan Sastra': { org: 'Badan Bahasa & FLS2N', guide: 'https://kemdikbud.go.id', reg: 'https://kemdikbud.go.id' },
  'Seni dan Desain': { org: 'FLS2N & FSRD ITB', guide: 'https://itb.ac.id', reg: 'https://kemdikbud.go.id' },
  'Olahraga': { org: 'O2SN Puspresnas & Kemenpora', guide: 'https://kemenpora.go.id', reg: 'https://kemdikbud.go.id' },
  'Debat dan Public Speaking': { org: 'LDBI & NSDC Puspresnas', guide: 'https://kemdikbud.go.id', reg: 'https://kemdikbud.go.id' },
  'Karya Tulis Ilmiah': { org: 'OPSI Puspresnas & LKIR BRIN', guide: 'https://brin.go.id', reg: 'https://kemdikbud.go.id' },
  'Bisnis dan Kewirausahaan': { org: 'FIKSI Puspresnas & SBM ITB', guide: 'https://itb.ac.id', reg: 'https://kemdikbud.go.id' },
  'Coding dan Pemrograman': { org: 'OSN Informatika & TOKI', guide: 'https://toki.id', reg: 'https://toki.id' },
  'Fotografi dan Videografi': { org: 'FLS2N Film Pendek & Fotografi', guide: 'https://kemdikbud.go.id', reg: 'https://kemdikbud.go.id' },
  'Lingkungan dan Sosial': { org: 'Kementerian LHK & Toyota Eco Youth', guide: 'https://menlhk.go.id', reg: 'https://astra.co.id' },
  'Inovasi dan Penelitian': { org: 'NYIA BRIN & LKS SMK', guide: 'https://brin.go.id', reg: 'https://kemdikbud.go.id' },
  'Keagamaan': { org: 'Kementerian Agama RI (KSM & MYRES)', guide: 'https://kemenag.go.id', reg: 'https://kemenag.go.id' },
  'Esports dan Game': { org: 'PBESI & Garudaku Pelajar', guide: 'https://garudaku.com', reg: 'https://garudaku.com' }
};
const SCALES = ['Kota/Kabupaten', 'Provinsi', 'Nasional', 'Internasional'];
const PROGRAMS_DB = [];

CATEGORIES.forEach((cat, cIdx) => {
  const info = OFFICIAL_LINKS[cat.name];
  for (let i = 1; i <= 44; i++) {
    const scale = SCALES[(i - 1) % 4];
    const m = String(((cIdx + i) % 12) + 1).padStart(2, '0');
    const d = String(((i * 3) % 27) + 1).padStart(2, '0');
    const hue = (cIdx * 24 + i * 7) % 360;
    PROGRAMS_DB.push({
      category: cat.name,
      cluster: cat.cluster,
      title: 'Kompetisi ' + cat.name + ' Pelajar — Seri ' + i + ' (' + scale + ')',
      organizer: info.org,
      scale: scale,
      deadline: '2026-' + m + '-' + d,
      guidebook: info.guide,
      registerUrl: info.reg,
      bg: 'linear-gradient(135deg, hsl(' + hue + ',75%,88%), hsl(' + ((hue + 40) % 360) + ',70%,82%))'
    });
  }
});

let selectedCategory = 'Akademik';
let selectedScale = 'Nasional';

function renderCategoryButtons() {
  const cluster = document.getElementById('clusterFilter').value;
  const box = document.getElementById('categoryButtons');
  const list = cluster === 'ALL' ? CATEGORIES : CATEGORIES.filter(c => c.cluster === cluster);
  if (!list.some(c => c.name === selectedCategory)) selectedCategory = list[0].name;

  box.innerHTML = list.map(c => {
    const active = c.name === selectedCategory;
    const cls = active ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-indigo-50';
    return '<button type="button" onclick="selectedCategory=\'' + c.name + '\';renderCategoryButtons()" class="px-4 py-2 rounded-xl text-xs ' + cls + '">' + c.name + '</button>';
  }).join('');
}

function selectScale(scale) {
  selectedScale = scale;
  document.querySelectorAll('.scale-btn').forEach(b => {
    const active = b.dataset.scale === scale;
    b.className = active
      ? 'scale-btn px-3 py-2.5 rounded-xl border border-indigo-600 text-xs font-bold bg-indigo-600 text-white'
      : 'scale-btn px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white';
  });
}

function executeProgramSearch() {
  const dateVal = document.getElementById('searchDate').value;
  if (!dateVal) return alert('Pilih tanggal pencarian terlebih dahulu.');

  const allCat = PROGRAMS_DB.filter(p => p.category === selectedCategory);
  const sorted = allCat.filter(p => p.scale === selectedScale).concat(allCat.filter(p => p.scale !== selectedScale));

  document.getElementById('resultSummaryTitle').textContent = selectedCategory + ' • Skala: ' + selectedScale + ' (' + dateVal + ')';
  document.getElementById('resultCountBadge').textContent = sorted.length + ' Program Aktif';
  document.getElementById('programCardsGrid').innerHTML = sorted.map(item =>
    '<div class="bg-white rounded-2xl overflow-hidden shadow-md border flex flex-col justify-between">' +
      '<div>' +
        '<div style="background:' + item.bg + '" class="h-32 p-4 flex flex-col justify-between">' +
          '<span class="self-start px-2.5 py-1 rounded-lg bg-white/90 text-[11px] font-bold">' + item.scale + '</span>' +
          '<p class="font-extrabold text-sm text-slate-800">' + item.title + '</p>' +
        '</div>' +
        '<div class="p-4 space-y-1.5 text-xs">' +
          '<p><strong>Penyelenggara:</strong> ' + item.organizer + '</p>' +
          '<p><strong>Deadline:</strong> <span class="text-rose-600 font-semibold">' + item.deadline + '</span></p>' +
        '</div>' +
      '</div>' +
      '<div class="px-4 pb-4 flex gap-2">' +
        '<a href="' + item.guidebook + '" target="_blank" class="flex-1 text-center py-2 rounded-xl border border-indigo-200 text-indigo-700 font-semibold text-xs">Guidebook</a>' +
        '<a href="' + item.registerUrl + '" target="_blank" class="flex-1 text-center py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs">Daftar</a>' +
      '</div>' +
    '</div>'
  ).join('');

  document.getElementById('programResultsContainer').classList.remove('hidden');
}
let selectedGrade = 'Kelas 10';
let quizQuestions = [];
let userAnswers = {};
let currentQIndex = 0;
let timerInterval = null;
let secondsRemaining = 3600;

function selectGrade(grade) {
  selectedGrade = grade;
  document.querySelectorAll('.grade-btn').forEach(b => {
    b.className = b.dataset.grade === grade
      ? 'grade-btn px-7 py-3.5 rounded-2xl border-2 border-indigo-600 bg-indigo-600 font-bold text-white'
      : 'grade-btn px-7 py-3.5 rounded-2xl border-2 border-slate-200 bg-white font-bold';
  });
}

function buildQuestionBank(grade) {
  const mult = grade === 'Kelas 10' ? 1 : (grade === 'Kelas 11' ? 2 : 3);
  const bank = [];

  for (let i = 1; i <= 15; i++) {
    const a = (i + 2) * mult;
    const b = i * 3 + 4;
    const ans = b + a * 2;
    bank.push({
      domain: 'Numerasi',
      question: '[' + grade + ' • Numerasi #' + i + '] Sampel awal = ' + b + ' unit, bertambah ' + a + ' unit per hari. Berapa total sampel setelah 2 hari?',
      options: [(ans - a) + ' unit', ans + ' unit', (ans + b) + ' unit', (ans + a * 2) + ' unit'],
      correctIndex: 1,
      explanation: 'Total = ' + b + ' + (2 x ' + a + ') = ' + ans + ' unit.'
    });
    bank.push({
      domain: 'Literasi',
      question: '[' + grade + ' • Literasi #' + i + '] "Inovasi pendidikan berkelanjutan membutuhkan kolaborasi aktif pelajar dan guru." Gagasan utama kalimat tersebut adalah...',
      options: [
        'Kolaborasi pelajar dan guru kunci inovasi pendidikan berkelanjutan.',
        'Inovasi pendidikan tidak membutuhkan peran guru.',
        'Pelajar bekerja sendiri tanpa dukungan sekolah.',
        'Pendidikan berkelanjutan sulit diterapkan.'
      ],
      correctIndex: 0,
      explanation: 'Kalimat utama menegaskan pentingnya sinergi pelajar dan guru.'
    });
  }

  for (let i = bank.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bank[i], bank[j]] = [bank[j], bank[i]];
  }
  return bank;
}

function startAssessment() {
  quizQuestions = buildQuestionBank(selectedGrade);
  userAnswers = {};
  currentQIndex = 0;
  secondsRemaining = 3600;

  document.getElementById('classSelectBox').classList.add('hidden');
  document.getElementById('quizResultBox').classList.add('hidden');
  document.getElementById('quizWorkspace').classList.remove('hidden');
  document.getElementById('quizGradeLabel').textContent = 'Asesmen ' + selectedGrade;

  renderCurrentQuestion();
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsRemaining--;
    const h = String(Math.floor(secondsRemaining / 3600)).padStart(2, '0');
    const m = String(Math.floor((secondsRemaining % 3600) / 60)).padStart(2, '0');
    const s = String(secondsRemaining % 60).padStart(2, '0');
    document.getElementById('timerDisplay').textContent = h + ':' + m + ':' + s;
    if (secondsRemaining <= 0) finishAssessment(true);
  }, 1000);
}
function renderCurrentQuestion() {
  const q = quizQuestions[currentQIndex];
  document.getElementById('qNumberBadge').textContent = 'Soal ' + (currentQIndex + 1) + ' dari 30';
  document.getElementById('qDomainBadge').textContent = q.domain;
  document.getElementById('qText').textContent = q.question;

  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('qOptions').innerHTML = q.options.map((opt, idx) => {
    const sel = userAnswers[currentQIndex] === idx;
    return '<button type="button" onclick="userAnswers[' + currentQIndex + ']=' + idx + ';renderCurrentQuestion()" class="w-full text-left p-3.5 rounded-xl border ' + (sel ? 'border-indigo-600 bg-indigo-50 font-semibold' : 'bg-white') + '">' + letters[idx] + '. ' + opt + '</button>';
  }).join('');

  document.getElementById('questionPalette').innerHTML = quizQuestions.map((_, idx) => {
    const cls = idx === currentQIndex ? 'bg-indigo-600 text-white' : (userAnswers[idx] !== undefined ? 'bg-teal-100 text-teal-800' : 'bg-white');
    return '<button type="button" onclick="currentQIndex=' + idx + ';renderCurrentQuestion()" class="py-1 rounded border text-xs font-bold ' + cls + '">' + (idx + 1) + '</button>';
  }).join('');

  const count = Object.keys(userAnswers).length;
  document.getElementById('answeredCounter').textContent = count;
  document.getElementById('prevQBtn').disabled = currentQIndex === 0;

  const isLast = currentQIndex === 29;
  document.getElementById('nextQBtn').classList.toggle('hidden', isLast);
  document.getElementById('finishQuizBtn').classList.toggle('hidden', !(isLast && count === 30));
  document.getElementById('unansweredWarning').classList.toggle('hidden', !(isLast && count < 30));
}

function navigateQuestion(step) {
  currentQIndex += step;
  renderCurrentQuestion();
}

function finishAssessment(timeOut) {
  if (!timeOut && Object.keys(userAnswers).length < 30) return alert('Jawab semua 30 soal terlebih dahulu!');
  clearInterval(timerInterval);

  let num = 0, lit = 0;
  quizQuestions.forEach((q, i) => {
    if (userAnswers[i] === q.correctIndex) q.domain === 'Numerasi' ? num++ : lit++;
  });

  let msg = 'Hebat! kemampuan literasimu luar biasa. Tingkatkan terus!';
  if (num === 15 && lit === 15) msg = 'Hebat! Kemampuan numerasi dan literasimu luar biasa! Tingkatkan terus!';
  else if (num >= lit) msg = 'Hebat! kemampuan numerasimu luar biasa. Tingkatkan terus.';

  document.getElementById('quizWorkspace').classList.add('hidden');
  document.getElementById('quizResultBox').classList.remove('hidden');
  document.getElementById('abilityIndicatorText').textContent = '"' + msg + '"';
  document.getElementById('numScoreText').textContent = num + ' / 15';
  document.getElementById('litScoreText').textContent = lit + ' / 15';
  document.getElementById('sentEmailTarget').textContent = currentUser ? currentUser.email : 'pelajar@alentia.id';

  const letters = ['A', 'B', 'C', 'D'];
  document.getElementById('inlineSolutionDrawer').innerHTML = quizQuestions.map((q, i) =>
    '<div class="p-3 bg-white rounded-xl border text-xs"><p class="font-bold">Soal #' + (i + 1) + ' (' + q.domain + ')</p><p>' + q.question + '</p><p class="text-emerald-700 font-semibold">Kunci: ' + letters[q.correctIndex] + ' — ' + q.explanation + '</p></div>'
  ).join('');
}

function toggleInlineReview(e) {
  e.preventDefault();
  document.getElementById('inlineSolutionDrawer').classList.toggle('hidden');
}

function resetAssessmentView() {
  document.getElementById('quizResultBox').classList.add('hidden');
  document.getElementById('classSelectBox').classList.remove('hidden');
}

function toggleAIChat() {
  document.getElementById('aiChatWindow').classList.toggle('hidden');
}

function sendAIMessage(e) {
  e.preventDefault();
  const input = document.getElementById('aiInput');
  const txt = input.value.trim();
  if (!txt) return;
  const box = document.getElementById('aiMessages');
  box.innerHTML += '<div class="ml-auto max-w-[80%] bg-indigo-600 text-white p-2.5 rounded-2xl">' + txt + '</div>';
  input.value = '';
  setTimeout(() => {
    box.innerHTML += '<div class="max-w-[85%] bg-white p-2.5 rounded-2xl shadow-sm">Saran Alentia AI untuk <strong>"' + txt + '"</strong>: Fokus pada 1 bidang lomba unggulan sesuai hasil tes Numerasi/Literasi, pelajari guidebook resmi penyelenggara, dan latihan soal rutin minimal 3 kali seminggu.</div>';
    box.scrollTop = box.scrollHeight;
  }, 400);
}

window.addEventListener('DOMContentLoaded', () => {
  initMascotWithoutBackground();
  const dateEl = document.getElementById('searchDate');
  if (dateEl) dateEl.value = new Date().toISOString().split('T')[0];
  renderCategoryButtons();
  selectScale('Nasional');
  selectGrade('Kelas 10');
});
