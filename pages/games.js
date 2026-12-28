/**
 * Games Page - All 3 games visible by default with accessible genre filter tabs
 */
import { GAMES, renderGameCard } from '../data/games.js';

export function renderGames(container) {
  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'story', label: 'Story' },
    { id: 'mystery', label: 'Mystery' },
    { id: 'islamic', label: 'Islamic' },
  ];

  let selectedGenre = 'all';

  function render() {
    const filtered =
      selectedGenre === 'all'
        ? GAMES
        : GAMES.filter((g) => g.genre === selectedGenre);

    const tabButtons = tabs
      .map(
        (tab) =>
          '<button type="button" role="tab" aria-selected="' +
          (tab.id === selectedGenre ? 'true' : 'false') +
          '" class="genre-btn ' +
          (tab.id === selectedGenre ? 'active' : '') +
          '" data-genre="' +
          tab.id +
          '">' +
          tab.label +
          '</button>'
      )
      .join('');

    container.innerHTML =
      '<div class="content"><section class="games-section">' +
      '<h1 class="section-title">Games</h1>' +
      '<div class="genre-selector" role="tablist" aria-label="Game genres">' +
      tabButtons +
      '</div>' +
      '<div class="genre-content" role="tabpanel">' +
      '<div class="games-grid ' +
      (filtered.length > 1 ? 'games-grid--three' : '') +
      '">' +
      filtered.map(renderGameCard).join('') +
      '</div></div></section></div>';

    container.querySelectorAll('.genre-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedGenre = btn.getAttribute('data-genre');
        render();
      });
    });
  }

  render();
}
