// Chapter 1.2 – Field of Calmness (Complete + Fixed)

const passwordInput = document.getElementById('password-input');
const passwordBtn = document.getElementById('password-btn');
const passwordError = document.getElementById('password-error');
const passwordScreen = document.getElementById('password-screen');
const doorTransition = document.getElementById('door-transition');
const fieldScreen = document.getElementById('field-screen');
const galleryScreen = document.getElementById('gallery-screen');

const narrationText = document.getElementById('narration-text');
const nextBtn = document.getElementById('next-btn');
const choicesDiv = document.getElementById('choices');

const bgMusic = document.getElementById('bg-music');
const doorSound = document.getElementById('door-sound');

// Gallery elements
const galleryImage = document.getElementById('gallery-image');
const prevBtn = document.getElementById('prev-btn');
const nextImgBtn = document.getElementById('next-img-btn');
const imageCounter = document.getElementById('image-counter');
const backToFieldBtn = document.getElementById('back-to-field');

const images = [
  'images/waterfall1.jpg',
  'images/waterfall.jpg',
  'images/waterfall2.jpg',
  'images/waterfall3.png'
];
let currentImage = 0;

// State
let currentLine = 0;
let isEnding = false;
let currentPath = "field"; // field | choice1 | ending

// ---------- PASSWORD ----------
passwordBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
  const entered = passwordInput.value.trim().toLowerCase();
  if (entered === 'peony') {
    passwordError.textContent = '';
    openDoor();
  } else {
    passwordError.textContent = 'That is not the flower that holds my heart...';
    passwordInput.value = '';
    passwordInput.focus();
  }
}

function openDoor() {
  passwordScreen.classList.add('hidden');
  doorTransition.classList.remove('hidden');

  doorSound.volume = 0.6;
  doorSound.play();

  setTimeout(() => {
    doorTransition.classList.add('open');
  }, 100);

  setTimeout(() => {
    doorTransition.classList.add('hidden');
    fieldScreen.classList.remove('hidden');
    startField();
  }, 2000);
}

// ---------- NARRATION DATA ----------
const fieldLines = [
  "Welcome to the Field of Calmness.",
  "Before you set off on your adventure, take a moment for yourself.",
  "There will be plenty of time for quests, mysteries, and difficult choices later.",
  "For now, simply breathe.",
  "Feel the gentle breeze brushing against your skin.",
  "Listen to the rustling leaves dancing in the trees.",
  "Wildflowers sway across the endless field, painting the landscape in vibrant colours.",
  "Somewhere in the distance, you hear the soothing sound of flowing water.",
  "Take a deep breath.",
  "And another.",
  "There is no rush here.",
  "Now tell me, Adventurer...",
  "How would you like to relax?"
];

const choice1Lines = [
  "You lower yourself onto the soft bed of wildflowers and gaze up at the endless blue sky above.",
  "White clouds drift lazily overhead, taking on strange and wonderful shapes.",
  "One looks like a dragon soaring through the heavens.",
  "Another resembles a castle floating among the clouds.",
  "For a while, you simply watch.",
  "The warmth of the sun kisses your skin, and the scent of fresh grass and flowers fills the air.",
  "The worries you carried with you seem a little lighter now, as though the wind has gently carried them away.",
  "A butterfly flutters past, dancing from flower to flower without a care in the world.",
  "Perhaps this is what peace feels like.",
  "You close your eyes for a moment and listen.",
  "The birds sing.",
  "The water flows.",
  "The world continues on around you."
];

const endingLines = [
  "Your time to relax has come to an end, Adventurer.",
  "Return to the Adventurer's Guild tomorrow.",
  "A carriage will be waiting to take you on your next quest...",
  "A Treasure Hunt.",
  "Until then, rest well."
];

let lines = [...fieldLines];

// ---------- FIELD START ----------
function startField() {
  bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {});
  currentPath = "field";
  currentLine = 0;
  lines = [...fieldLines];
  showLine();
}

// ---------- SHOW LINE ----------
function showLine() {
  if (currentLine >= lines.length) {
    handleEndOfLines();
    return;
  }

  narrationText.classList.remove('visible');

  setTimeout(() => {
    narrationText.textContent = lines[currentLine];
    narrationText.classList.add('visible');
    currentLine++;
    nextBtn.classList.remove('hidden');
  }, 250);
}

function handleEndOfLines() {
  nextBtn.classList.add('hidden');

  if (currentPath === "field") {
    // Finished intro narration → show choices
    choicesDiv.classList.remove('hidden');
  } 
  else if (currentPath === "choice1") {
    // Finished Choice 1 → go to ending
    setTimeout(() => {
      startEnding();
    }, 900);
  } 
  else if (currentPath === "ending") {
    // Finished ending → show Quest Complete
    showQuestComplete();
  }
}

// Continue button
nextBtn.addEventListener('click', showLine);

// ---------- CHOICES ----------
document.querySelectorAll('.choice-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const choice = btn.dataset.choice;
    choicesDiv.classList.add('hidden');
    nextBtn.classList.add('hidden');

    if (choice === "1") {
      startChoice1();
    } else {
      startChoice2();
    }
  });
});

function startChoice1() {
  currentPath = "choice1";
  currentLine = 0;
  lines = [...choice1Lines];
  showLine();
}

function startChoice2() {
  fieldScreen.classList.add('hidden');
  galleryScreen.classList.remove('hidden');
  showImage(0);
}

// ---------- GALLERY ----------
function showImage(index) {
  currentImage = index;
  galleryImage.src = images[currentImage];
  imageCounter.textContent = `${currentImage + 1} / ${images.length}`;
}

prevBtn.addEventListener('click', () => {
  const newIndex = (currentImage - 1 + images.length) % images.length;
  showImage(newIndex);
});

nextImgBtn.addEventListener('click', () => {
  const newIndex = (currentImage + 1) % images.length;
  showImage(newIndex);
});

backToFieldBtn.addEventListener('click', () => {
  galleryScreen.classList.add('hidden');
  fieldScreen.classList.remove('hidden');

  // After returning from gallery → start ending
  setTimeout(() => {
    startEnding();
  }, 600);
});

// ---------- ENDING ----------
function startEnding() {
  currentPath = "ending";
  currentLine = 0;
  lines = [...endingLines];
  choicesDiv.classList.add('hidden');
  nextBtn.classList.remove('hidden');
  showLine();
}

function showQuestComplete() {
  const completeHTML = `
    <div style="margin-top: 1.5rem; text-align: center;">
      <p style="font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; color: #f9a8d4; margin-bottom: 0.75rem;">
        Quest Complete: Field of Calmness
      </p>
      <p style="font-size: 1.2rem; color: #f5d0e8; margin-bottom: 1.5rem;">
        Next Quest: The Treasure Hunt
      </p>
      <div id="countdown" style="font-size: 1.4rem; color: #f9a8d4; letter-spacing: 0.04em;"></div>
    </div>
  `;

  narrationText.innerHTML = completeHTML;
  narrationText.classList.add('visible');
  nextBtn.classList.add('hidden');

  startCountdown();
}

// ---------- 24 HOUR COUNTDOWN ----------
function startCountdown() {
  if (!localStorage.getItem('treasureHuntUnlock')) {
    const targetTime = new Date().getTime() + (24 * 60 * 60 * 1000);
    localStorage.setItem('treasureHuntUnlock', targetTime);
  }

  const unlockTime = parseInt(localStorage.getItem('treasureHuntUnlock'));

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = unlockTime - now;
    const countdownEl = document.getElementById('countdown');

    if (!countdownEl) return;

    if (distance <= 0) {
      countdownEl.innerHTML = "The carriage has arrived.";
      return;
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${hours}h ${minutes}m ${seconds}s remaining`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}