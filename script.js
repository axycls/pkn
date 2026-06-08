 const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.nav-btn');
const data = window.QA_DATA;

function setActivePage(targetId) {
  pages.forEach(page => page.classList.toggle('active', page.id === targetId));
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.target === targetId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => setActivePage(btn.dataset.target));
});

function createHome() {
  const beranda = document.getElementById('beranda');
  const allQuestions = [...data.paketA, ...data.paketB];

  beranda.innerHTML = `
    <h2 class="section-title">Beranda Materi dan Jawaban</h2>
    <p class="section-desc">
      Halaman ini menampilkan seluruh soal dari Paket A dan Paket B yang sudah dijawab dan dijabarkan.
      Gunakan bagian kuis untuk mencoba menjawab versi pilihan ganda dalam bentuk card.
    </p>
    <div class="stats">
      <div class="stat-card"><h4>Total soal</h4><p>${allQuestions.length}</p></div>
      <div class="stat-card"><h4>Paket A</h4><p>${data.paketA.length}</p></div>
      <div class="stat-card"><h4>Paket B</h4><p>${data.paketB.length}</p></div>
    </div>
    <div class="grid">
      ${allQuestions.map(item => `
        <article class="card">
          <span class="badge">${item.id}</span>
          <h3>${item.question}</h3>
          <div class="answer-block">
            <p class="answer-title">Jawaban inti</p>
            <p>${item.keyword}</p>
          </div>
          <div class="answer-block">
            <p class="answer-title">Penjabaran</p>
            <p>${item.explanation}</p>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function createQuiz(sectionId, title, desc, items) {
  const root = document.getElementById(sectionId);
  root.innerHTML = `
    <h2 class="section-title">${title}</h2>
    <p class="section-desc">${desc}</p>
    <div class="grid">
      ${items.map(item => `
        <article class="card quiz-card" data-id="${item.id}" data-answer="${item.answer}">
          <span class="badge">${item.id}</span>
          <h3>${item.question}</h3>
          <div class="options">
            ${item.options.map((opt, idx) => `
              <button class="option-btn" data-index="${idx}">
                ${String.fromCharCode(65 + idx)}. ${opt}
              </button>
            `).join('')}
          </div>
          <div class="feedback"></div>
        </article>
      `).join('')}
    </div>
  `;

  root.querySelectorAll('.quiz-card').forEach(card => {
    const answer = Number(card.dataset.answer);
    const buttons = card.querySelectorAll('.option-btn');
    const feedback = card.querySelector('.feedback');
    const item = items.find(x => x.id === card.dataset.id);

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const choice = Number(button.dataset.index);
        buttons.forEach(btn => btn.disabled = true);

        if (choice === answer) {
          button.classList.add('correct');
          feedback.className = 'feedback correct-box show';
          feedback.innerHTML = `<strong>Jawaban benar.</strong>${item.explanation}`;
        } else {
          button.classList.add('wrong');
          buttons[answer].classList.add('correct');
          feedback.className = 'feedback wrong-box show';
          feedback.innerHTML = `
            <strong>Jawaban kurang tepat.</strong>
            <div><b>Kunci jawaban:</b> ${String.fromCharCode(65 + answer)}. ${item.options[answer]}</div>
            <div style="margin-top:8px;"><b>Pembahasan:</b> ${item.keyword} ${item.explanation}</div>
          `;
        }
      });
    });
  });
}

createHome();
createQuiz(
  'quizA',
  'Quiz Paket A',
  'Pilih jawaban yang paling tepat pada setiap card. Jika salah, website akan menampilkan kunci jawaban beserta pembahasannya.',
  data.paketA
);

createQuiz(
  'quizB',
  'Quiz Paket B',
  'Gunakan bagian ini untuk berlatih memahami nilai Pancasila, toleransi, keberagaman, dan tantangan terhadap NKRI.',
  data.paketB
);