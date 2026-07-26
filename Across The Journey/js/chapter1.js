// Chapter 1 – Intro

const lines = [
  "Welcome to our humble village, Adventurer.",
  "I am the Voice that will guide you on your journey.",
  "You may be wondering why you've been summoned here.",
  "There is indeed a mission waiting for you, but before we begin, I have a question.",
  "WISH", // special marker for the wish question
  "If you made a wish, perhaps it is a wish I can help make come true. We shall see.",
  "The journey ahead may be short, but every choice you make will shape your adventure.",
  "Choose wisely, but do not fear making the wrong decision.",
  "An adventure is not about having a fear of missing out, it is about discovering where each path leads.",
  "Now then...",
  "Are you ready to begin?"
];

let currentLine = 0;

const narrationText = document.getElementById('narration-text');
const nextBtn = document.getElementById('next-btn');
const beginBtn = document.getElementById('begin-btn');
const wishBox = document.getElementById('wish-box');
const wishInput = document.getElementById('wish-input');
const submitWishBtn = document.getElementById('submit-wish');
const wishStatus = document.getElementById('wish-status');

function showLine() {
  if (currentLine >= lines.length) return;

  const line = lines[currentLine];

  if (line === "WISH") {
    // Show the wish input
    narrationText.classList.remove('visible');
    nextBtn.classList.add('hidden');
    wishBox.classList.remove('hidden');
    return;
  }

  // Normal line
  narrationText.classList.remove('visible');

  setTimeout(() => {
    narrationText.textContent = line;
    narrationText.classList.add('visible');
  }, 200);

  currentLine++;

  // Last line → show Begin button
  if (currentLine === lines.length) {
    nextBtn.classList.add('hidden');
    beginBtn.classList.remove('hidden');
  } else {
    nextBtn.classList.remove('hidden');
  }
}

// Continue button
nextBtn.addEventListener('click', showLine);

// Wish submit
submitWishBtn.addEventListener('click', async () => {
  const wish = wishInput.value.trim();

  if (!wish) {
    wishStatus.textContent = "Please write a wish first.";
    return;
  }

  submitWishBtn.disabled = true;
  submitWishBtn.textContent = "Sending...";
  wishStatus.textContent = "";

  try {
    const response = await fetch("https://formspree.io/f/mojgpkak", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        wish: wish,
        message: "A wish from Across The Ocean"
      })
    });

    if (response.ok) {
      wishStatus.textContent = "Your wish has been received.";
      wishBox.classList.add('hidden');
      currentLine++; // move past the WISH marker
      showLine();
    } else {
      wishStatus.textContent = "Something went wrong. Please try again.";
      submitWishBtn.disabled = false;
      submitWishBtn.textContent = "Make this wish";
    }
  } catch (error) {
    wishStatus.textContent = "Something went wrong. Please try again.";
    submitWishBtn.disabled = false;
    submitWishBtn.textContent = "Make this wish";
  }
});

// Begin button
beginBtn.addEventListener('click', () => {
  window.location.href = "chapter1-2.html";
});

// Start the first line when the page loads
showLine();