// Chapter 2 – Intro (Clean version)

const lines = [
  "Welcome back, Adventurer.",
  "I trust you enjoyed your rest.",
  "Today, I have a special mission for you.",
  "A rather valuable treasure of mine has gone missing.",
  "A week ago, a group of bandits raided our village.",
  "Amid the chaos, they stole a chest belonging to me and vanished without a trace.",
  "Naturally, I couldn't let that stand.",
  "So I sent one of my spies to investigate.",
  "Their report arrived this morning.",
  "The chest is being hidden in a village to the east.",
  "Conveniently, I have already prepared a carriage for your journey.",
  "Now listen carefully, Adventurer.",
  "What awaits you may not be exactly what it seems.",
  "Keep your eyes open.",
  "Trust your instincts.",
  "And remember...",
  "Every choice matters.",
  "Are you ready?"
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
      // Last line → show "I'm ready" button
      nextBtn.classList.add('hidden');
      beginBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.remove('hidden');
    }
  }, 250);
}

// Start when page loads
window.addEventListener('DOMContentLoaded', () => {
  // Play music
  if (bgMusic) {
    bgMusic.volume = 0.4;
    bgMusic.play().catch(() => {});
  }

  // Show first line
  showLine();
});

// Continue button
if (nextBtn) {
  nextBtn.addEventListener('click', showLine);
}

// Begin button
if (beginBtn) {
  beginBtn.addEventListener('click', () => {
    window.location.href = "chapter2-2.html";
  });
}
