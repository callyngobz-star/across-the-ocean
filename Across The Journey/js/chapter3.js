// Chapter 3 – Waiting For You (Intro)

const lines = [
  "You’re finally here.",
  "Every great adventurer deserves a rest after their journey.",
  "Take my hand. Let’s go to the next chapter together."
];

let currentLine = 0;

const narrationText = document.getElementById('narration-text');
const nextBtn = document.getElementById('next-btn');
const beginBtn = document.getElementById('begin-btn');
const bgMusic = document.getElementById('bg-music');

function showLine() {
  if (currentLine >= lines.length) return;

  narrationText.classList.remove('visible');

  setTimeout(() => {
    narrationText.textContent = lines[currentLine];
    narrationText.classList.add('visible');
    currentLine++;

    if (currentLine === lines.length) {
      nextBtn.classList.add('hidden');
      beginBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.remove('hidden');
    }
  }, 300);
}

// Start
window.addEventListener('DOMContentLoaded', () => {
  bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {});
  showLine();
});

nextBtn.addEventListener('click', showLine);

beginBtn.addEventListener('click', () => {
  window.location.href = "chapter3-2.html";
});