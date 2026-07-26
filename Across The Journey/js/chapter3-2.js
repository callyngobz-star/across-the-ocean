// Chapter 3.2 – The Letter (Final clean version with simple transition)

const passwordInput = document.getElementById('password-input');
const passwordBtn = document.getElementById('password-btn');
const passwordError = document.getElementById('password-error');
const passwordScreen = document.getElementById('password-screen');
const letterScreen = document.getElementById('letter-screen');
const letterContent = document.getElementById('letter-content');
const finishBtn = document.getElementById('finish-btn');
const bgMusic = document.getElementById('bg-music');
const transition = document.getElementById('transition');

// Start music as soon as the page loads
window.addEventListener('DOMContentLoaded', () => {
  bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {});
});

// Password check
passwordBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
  const entered = passwordInput.value.trim().toLowerCase();

  if (entered === 'horizon') {
    passwordError.textContent = '';

    // Start fade to dark
    transition.classList.remove('hidden');
    transition.classList.add('active');

    // After fade, show the letter
    setTimeout(() => {
      passwordScreen.classList.add('hidden');
      letterScreen.classList.remove('hidden');

      // Fade the dark overlay away
      setTimeout(() => {
        transition.classList.remove('active');
        setTimeout(() => {
          transition.classList.add('hidden');
        }, 800);
      }, 100);

      showLetter();
    }, 900);

  } else {
    passwordError.textContent = 'Not quite... try again.';
    passwordInput.value = '';
    passwordInput.focus();
  }
}

function showLetter() {
  letterContent.innerHTML = `
    <div class="title">A Happiest Birthday to You, Terence ❤️</div>

I’m not sure if I timed this perfectly, but I really hope these are the first words you read when you wake up this morning.

And if they aren’t… /dramatic pout/.

I hope you're enjoying your vacation (assuming you actually went on the vacation you were planning).

More than that, I hope this year brings you an abundance of joy, laughter, good health, exciting adventures, and countless moments that make you stop and think, "Yeah, life is pretty great."

And if life happens to hand you lemons, please save a few for me. I make a killer blueberry-lemon scone. Well... I will make a killer blueberry-lemon scone once I successfully master the dairy-free, gluten-free version.

I don't really have any profound words of wisdom to offer you.

Instead, I'll offer blessings.

May the things you work hard for find their way to you.
May opportunities arrive at the right time.
May your dreams feel a little closer this year.
May the people you love remind you often how much you matter.
And may you never lose that wonderful ability you have to make me smile.

I hope you continue to chase the things that excite you, learn new things, take chances, and create stories worth telling.

Keep making every year count.
Grow older.
And grow into the beautiful human being I know you're becoming.

The game has served its purpose now.
But just because the game ends doesn't mean the journey does.

If anything, I think the most interesting chapters happen after the credits roll.

And while distance may still exist between us for now, I have every intention of finding new ways to shrink it.

One adventure at a time.

So today, I celebrate with you, as you celebrate yourself.

I wish I could eat something delicious with you.
Laugh loudly.
Make memories.
Spoil you with kisses...

Happy Birthday, Terence.

May this year be kind to you, adventurous enough and just chaotic enough to keep things entertaining.

<div class="signature">With affection,<br>Ms Amu</div>

<div class="the-end">THE END ❤️</div>
  `;
}

// Close letter
finishBtn.addEventListener('click', () => {
  window.location.href = "index.html";
});