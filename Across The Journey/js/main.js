// Across The Ocean - Main JavaScript (Final)

document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enter-btn');
  const landing = document.getElementById('landing');
  const chaptersScreen = document.getElementById('chapters-screen');

  // Enter the journey
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      landing.classList.add('fade-out');

      setTimeout(() => {
        landing.style.display = 'none';
        chaptersScreen.classList.remove('hidden');
        setTimeout(() => {
          chaptersScreen.classList.add('visible');
          updateChapterStatus();
        }, 50);
      }, 700);
    });
  }

  // Chapter clicks
  document.querySelectorAll('.chapter-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('locked')) return;

      const chapter = card.dataset.chapter;

      if (chapter === "1") {
        window.location.href = "chapter1.html";
      } else if (chapter === "2") {
        window.location.href = "chapter2.html";
      } else if (chapter === "3") {
        window.location.href = "chapter3.html";
      }
    });
  });

  updateChapterStatus();
});

// ---------- UPDATE CHAPTER STATUS ----------
function updateChapterStatus() {
  const chapter1Done = localStorage.getItem('treasureHuntUnlock'); // set when Chapter 1 ends
  const chapter2Done = localStorage.getItem('chapter3Unlock');     // set when Chapter 2 ends

  const card1 = document.getElementById('card-1');
  const status1 = document.getElementById('status-1');
  const card2 = document.getElementById('card-2');
  const status2 = document.getElementById('status-2');
  const card3 = document.getElementById('card-3');
  const status3 = document.getElementById('status-3');

  // --- Chapter 1 ---
  if (chapter1Done) {
    card1.classList.remove('locked');
    status1.textContent = "Completed ✓";
    status1.className = "chapter-status status-completed";
  } else {
    status1.textContent = "Available";
    status1.className = "chapter-status status-available";
  }

  // --- Chapter 2 ---
  if (chapter1Done) {
    card2.classList.remove('locked');

    if (chapter2Done) {
      status2.textContent = "Completed ✓";
      status2.className = "chapter-status status-completed";
    } else {
      // Still in countdown from Chapter 1
      status2.className = "chapter-status status-available";
      startCountdown(status2, 'treasureHuntUnlock');
    }
  } else {
    card2.classList.add('locked');
    status2.textContent = "Locked";
    status2.className = "chapter-status status-locked";
  }

  // --- Chapter 3 ---
  if (chapter2Done) {
    card3.classList.remove('locked');
    status3.className = "chapter-status status-available";
    startCountdown(status3, 'chapter3Unlock');
  } else {
    card3.classList.add('locked');
    status3.textContent = "Locked";
    status3.className = "chapter-status status-locked";
  }
}

// Generic countdown function
function startCountdown(statusElement, storageKey) {
  const unlockTime = parseInt(localStorage.getItem(storageKey));

  function update() {
    const now = new Date().getTime();
    const distance = unlockTime - now;

    if (distance <= 0) {
      statusElement.textContent = "Available";
      statusElement.className = "chapter-status status-available";
      return;
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    statusElement.textContent = `${hours}h ${minutes}m ${seconds}s`;
  }

  update();
  setInterval(update, 1000);
}