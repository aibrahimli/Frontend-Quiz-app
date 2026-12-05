const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const subjectButtons = document.querySelectorAll('.subject-btn');

subjectButtons.forEach(button => {
  button.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
  });
});