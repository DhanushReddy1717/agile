document.addEventListener('DOMContentLoaded', () => {
  const storageKey = 'quiz-question-bank-v1';
  const form = document.getElementById('questionForm');
  const questionInput = document.getElementById('questionInput');
  const questionList = document.getElementById('questionList');
  const questionCount = document.getElementById('questionCount');
  const emptyState = document.getElementById('emptyState');

  const getQuestions = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      return [];
    }
  };

  const saveQuestions = (questions) => {
    localStorage.setItem(storageKey, JSON.stringify(questions));
  };

  const renderQuestions = () => {
    const questions = getQuestions();
    questionList.innerHTML = '';
    questionCount.textContent = `${questions.length} question${questions.length === 1 ? '' : 's'}`;
    emptyState.hidden = questions.length > 0;

    questions.forEach((question, index) => {
      const item = document.createElement('li');
      item.className = 'question-item';
      item.innerHTML = `
        <span class="question-number">${index + 1}</span>
        <p>${question}</p>
      `;
      questionList.appendChild(item);
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const question = questionInput.value.trim();
    if (!question) {
      questionInput.focus();
      return;
    }

    const questions = getQuestions();
    questions.push(question);
    saveQuestions(questions);
    questionInput.value = '';
    renderQuestions();
  });

  renderQuestions();
});
