import { getQuizQuestions } from '../services/statisticsService.js';

document.addEventListener('DOMContentLoaded', async () => {
  const box = document.getElementById('quiz-box');
  const questions = await getQuizQuestions();
  let currentIndex = 0;
  let score = 0;

  function renderQuestion() {
    if (currentIndex >= questions.length) {
      box.innerHTML = `
        <h2>Résultat final : ${score} / ${questions.length}</h2>
        <p style="margin: 1rem 0; color: var(--color-text-muted);">
          ${score === questions.length ? 'Parfait ! Vous maîtrisez aussi bien le passé que le futur.' : 'Belle exploration ! N’hésitez pas à parcourir les fiches du musée pour approfondir.'}
        </p>
        <div style="display: flex; gap: 1rem;">
          <button type="button" id="restart-quiz" class="btn btn--primary">Recommencer le quiz</button>
          <a href="collections.html" class="btn btn--outline">Explorer les collections</a>
        </div>
      `;
      document.getElementById('restart-quiz').addEventListener('click', () => {
        currentIndex = 0;
        score = 0;
        renderQuestion();
      });
      return;
    }

    const q = questions[currentIndex];
    box.innerHTML = `
      <p style="font-size: 0.85rem; font-weight: 700; color: var(--color-accent); margin-bottom: 0.5rem;">
        Question ${currentIndex + 1} sur ${questions.length}
      </p>
      <h2 style="font-size: 1.25rem; margin-bottom: 1.25rem;">${q.question}</h2>
      <div id="choices-list" style="display: flex; flex-direction: column; gap: 0.75rem;">
        ${q.choices.map((choice, idx) => `
          <button type="button" data-idx="${idx}" class="btn btn--outline" style="text-align: left;">
            ${choice}
          </button>
        `).join('')}
      </div>
      <div id="feedback-area" aria-live="polite" style="margin-top: 1.25rem;"></div>
    `;

    const buttons = box.querySelectorAll('#choices-list button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === q.correctIndex;
        if (isCorrect) score++;

        buttons.forEach((b, i) => {
          b.disabled = true;
          if (i === q.correctIndex) b.style.borderColor = '#16a34a';
          if (i === chosen && !isCorrect) b.style.borderColor = '#dc2626';
        });

        document.getElementById('feedback-area').innerHTML = `
          <p style="font-weight: 700; color: ${isCorrect ? '#166534' : '#991b1b'};">
            ${isCorrect ? '✓ Bonne réponse !' : '✕ Réponse incorrecte.'}
          </p>
          <p style="margin: 0.5rem 0 1rem; color: var(--color-text-muted);">${q.explanation}</p>
          <button type="button" id="next-q" class="btn btn--primary">
            ${currentIndex + 1 < questions.length ? 'Question suivante →' : 'Voir mon score'}
          </button>
        `;
        document.getElementById('next-q').addEventListener('click', () => {
          currentIndex++;
          renderQuestion();
        });
      });
    });
  }

  renderQuestion();
});