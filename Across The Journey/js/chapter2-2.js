// Chapter 2.2 – Treasure Hunt (FINAL COMPLETE VERSION)

const passwordInput = document.getElementById('password-input');
const passwordBtn = document.getElementById('password-btn');
const passwordError = document.getElementById('password-error');
const passwordScreen = document.getElementById('password-screen');
const unlockTransition = document.getElementById('unlock-transition');
const gameScreen = document.getElementById('game-screen');

const narrationText = document.getElementById('narration-text');
const nextBtn = document.getElementById('next-btn');
const choicesDiv = document.getElementById('choices');

const bgMusic = document.getElementById('bg-music');
const unlockSound = document.getElementById('unlock-sound');

// ---------- STATE ----------
let currentLine = 0;
let currentLines = [];
let onNarrationEnd = null;

let visited = {
  tavern: false,
  inn: false,
  pawn: false
};

let chestOpened = false;

// ---------- PASSWORD ----------
passwordBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
  const entered = passwordInput.value.trim().toLowerCase();
  if (entered === 'eternity') {
    passwordError.textContent = '';
    startUnlock();
  } else {
    passwordError.textContent = 'The hands have not yet arrived...';
    passwordInput.value = '';
    passwordInput.focus();
  }
}

function startUnlock() {
  passwordScreen.classList.add('hidden');
  unlockTransition.classList.remove('hidden');

  unlockSound.volume = 0.7;
  unlockSound.play();

  setTimeout(() => {
    unlockTransition.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    startTownIntro();
  }, 2200);
}

// ---------- NARRATION SYSTEM ----------
function playNarration(lines, callback) {
  currentLines = lines;
  currentLine = 0;
  onNarrationEnd = callback || null;
  nextBtn.classList.remove('hidden');
  choicesDiv.classList.add('hidden');
  showLine();
}

function showLine() {
  if (currentLine >= currentLines.length) {
    nextBtn.classList.add('hidden');
    if (onNarrationEnd) onNarrationEnd();
    return;
  }

  narrationText.classList.remove('visible');

  setTimeout(() => {
    narrationText.textContent = currentLines[currentLine];
    narrationText.classList.add('visible');
    currentLine++;
  }, 250);
}

nextBtn.addEventListener('click', showLine);

// ---------- TOWN INTRO ----------
function startTownIntro() {
  bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {});

  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.65), rgba(15,5,10,0.75)), url('../images/town.jpg')`;

  const dayLines = [
    "You arrive in the eastern town, famous for its trade.",
    "The streets are crowded with elves, humans, dwarves, and travellers from distant lands.",
    "Some are honest.",
    "Some are not.",
    "And some would do anything for a few coins.",
    "Remember, Adventurer, you are here to find my missing chest.",
    "Some chests are easy to obtain. (Bronze)",
    "Some require more effort. (Silver)",
    "And some come at a great cost. (Gold)",
    "Trust your instincts.",
    "You venture deeper into town, searching for clues."
  ];

  playNarration(dayLines, () => {
    gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;

    const nightLines = [
      "Without noticing, the day slips away.",
      "Night has fallen.",
      "You look around for someone who might help.",
      "Ahead of you is a lively tavern. Laughter and singing spill out onto the street.",
      "To your left is a luxurious inn, lit by soft lanterns and draped in crimson curtains.",
      "Across the road is a pawn shop, preparing to close for the evening.",
      "Each location contains a chest.",
      "You may visit all three places.",
      "But in the end...",
      "You may only open one chest.",
      "Choose wisely, Adventurer.",
      "Where do you go?"
    ];

    playNarration(nightLines, showLocationChoices);
  });
}

// ---------- LOCATION CHOICES ----------
function showLocationChoices() {
  if (chestOpened) {
    continueStory(true);
    return;
  }

  // Clear previous text and show the question
  narrationText.textContent = "Where do you go?";
  narrationText.classList.add('visible');

  let buttons = '';

  if (!visited.tavern) buttons += `<button class="choice-btn" data-location="tavern">The Tavern</button>`;
  if (!visited.inn)    buttons += `<button class="choice-btn" data-location="inn">The Inn</button>`;
  if (!visited.pawn)   buttons += `<button class="choice-btn" data-location="pawn">The Pawn Shop</button>`;

  if (visited.tavern && visited.inn && visited.pawn && !chestOpened) {
    buttons += `<button class="choice-btn" data-location="none">Continue without a chest</button>`;
  }

  choicesDiv.innerHTML = buttons;
  choicesDiv.classList.remove('hidden');
  nextBtn.classList.add('hidden');

  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const location = btn.dataset.location;
      choicesDiv.classList.add('hidden');

      if (location === 'tavern') enterTavern();
      else if (location === 'inn') enterInn();
      else if (location === 'pawn') enterPawnShop();
      else if (location === 'none') continueStory(false);
    });
  });
}

// ---------- TAVERN ----------
function enterTavern() {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.7), rgba(15,5,10,0.8)), url('../images/tavern.jpg')`;

  playNarration([
    "You head towards the noise of the tavern.",
    "The moment you enter, conversations falter.",
    "Some patrons eye you suspiciously. Others simply seem curious.",
    "Ignoring the stares, you make your way to the bar.",
    "Now, how do you want to play this?"
  ], () => {
    choicesDiv.innerHTML = `
      <button class="choice-btn" data-action="tip">Tip the barkeep for information</button>
      <button class="choice-btn" data-action="orc">Ask the Orc Lady</button>
    `;
    choicesDiv.classList.remove('hidden');

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        choicesDiv.classList.add('hidden');
        if (btn.dataset.action === 'tip') tipBarkeep();
        else askOrcLady();
      });
    });
  });
}

function tipBarkeep() {
  playNarration([
    'You: "A little information for a little coin?"',
    'Barkeep: glances at the coin "Depends on the information."',
    'You: "I\'m looking for a chest."',
    'Barkeep: "Funny. So are a lot of people."',
    "You slide over another coin.",
    'Barkeep: "Kitchen. Back door. Don\'t get caught."',
    "The barkeep discreetly points you towards the kitchen."
  ], enterStorage);
}

function askOrcLady() {
  visited.tavern = true;

  playNarration([
    'You: "Excuse me, have you seen a chest?"',
    'Orc: "Who\'s asking?"',
    'You: "Just a traveller."',
    'Orc: "Wrong answer."',
    "The orc stands.",
    "You quickly realise you've asked the wrong person.",
    "Moments later you're escorted out of the tavern."
  ], () => {
    gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
    showLocationChoices();
  });
}

function enterStorage() {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.75), rgba(15,5,10,0.85)), url('../images/storage.jpg')`;

  playNarration([
    "You slip through the back and find yourself in a storage room.",
    "Barrels line the walls. Crates are stacked to the ceiling.",
    "And tucked away in a corner are several treasure chests.",
    "One catches your eye.",
    "You've found a Bronze Chest.",
    "If you open it, the Silver and Gold Chests will disappear forever.",
    "Do you wish to open it?"
  ], () => {
    choicesDiv.innerHTML = `
      <button class="choice-btn" data-action="open">Open the Bronze Chest</button>
      <button class="choice-btn" data-action="leave">Leave it alone</button>
    `;
    choicesDiv.classList.remove('hidden');

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        choicesDiv.classList.add('hidden');
        if (btn.dataset.action === 'open') openBronzeChest();
        else {
          gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
          showLocationChoices();
        }
      });
    });
  });
}

function openBronzeChest() {
  chestOpened = true;

  playNarration([
    "You open the Bronze Chest.",
    "Inside you find something unexpected...",
    "Your reward is ready."
  ], () => {
    narrationText.innerHTML = `
      <p style="margin-bottom: 1.5rem;">You have claimed the Bronze Chest.</p>
      <a href="https://drive.google.com/drive/folders/1uJ_fL7CPUeAUGZujRvpPfmg2ISsGaluZ?usp=drive_link" target="_blank"
         style="color:#fecdd3; font-size:1.2rem; text-decoration:underline;">
         Open your Bronze reward
      </a>`;
    narrationText.classList.add('visible');

    nextBtn.textContent = "Continue the story";
    nextBtn.classList.remove('hidden');
    nextBtn.onclick = () => {
      nextBtn.onclick = null;
      nextBtn.classList.add('hidden');
      continueStory(true);
    };
  });
}

// ---------- THE INN ----------
function enterInn() {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.7), rgba(15,5,10,0.8)), url('../images/inn.jpg')`;

  playNarration([
    "You enter the luxurious inn.",
    "The lobby smells of polished wood and expensive perfume.",
    "Wealthy merchants chat quietly by the fireplace while servants move about carrying luggage.",
    "Behind the reception desk sits a tired-looking human man.",
    "The dark circles under his eyes suggest he hasn't had a peaceful day in quite some time.",
    "You approach the desk."
  ], startReceptionistDialogue);
}

function startReceptionistDialogue() {
  playNarration([
    'You: "I\'m looking for a chest."',
    "The receptionist freezes.",
    "His eyes dart to the sword at your side. Then to your face. Then back to the sword.",
    'Receptionist: "Please tell me you\'re not another one."',
    'You: "Another what?"',
    'Receptionist: "Treasure hunter."',
    "He rubs his temples.",
    'Receptionist: "Three this week."',
    'You: "And?"',
    'Receptionist: "The first threatened to stab me."',
    "He raises one finger.",
    'Receptionist: "The second challenged me to a duel."',
    "A second finger.",
    'Receptionist: "The third tried to seduce me."',
    "A third finger.",
    'Receptionist: "I still don\'t know which one was worse."',
    "You struggle not to laugh.",
    'You: "Rough week."',
    'Receptionist: "I\'m a receptionist. Somehow I\'ve become a quest boss."',
    "He lets out a long sigh.",
    'Receptionist: "Look, I earn three silver a day. Whatever is hidden down there isn\'t worth getting stabbed over."',
    "He reaches beneath the desk and places a brass key on the counter.",
    'Receptionist: "Basement. Last door on the left."',
    'You: "You\'re just giving me the key?"',
    'Receptionist: "If you\'re the sort of adventurer who fights monsters for a living, I\'m certainly not stopping you."',
    "He slides the key closer.",
    'Receptionist: "And if anyone asks..."',
    'You: "I found it myself?"',
    'Receptionist: "Now you\'re catching on."',
    "You descend into the basement.",
    "The key turns easily."
  ], enterTreasureRoom);
}

function enterTreasureRoom() {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.75), rgba(15,5,10,0.85)), url('../images/treasure.jpg')`;

  playNarration([
    "The room beyond is filled with treasures.",
    "Ancient relics rest on dusty shelves.",
    "Scrolls lie stacked in forgotten corners.",
    "Gold glitters beneath lantern light.",
    "But one object immediately catches your attention.",
    "A Silver Chest.",
    "You've found a Silver Chest.",
    "This chest will cost you.",
    "Do you wish to open it?"
  ], () => {
    choicesDiv.innerHTML = `
      <button class="choice-btn" data-action="yes">Yes</button>
      <button class="choice-btn" data-action="no">No</button>
    `;
    choicesDiv.classList.remove('hidden');

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        choicesDiv.classList.add('hidden');
        if (btn.dataset.action === 'yes') showSilverCost();
        else {
          gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
          showLocationChoices();
        }
      });
    });
  });
}

function showSilverCost() {
  playNarration([
    "The cost of the Silver Chest is as follows:",
    "Create a Spotify playlist for me."
  ], () => {
    choicesDiv.innerHTML = `
      <button class="choice-btn" data-action="playlist">Create a Spotify playlist</button>
      <button class="choice-btn" data-action="cancel">Cancel this chest</button>
    `;
    choicesDiv.classList.remove('hidden');

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        choicesDiv.classList.add('hidden');
        if (btn.dataset.action === 'playlist') showPlaylistForm();
        else {
          gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
          showLocationChoices();
        }
      });
    });
  });
}

function showPlaylistForm() {
  narrationText.innerHTML = `
    <div style="text-align:left; max-width:420px; margin:0 auto;">
      <p style="margin-bottom:1rem; font-size:1.15rem;">Paste your Spotify playlist link:</p>
      <input type="text" id="playlist-input" placeholder="https://open.spotify.com/playlist/..."
             style="width:100%; padding:0.8rem; margin-bottom:1rem; border-radius:8px; border:1px solid #e11d48; background:rgba(0,0,0,0.4); color:#fecdd3;">
      <button id="submit-playlist" class="dark-btn" style="width:100%;">Submit Playlist</button>
      <p id="form-status" style="margin-top:0.8rem; color:#fb7185;"></p>
    </div>`;
  narrationText.classList.add('visible');
  nextBtn.classList.add('hidden');

  document.getElementById('submit-playlist').addEventListener('click', async () => {
    const link = document.getElementById('playlist-input').value.trim();
    const status = document.getElementById('form-status');
    if (!link) return status.textContent = "Please paste a link.";

    status.textContent = "Sending...";
    try {
      const res = await fetch("https://formspree.io/f/mojgpkak", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ type: "Silver Chest - Spotify Playlist", playlist: link })
      });
      if (res.ok) openSilverChest();
      else status.textContent = "Something went wrong. Try again.";
    } catch {
      status.textContent = "Something went wrong. Try again.";
    }
  });
}

function openSilverChest() {
  chestOpened = true;
  narrationText.innerHTML = `
    <p style="margin-bottom:1.5rem;">You have claimed the Silver Chest.</p>
    <a href="https://drive.google.com/drive/folders/1W6nb1B9oBdReO8fbX3qNPHIskiIQ1cn-?usp=drive_link" target="_blank"
       style="color:#fecdd3; font-size:1.2rem; text-decoration:underline;">
       Open your Silver reward
    </a>`;
  narrationText.classList.add('visible');

  nextBtn.textContent = "Continue the story";
  nextBtn.classList.remove('hidden');
  nextBtn.onclick = () => {
    nextBtn.onclick = null;
    nextBtn.classList.add('hidden');
    continueStory(true);
  };
}

// ---------- PAWN SHOP ----------
function enterPawnShop() {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.7), rgba(15,5,10,0.8)), url('../images/pawn.jpg')`;

  playNarration([
    "You enter the pawn shop.",
    "A smartly dressed elf greets you."
  ], () => {
    playNarration([
      'Elf: "Welcome. Looking to buy or sell?"',
      'You: "I\'m looking for a chest."',
      "The elf smiles.",
      'Elf: "Ah. A chest... seems that\'s the only reason adventurers come to my shop these days."',
      'You: "You know where it is?"',
      'Elf: "Of course."',
      "The elf eyes you with boredom.",
      'Elf: "There is a problem with this chest. I wasted my coin buying it out of curiosity."',
      'You: "What is the problem?"',
      'Elf: "Opening it."',
      "He leans forward.",
      'Elf: "It seems to require certain conditions to be met. Now please go away so I can go about my business."',
      "He starts polishing an item, ignoring you.",
      'You: "What if I can open it?"',
      "He looks up at you.",
      'Elf: "Then the chest is yours."',
      "The elf disappears into the back room and returns carrying an ornate chest.",
      "You've found a Gold Chest.",
      "Do you wish to open it?"
    ], () => {
      choicesDiv.innerHTML = `
        <button class="choice-btn" data-action="yes">Yes</button>
        <button class="choice-btn" data-action="no">No</button>
      `;
      choicesDiv.classList.remove('hidden');

      document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          choicesDiv.classList.add('hidden');
          if (btn.dataset.action === 'yes') showGoldConditions();
          else {
            gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
            showLocationChoices();
          }
        });
      });
    });
  });
}

function showGoldConditions() {
  playNarration([
    "These are the conditions to open the Gold Chest:"
  ], () => {
    choicesDiv.innerHTML = `
      <button class="choice-btn" data-action="photo">Send a picture of you</button>
      <button class="choice-btn" data-action="other">Other (Specify)</button>
      <button class="choice-btn" data-action="cancel">Cancel this chest</button>
    `;
    choicesDiv.classList.remove('hidden');

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        choicesDiv.classList.add('hidden');
        const action = btn.dataset.action;

        if (action === 'photo') showPhotoForm();
        else if (action === 'other') showOtherForm();
        else {
          gameScreen.style.backgroundImage = `linear-gradient(rgba(10,3,8,0.7), rgba(10,3,8,0.8)), url('../images/townnight.jpg')`;
          showLocationChoices();
        }
      });
    });
  });
}

function showPhotoForm() {
  narrationText.innerHTML = `
    <div style="text-align:left; max-width:420px; margin:0 auto;">
      <p style="margin-bottom:1rem;">Send a picture of yourself (paste an image link):</p>
      <input type="text" id="photo-input" placeholder="https://..."
             style="width:100%; padding:0.8rem; margin-bottom:1rem; border-radius:8px; border:1px solid #e11d48; background:rgba(0,0,0,0.4); color:#fecdd3;">
      <button id="submit-photo" class="dark-btn" style="width:100%;">Submit Picture</button>
      <p id="form-status" style="margin-top:0.8rem; color:#fb7185;"></p>
    </div>`;
  narrationText.classList.add('visible');
  nextBtn.classList.add('hidden');

  document.getElementById('submit-photo').addEventListener('click', async () => {
    const link = document.getElementById('photo-input').value.trim();
    const status = document.getElementById('form-status');
    if (!link) return status.textContent = "Please paste a link.";

    status.textContent = "Sending...";
    try {
      const res = await fetch("https://formspree.io/f/mojgpkak", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ type: "Gold Chest - Photo", photo: link })
      });
      if (res.ok) openGoldChest();
      else status.textContent = "Something went wrong. Try again.";
    } catch {
      status.textContent = "Something went wrong. Try again.";
    }
  });
}

function showOtherForm() {
  narrationText.innerHTML = `
    <div style="text-align:left; max-width:420px; margin:0 auto;">
      <p style="margin-bottom:1rem;">Describe what you will offer as payment:</p>
      <textarea id="other-input" rows="4" placeholder="Your offer..."
                style="width:100%; padding:0.8rem; margin-bottom:1rem; border-radius:8px; border:1px solid #e11d48; background:rgba(0,0,0,0.4); color:#fecdd3;"></textarea>
      <button id="submit-other" class="dark-btn" style="width:100%;">Submit Offer</button>
      <p id="form-status" style="margin-top:0.8rem; color:#fb7185;"></p>
    </div>`;
  narrationText.classList.add('visible');
  nextBtn.classList.add('hidden');

  document.getElementById('submit-other').addEventListener('click', async () => {
    const offer = document.getElementById('other-input').value.trim();
    const status = document.getElementById('form-status');
    if (!offer) return status.textContent = "Please write your offer.";

    status.textContent = "Sending...";
    try {
      const res = await fetch("https://formspree.io/f/mojgpkak", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ type: "Gold Chest - Other Offer", offer: offer })
      });
      if (res.ok) openGoldChest();
      else status.textContent = "Something went wrong. Try again.";
    } catch {
      status.textContent = "Something went wrong. Try again.";
    }
  });
}

function openGoldChest() {
  chestOpened = true;
  narrationText.innerHTML = `
    <p style="margin-bottom:1.5rem;">You have claimed the Gold Chest.</p>
    <a href="https://drive.google.com/drive/folders/12SYUlAK7e81XAT6nyNTCUCE3xaGXoEVi?usp=drive_link" target="_blank"
       style="color:#fecdd3; font-size:1.2rem; text-decoration:underline;">
       Open your Gold reward
    </a>`;
  narrationText.classList.add('visible');

  nextBtn.textContent = "Continue the story";
  nextBtn.classList.remove('hidden');
  nextBtn.onclick = () => {
    nextBtn.onclick = null;
    nextBtn.classList.add('hidden');
    continueStory(true);
  };
}

// ---------- ENDING + COUNTDOWN ----------
function continueStory(openedChest) {
  gameScreen.style.backgroundImage = `linear-gradient(rgba(15,5,10,0.8), rgba(15,5,10,0.9)), url('../images/townnight.jpg')`;

  const finalLines = openedChest ? [
    "You've found a chest.",
    "Truly, you may be the greatest adventurer ever to walk these lands.",
    "But your journey is far from over.",
    "Your carriage awaits.",
    "However...",
    "It will not be returning to the Adventurer's Guild.",
    "Instead, it will take you somewhere unknown.",
    "A place where I am waiting.",
    "So climb aboard, Adventurer.",
    "And come meet me there."
  ] : [
    "How disappointing, that you could not find my chest.",
    "I guess not every mission will be a success.",
    "But your journey is far from over.",
    "Your carriage awaits.",
    "However...",
    "It will not be returning to the Adventurer's Guild.",
    "Instead, it will take you somewhere unknown.",
    "A place where I am waiting.",
    "So climb aboard, Adventurer.",
    "And come meet me there."
  ];

  playNarration(finalLines, showQuestComplete);
}

function showQuestComplete() {
  if (!localStorage.getItem('chapter3Unlock')) {
    const targetTime = new Date().getTime() + (24 * 60 * 60 * 1000);
    localStorage.setItem('chapter3Unlock', targetTime);
  }

  narrationText.innerHTML = `
    <div style="text-align: center; margin-top: 1rem;">
      <p style="font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #fecdd3; margin-bottom: 0.6rem;">
        Quest Complete: Treasure Hunt
      </p>
      <p style="font-size: 1.15rem; color: #f9a8d4; margin-bottom: 1.8rem;">
        Next Quest: A Surprise Waits Here
      </p>
      <div id="countdown" style="font-size: 1.4rem; color: #fecdd3; letter-spacing: 0.04em;"></div>
    </div>
  `;
  narrationText.classList.add('visible');
  nextBtn.classList.add('hidden');

  startChapter3Countdown();
}

function startChapter3Countdown() {
  const unlockTime = parseInt(localStorage.getItem('chapter3Unlock'));

  function update() {
    const now = new Date().getTime();
    const distance = unlockTime - now;
    const el = document.getElementById('countdown');
    if (!el) return;

    if (distance <= 0) {
      el.innerHTML = "The next chapter is ready.";
      return;
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    el.innerHTML = `${hours}h ${minutes}m ${seconds}s remaining`;
  }

  update();
  setInterval(update, 1000);
}