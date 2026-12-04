<<<<<<< HEAD
// ==========================================
// PARTIE 1 : Sélection et modification du DOM
// ==========================================

// Exercice 1.1 : Premiers pas
const subtitle = document.getElementById('subtitle');
subtitle.textContent = 'Sélectionne ton humeur pour découvrir ta playlist ! 🎧';
subtitle.style.color = '#7C3AED';

const header = document.getElementById('header');
header.classList.add('animated');

// Exercice 1.2 : Bascule de thème (mode nuit / mode jour)
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark ? '☀️ Mode jour' : '🌙 Mode nuit';
});

// Exercice 1.3 : Compteur d'humeur
let moodCount = 0;
const moodCountSpan = document.getElementById('mood-count');

function incrementMoodCount() {
  moodCount++;
  moodCountSpan.textContent = moodCount;
  if (moodCount > 5) {
    console.log("Tu changes d'humeur beaucoup aujourd'hui ! 🎭");
  }
}

// ==========================================
// PARTIE 2 : Création dynamique et playlists
// ==========================================

// Exercice 2.1 : Tableau des humeurs
const moods = [
  { emoji: '😄', label: 'Joyeux', color: '#FEF08A', playlist: 'Bangers & Summer Hits' },
  { emoji: '😢', label: 'Mélancolique', color: '#BFDBFE', playlist: 'Slow & Chill Vibes' },
  { emoji: '💪', label: 'Motivé', color: '#BBF7D0', playlist: 'Workout Power Mix' },
  { emoji: '😰', label: 'Stressé', color: '#FED7AA', playlist: 'Zen & Lofi Beats' },
  { emoji: '😍', label: 'Amoureux', color: '#FBCFE8', playlist: 'Love Songs Forever' }
];

// Exercice 2.2 : Objet des playlists
const playlists = {
  'Bangers & Summer Hits': [
    'Dua Lipa - Levitating',
    'Pharrell Williams - Happy',
    'Katy Perry - Roar'
  ],
  'Slow & Chill Vibes': [
    'Billie Eilish - Birds of a Feather',
    'Adele - Someone Like You',
    'Lewis Capaldi - Someone You Loved'
  ],
  'Workout Power Mix': [
    'Survivor - Eye of the Tiger',
    'Eminem - Lose Yourself',
    'Imagine Dragons - Believer'
  ],
  'Zen & Lofi Beats': [
    'Nujabes - Feather',
    'Joji - Sanctuary',
    'FKJ - Tadow'
  ],
  'Love Songs Forever': [
    'Ed Sheeran - Perfect',
    'John Legend - All of Me',
    'Alicia Keys - If I Ain\'t Got You'
  ]
};

const moodButtonsContainer = document.getElementById('mood-buttons');
const playlistSection = document.getElementById('playlist-section');
const playlistTitle = document.getElementById('playlist-title');
const playlistList = document.getElementById('playlist');
const feedbackMsg = document.getElementById('feedback-msg');
const searchInput = document.getElementById('search-input');

let feedbackTimeoutId = null;

/**
 * Affiche un message temporaire dans #feedback-msg qui disparaît après 3 secondes.
 */
function showFeedback(message, typeClass = 'feedback-info', durationMs = 3000) {
  feedbackMsg.textContent = message;
  feedbackMsg.className = typeClass;
  feedbackMsg.style.opacity = '1';

  if (feedbackTimeoutId) {
    clearTimeout(feedbackTimeoutId);
  }

  feedbackTimeoutId = setTimeout(function () {
    feedbackMsg.style.opacity = '0';
    setTimeout(function () {
      feedbackMsg.textContent = '';
      feedbackMsg.className = '';
      feedbackMsg.style.opacity = '1';
    }, 300);
  }, durationMs);
}

/**
 * Crée un élément <li> contenant le nom de la chanson et un bouton de suppression "✕".
 */
function createSongItem(songText) {
  const li = document.createElement('li');

  const songSpan = document.createElement('span');
  songSpan.textContent = songText;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', `Supprimer la chanson ${songText}`);

  // Exercice 2.3 : Suppression + message de confirmation dans le DOM (sans alert)
  deleteBtn.addEventListener('click', function (event) {
    const targetLi = event.target.closest('li');
    if (targetLi) {
      showFeedback(`🎵 "${songText}" retirée de la playlist !`, 'feedback-info');
      targetLi.remove();
      filterPlaylist();
    }
  });

  li.appendChild(songSpan);
  li.appendChild(deleteBtn);
  return li;
}

/**
 * Affiche la playlist associée au bouton d'humeur cliqué et met à jour l'état actif.
 */
function selectMoodButton(button) {
  // Retirer la classe "selected" de tous les boutons d'humeur (Exercice 4.1)
  const allMoodButtons = document.querySelectorAll('.mood-btn');
  allMoodButtons.forEach(function (btn) {
    btn.classList.remove('selected');
  });

  // Ajouter la classe "selected" au bouton cliqué
  button.classList.add('selected');

  // Incrémenter le compteur d'humeur (Exercice 1.3)
  incrementMoodCount();

  // Récupérer le nom de la playlist depuis data-playlist (Exercice 2.2)
  const playlistName = button.getAttribute('data-playlist');
  playlistTitle.textContent = `🎶 Ta playlist : ${playlistName}`;

  // Vider la liste ul#playlist avant d'ajouter les chansons
  playlistList.innerHTML = '';

  const songs = playlists[playlistName] || [];
  songs.forEach(function (song) {
    const li = createSongItem(song);
    playlistList.appendChild(li);
  });

  // Réinitialiser la recherche et afficher la section avec transition
  searchInput.value = '';
  playlistSection.classList.remove('hidden');
  requestAnimationFrame(function () {
    playlistSection.style.opacity = '1';
    playlistSection.style.transform = 'translateY(0)';
  });
}

// Création dynamique des boutons d'humeur (Exercice 2.1 & 4.2)
moods.forEach(function (mood) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mood-btn';
  btn.textContent = `${mood.emoji} ${mood.label}`;
  btn.style.backgroundColor = mood.color;
  btn.setAttribute('data-playlist', mood.playlist);
  btn.setAttribute('aria-label', `Humeur ${mood.label}, playlist ${mood.playlist}`);

  btn.addEventListener('click', function () {
    selectMoodButton(btn);
  });

  moodButtonsContainer.appendChild(btn);
});

// ==========================================
// PARTIE 3 : Formulaires, validation et recherche
// ==========================================

// Exercice 3.1 : Ajouter une chanson
const songInput = document.getElementById('song-input');
const addBtn = document.getElementById('add-btn');

addBtn.addEventListener('click', function () {
  const rawValue = songInput.value;
  const trimmedSong = rawValue.trim();

  if (trimmedSong === '') {
    showFeedback('❌ Merci de saisir un titre et un artiste avant d\'ajouter.', 'feedback-error');
    return;
  }

  // S'assurer que la section playlist est visible si l'utilisateur ajoute une chanson
  if (playlistSection.classList.contains('hidden')) {
    playlistTitle.textContent = '🎶 Ta playlist personnalisée';
    playlistSection.classList.remove('hidden');
  }

  const newLi = createSongItem(trimmedSong);
  playlistList.appendChild(newLi);
  songInput.value = '';

  showFeedback(`✅ "${trimmedSong}" a été ajoutée à la playlist !`, 'feedback-success');
  filterPlaylist();
});

// Exercice 3.2 : Filtre de recherche en temps réel
function filterPlaylist() {
  const query = searchInput.value.trim().toLowerCase();
  const items = playlistList.querySelectorAll('li');
  let visibleCount = 0;

  items.forEach(function (li) {
    const songText = li.querySelector('span').textContent.toLowerCase();
    const matches = songText.includes(query);

    if (matches) {
      li.style.display = '';
      visibleCount++;
    } else {
      li.style.display = 'none';
    }
  });

  if (items.length > 0 && visibleCount === 0) {
    feedbackMsg.textContent = 'Aucune chanson trouvée 🕵️';
    feedbackMsg.className = 'feedback-info';
    feedbackMsg.style.opacity = '1';
  } else if (feedbackMsg.textContent === 'Aucune chanson trouvée 🕵️') {
    feedbackMsg.textContent = '';
    feedbackMsg.className = '';
  }
}

searchInput.addEventListener('input', filterPlaylist);

// Exercice 3.3 (Exemple bonus) : Bouton "Surprise !" pour choisir une humeur au hasard
const surpriseBtn = document.createElement('button');
surpriseBtn.type = 'button';
surpriseBtn.id = 'surprise-btn';
surpriseBtn.textContent = '🎲 Surprise !';
surpriseBtn.setAttribute('aria-label', 'Choisir une humeur au hasard');
surpriseBtn.style.padding = '10px 16px';
surpriseBtn.style.borderRadius = '10px';
surpriseBtn.style.cursor = 'pointer';
surpriseBtn.style.fontWeight = 'bold';

surpriseBtn.addEventListener('click', function () {
  const allButtons = Array.from(document.querySelectorAll('.mood-btn'));
  if (allButtons.length > 0) {
    const randomIndex = Math.floor(Math.random() * allButtons.length);
    selectMoodButton(allButtons[randomIndex]);
  }
});

moodButtonsContainer.appendChild(surpriseBtn);
=======
const subtitle = document.getElementById("subtitle");
subtitle.textContent = "Choisis ton humeur et découvre ta playlist personnalisée !";
>>>>>>> da1631a9cfe0f49b1e8958751d11664502199cec
