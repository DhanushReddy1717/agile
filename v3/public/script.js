document.addEventListener('DOMContentLoaded', () => {
  const questionList = document.getElementById('questionList');
  const questionCount = document.getElementById('questionCount');
  const emptyState = document.getElementById('emptyState');

  const questions = [
    'What is the capital of France?',
    'Which planet is known as the Red Planet?',
    'Who wrote the play Romeo and Juliet?',
    'What is the largest ocean on Earth?'
  ];

  const renderQuestions = () => {
    questionList.innerHTML = '';
    questionCount.textContent = `${questions.length} question${questions.length === 1 ? '' : 's'}`;
    emptyState.hidden = questions.length > 0;

    questions.forEach((question, index) => {
      const item = document.createElement('li');
      item.className = 'question-item';

      const label = document.createElement('span');
      label.className = 'question-number';
      label.textContent = index + 1;

      const text = document.createElement('p');
      text.textContent = question;

      item.append(label, text);
      questionList.appendChild(item);
    });
  };

  renderQuestions();
});
