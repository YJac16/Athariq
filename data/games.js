/**
 * Shared Āthariq Games catalog + live single-origin localStorage progress reader.
 */

export const GAMES = [
  {
    id: 'echoes',
    genre: 'story',
    genreLabel: 'Story',
    title: 'Echoes of the Last Light',
    titleImage: '/Echoes of the Last Light Title.jpg',
    imageAlt: 'Echoes of the Last Light cover artwork',
    assetSlot: 'echoes-hub-card',
    description:
      'A narrative journey through fading memories and lingering echoes. Every decision shapes the path forward.',
    status: 'Available Now',
    playUrl: '/play/echoes/',
    saveKey: 'echoesGameState',
  },
  {
    id: 'blackthorn',
    genre: 'mystery',
    genreLabel: 'Mystery',
    series: 'Whispers Before the Silence',
    episode: 'Episode 1',
    title: 'Shadows Over Blackthorn Manor',
    titleImage: '/blackthorn-card.webp',
    imageAlt: 'Shadows Over Blackthorn Manor gothic estate cover artwork',
    description:
      'A gothic murder mystery where silence speaks louder than words. Question the household and uncover the killer before time runs out.',
    status: 'Available Now',
    playUrl: '/play/blackthorn/',
    saveKey: 'wbts_blackthorn_save_v1',
  },
  {
    id: 'path',
    genre: 'islamic',
    genreLabel: 'Islamic',
    title: 'The Path You Choose',
    titleImage: null,
    imageAlt: 'The Path You Choose cover artwork slot',
    assetSlot: 'path-hub-card',
    description:
      'Learn Islam through choices, reflection, and discovery — a calm, respectful journey for new Muslims, lifelong learners, and curious explorers.',
    status: 'Available Now',
    playUrl: '/play/path/',
    saveKey: 'the-path-you-choose-state',
    placeholder: true,
  },
];

export function readGameProgress(gameId) {
  try {
    if (gameId === 'echoes') {
      const raw = localStorage.getItem('echoesGameState');
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (s && s.currentNode && s.currentNode !== 'start') {
        return {
          inProgress: true,
          badge: 'In Progress',
          detail: `Health ${s.health ?? 100} · Knowledge ${s.knowledge ?? 0}`,
        };
      }
      return null;
    }

    if (gameId === 'blackthorn') {
      const raw = localStorage.getItem('wbts_blackthorn_save_v1');
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (s && !s.gameOver) {
        const clues = Array.isArray(s.journalEntries) ? s.journalEntries.length : 0;
        const time = typeof s.timeRemaining === 'number' ? s.timeRemaining : null;
        return {
          inProgress: true,
          badge: 'Active Case',
          detail: time !== null ? `Time ${time} · ${clues} clue${clues === 1 ? '' : 's'}` : `${clues} clues`,
        };
      }
      return null;
    }

    if (gameId === 'path') {
      const raw = localStorage.getItem('the-path-you-choose-state');
      if (!raw) return null;
      const s = JSON.parse(raw);
      const completed = Array.isArray(s?.completedChapters) ? s.completedChapters.length : 0;
      const started = Boolean(s?.userType) || completed > 0 || (s?.currentChapter && s.currentChapter > 1);
      if (started) {
        const ch = s.currentChapter || 1;
        return {
          inProgress: true,
          badge: `Chapter ${ch} / 15`,
          detail: completed > 0 ? `${completed} completed` : 'Journey started',
        };
      }
      return null;
    }
  } catch {
    return null;
  }
  return null;
}

export function renderGameCard(game) {
  const progress = readGameProgress(game.id);
  const seriesInfo = game.series
    ? `<div class="game-series">${game.series} · ${game.episode}</div>`
    : `<div class="game-series">${game.genreLabel}</div>`;

  const slotAttr = game.assetSlot ? ` data-asset-slot="${game.assetSlot}"` : '';
  const media = game.titleImage
    ? `<img src="${game.titleImage}" alt="${game.imageAlt}" class="game-title-image" loading="lazy">`
    : `<div class="game-art-placeholder" role="img" aria-label="${game.imageAlt}"${slotAttr}>
         <span class="game-art-placeholder__eyebrow">Islamic · Interactive Reflection</span>
         <span class="game-art-placeholder__title">${game.title}</span>
       </div>`;

  const progressBadge = progress
    ? `<span class="game-progress-badge" data-progress="${game.id}">${progress.badge}${progress.detail ? ' · ' + progress.detail : ''}</span>`
    : `<span class="game-status">${game.status}</span>`;

  const ctaLabel = progress ? 'Continue' : 'Play';

  return `
    <article class="game-card" data-game-id="${game.id}">
      <div class="game-media"${slotAttr}>${media}</div>
      <div class="game-body">
        ${seriesInfo}
        <h3 class="game-title">${game.title}</h3>
        <p class="game-description">${game.description}</p>
        <div class="game-meta">
          ${progressBadge}
          <a href="${game.playUrl}" class="btn btn-primary game-play-btn">${ctaLabel}</a>
        </div>
      </div>
    </article>
  `;
}
