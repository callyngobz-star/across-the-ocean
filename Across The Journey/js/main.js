// Across The Ocean - Main JavaScript (Clean Version)

document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enter-btn');
  const landing = document.getElementById('landing');
  const chaptersScreen = document.getElementById('chapters-screen');

  // Enter the journey button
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

  // Chapter card clicks
  document.querySelectorAll('.chapter-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('locked')) return;

      const chapter = card.dataset.chapter;

      if (chapter === "1") window.location.href = "chapter1.html";
      if (chapter === "2") window.location.href = "chapter2.html";
      if (chapter === "3") window.location.href = "chapter3.html";
    });
  });

  // Update status when page loads
  updateChapterStatus();
});


// ----------------------------------------------
// CHAPTER STATUS LOGIC
// ----------------------------------------------
function updateChapterStatus() {
  const ch1Finished = localStorage.getItem('treasureHuntUnlock'); // set at end of Chapter 1
  const ch2Finished = localStorage.getItem('chapter3Unlock');     // set at end of Chapter 2

  const card1 = document.getElementById('card-1');
  const status1 = document.getElementById('status-1');
  const card2 = document.getElementById('card-2');
  const status2 = document.getElementById('status-2');
  const card3 = document.getElementById('card-3');
  const status3 = document.getElementById('status-3');

  const now = Date.now();

  // ---------- CHAPTER 1 ----------
  if (ch1Finished) {
    // Chapter 1 completed
    card1.classList.remove('locked');
    status1.textContent = "Completed ✓";
    status1.className = "chapter-status status-completed";
  } else {
    // Still available to play
    card1.classList.remove('locked');
    status1.textContent = "Available";
    status1.className = "chapter-status status-available";
  }

  // ---------- CHAPTER 2 ----------
  if (!ch1Finished) {
    // Chapter 1 not finished yet → Chapter 2 locked
    card2.classList.add('locked');
    status2.textContent = "Locked";
    status2.className = "chapter-status status-locked";
  } else {
    // Chapter 1 finished → check the 24h timer
    const unlockTime = parseInt(ch1Finished);

    if (now >= unlockTime) {
      // Timer finished
      card2.classList.remove('locked');

      if (ch2Finished) {
        status2.textContent = "Completed ✓";
        status2.className = "chapter-status status-completed";
      } else {
        status2.textContent = "Available";
        status2.className = "chapter-status status-available";
      }
    } else {
      // Still in countdown
      card2.classList.add('locked');
      status2.className = "chapter-status status-locked";
      startCountdown(status2, unlockTime, card2);
    }
  }

  // ---------- CHAPTER 3 ----------
  if (!ch2Finished) {
    // Chapter 2 not finished yet → Chapter 3 locked
    card3.classList.add('locked');
    status3.textContent = "Locked";
    status3.className = "chapter-status status-locked";
  } else {
    // Chapter 2 finished → check the 24h timer
    const unlockTime = parseInt(ch2Finished);

    if (now >= unlockTime) {
      // Timer finished
      card3.classList.remove('locked');
      status3.textContent = "Available";
      status3.className = "chapter-status status-available";
    } else {
      // Still in countdown
      card3.classList.add('locked');
      status3.className = "chapter-status status-locked";
      startCountdown(status3, unlockTime, card3);
    }
  }
}


// ----------------------------------------------
// COUNTDOWN FUNCTION
// ----------------------------------------------
function startCountdown(statusElement, unlockTime, cardElement) {
  function update() {
    const now = Date.now();
    const distance = unlockTime - now;

    if (distance <= 0) {
      // Time's up
      statusElement.textContent = "Available";
      statusElement.className = "chapter-status status-available";
      if (cardElement) cardElement.classList.remove('locked');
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
