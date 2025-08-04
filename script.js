let firstTime = true;

function checkAnswer(answer) {
  if (answer === 'I') {
    document.getElementById('question-box').classList.add('hidden');
    document.getElementById('follow-up').classList.remove('hidden');
    document.getElementById('follow-up').classList.add('show');
  } else {
    alert('Wrong! Try again.');
  }
}

function showFinalMessage() {
  document.getElementById('follow-up').classList.add('hidden');
  document.getElementById('final-message').classList.remove('hidden');
  document.getElementById('final-message').classList.add('show');
  document.getElementById('repeat-button').classList.remove('hidden');

  const finalText = document.getElementById('final-text');
  finalText.textContent = firstTime ? 'I MISS YOU :>' : 'I LOVE YOU';
  firstTime = false;
}

function repeatFlow() {
  document.getElementById('repeat-button').classList.add('hidden');
  document.getElementById('final-message').classList.add('hidden');
  document.getElementById('question-box').classList.remove('hidden');
  document.getElementById('question-box').classList.add('show');
}
