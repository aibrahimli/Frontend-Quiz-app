const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const subjectButtons = document.querySelectorAll('.subject-btn');

const questionNumber = document.querySelector('.question-number');
const questionText = document.querySelector('.question-text');
const progressFill = document.querySelector('.progress-fill');
const optionsSection = document.querySelector('.options-section');
const submitBtn = document.querySelector('.submit-btn');

const letters = ['A', 'B', 'C', 'D'];

let quizzes = [];
let questions = [];
let index = 0;
let score = 0;
let chosen = '';
let mode = 'submit'; 
fetch('./data.json')
  .then(res => res.json())
  .then(data => {
    quizzes = data.quizzes || [];
  })
  .catch(err => console.error(err));

subjectButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const topic = btn.querySelector('span').textContent.trim().toLowerCase();
    const quiz = quizzes.find(item => item.title.toLowerCase() === topic);
    if (!quiz) return;

    questions = quiz.questions;
    index = 0;
    score = 0;

    startScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    showQuestion();
  });
});

function clearOptions() {
  optionsSection.querySelectorAll('.option-btn').forEach(btn => btn.remove());
}

function showQuestion() {
  const current = questions[index];
  chosen = '';
  mode = 'submit';

  questionNumber.textContent = `Question ${index + 1} of ${questions.length}`;
  questionText.textContent = current.question;
  progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
  submitBtn.textContent = 'Submit answer';
  clearOptions();

  current.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = letters[i];

    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = option;

    btn.append(letterSpan, textSpan);

    btn.addEventListener('click', () => {
      if (mode !== 'submit') return;
      chosen = option;
      optionsSection.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });

    optionsSection.insertBefore(btn, submitBtn);
  });
}

function checkAnswer() {
  if (!chosen) return;

  const correct = questions[index].answer;
  if (chosen === correct) score++;

  optionsSection.querySelectorAll('.option-btn').forEach(btn => {
    const text = btn.querySelector('.option-text').textContent;
    btn.disabled = true;
    if (text === correct) {
      btn.classList.add('correct');
    } else if (text === chosen) {
      btn.classList.add('wrong');
    }
  });

  submitBtn.textContent = index + 1 < questions.length ? 'Next question' : 'View score';
  mode = 'next';
}

function showResult() {
  questionNumber.textContent = 'Quiz completed';
  questionText.textContent = `You scored ${score} out of ${questions.length}`;
  progressFill.style.width = '100%';
  clearOptions();
  submitBtn.textContent = 'Play again';
  mode = 'restart';
}

submitBtn.addEventListener('click', () => {
  if (mode === 'submit') {
    checkAnswer();
  } else if (mode === 'next') {
    index++;
    if (index < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  } else {
    questionScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
  }
});
