/**
 * Studio Page - Parent studio (Nūriya), dark-styled to match Āthariq hub
 */

export function renderStudio(container) {
  container.innerHTML = `
    <div class="content">
      <section class="studio-page studio-page--dark" aria-labelledby="studio-title">
        <div class="studio-card">
          <div class="studio-mark">
            <img
              src="/nuriya-logo.webp"
              alt="Nūriya Studios"
              class="studio-title-img"
              width="564"
              height="468"
            >
          </div>
          <h1 id="studio-title" class="studio-heading">Nūriya Studios</h1>
          <p class="studio-lead">
            Āthariq is an interactive games label crafted by Nūriya Studios — building atmospheric, choice-driven worlds for mobile and web.
          </p>
          <a
            href="https://nuriyastudios.com"
            class="btn btn-primary studio-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Nūriya Studios
          </a>
        </div>
      </section>
    </div>
  `;
}
