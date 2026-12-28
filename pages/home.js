/**
 * Home Page - Hero launcher + all 3 Āthariq games with live Continue state
 */
import { GAMES, renderGameCard } from '../data/games.js';

export function renderHome(container) {
  container.innerHTML = `
    <div class="content content-home">
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-glow" aria-hidden="true"></div>
        <img
          src="/athariq-logo.webp"
          alt="Āthariq Games"
          class="hero-logo-img"
          width="708"
          height="195"
        >
        <h1 id="home-title" class="hero-slogan">The Journey Is the Game.</h1>
        <p class="hero-tagline">
          Interactive stories where every choice leaves a trace. Play instantly in one installable web app — your progress stays with you across every title.
        </p>
        <div class="hero-actions">
          <a href="#launcher-games" class="btn btn-primary">Play Now</a>
          <button type="button" id="pwa-install-btn" class="btn btn-secondary" hidden>Install App</button>
        </div>
      </section>

      <section id="launcher-games" class="launcher-section" aria-labelledby="launcher-heading">
        <div class="launcher-header">
          <h2 id="launcher-heading" class="section-subtitle">Choose Your Story</h2>
          <a href="/games" class="launcher-all-link" data-link>Filter by Genre →</a>
        </div>
        <div class="games-grid games-grid--three">
          ${GAMES.map(renderGameCard).join('')}
        </div>
      </section>
    </div>
  `;

  if (window.__athariqBindInstallButton) {
    window.__athariqBindInstallButton(container.querySelector('#pwa-install-btn'));
  }
}
