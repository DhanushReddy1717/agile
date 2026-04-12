document.addEventListener('DOMContentLoaded', () => {
  const storageKeys = ['quiz-question-bank-v2', 'quiz-question-bank-v1'];
  const form = document.getElementById('questionForm');
  const questionInput = document.getElementById('questionInput');
  const editingIndexInput = document.getElementById('editingIndex');
  const questionList = document.getElementById('questionList');
  const questionCount = document.getElementById('questionCount');
  const emptyState = document.getElementById('emptyState');
  const saveButton = document.getElementById('saveButton');
  const cancelButton = document.getElementById('cancelButton');

  const getQuestions = () => {
    for (const storageKey of storageKeys) {
      try {
        const storedValue = localStorage.getItem(storageKey);
        if (storedValue) {
          const parsedQuestions = JSON.parse(storedValue);
          if (Array.isArray(parsedQuestions)) {
            return parsedQuestions;
          }
        }
      } catch {
        // Ignore malformed data and fall through to the next key.
      }
    }

    return [];
  };

  const saveQuestions = (questions) => {
    const serializedQuestions = JSON.stringify(questions);

    storageKeys.forEach((storageKey) => {
      localStorage.setItem(storageKey, serializedQuestions);
    });
  };

  const resetForm = () => {
    editingIndexInput.value = '';
    questionInput.value = '';
    saveButton.textContent = 'Add Question';
    cancelButton.hidden = true;
  };

  const renderQuestions = () => {
    const questions = getQuestions();
    questionList.innerHTML = '';
    questionCount.textContent = `${questions.length} question${questions.length === 1 ? '' : 's'}`;
    emptyState.hidden = questions.length > 0;

    questions.forEach((question, index) => {
      const item = document.createElement('li');
      item.className = 'question-item';

      const label = document.createElement('span');
      label.className = 'question-number';
      label.textContent = index + 1;

      const body = document.createElement('div');
      body.className = 'question-body';

      const text = document.createElement('p');
      text.textContent = question;

      const actions = document.createElement('div');
      actions.className = 'item-actions';

      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'secondary small';
      editButton.textContent = 'Edit';
      editButton.addEventListener('click', () => {
        editingIndexInput.value = String(index);
        questionInput.value = question;
        saveButton.textContent = 'Update Question';
        cancelButton.hidden = false;
        questionInput.focus();
      });

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'danger small';
      deleteButton.textContent = 'Delete';
      deleteButton.addEventListener('click', () => {
        const updatedQuestions = getQuestions().filter((_, questionIndex) => questionIndex !== index);
        saveQuestions(updatedQuestions);
        if (editingIndexInput.value === String(index)) {
          resetForm();
        }
        renderQuestions();
      });

      actions.append(editButton, deleteButton);
      body.append(text, actions);
      item.append(label, body);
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
    const editingIndex = editingIndexInput.value === '' ? null : Number(editingIndexInput.value);

    if (editingIndex === null) {
      questions.push(question);
    } else {
      questions[editingIndex] = question;
    }

    saveQuestions(questions);
    resetForm();
    renderQuestions();
  });

  cancelButton.addEventListener('click', () => {
    resetForm();
  });

  renderQuestions();
});
