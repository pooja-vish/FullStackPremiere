class PortfolioHero extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="hero" id="home" aria-labelledby="hero-title">
        <img
          class="hero-image"
          src="assets/cinematic-code-wall.png"
          alt="Cinematic red and black abstract software interface background"
        />
        <div class="hero-scrim"></div>
        <div class="hero-content">
          <p class="eyebrow">Now streaming: full stack software development</p>
          <h1 id="hero-title">Pooja Vishwakarma</h1>
          <p class="role">Software Developer</p>
          <p class="hero-copy">
            Microsoft certified full stack developer with 6 years of experience building scalable enterprise web
            applications across Java, Spring Boot, REST APIs, Angular, React, TypeScript, cloud, and DevOps workflows.
          </p>
          <div class="hero-actions">
            <a class="primary-action" href="#work">View Work</a>
            <a class="secondary-action" href="Pooja-Vishwakarma-Resume.pdf" download>Download Resume</a>
          </div>
          <dl class="hero-stats" aria-label="Career highlights">
            <div>
              <dt>6+</dt>
              <dd>Years Experience</dd>
            </div>
            <div>
              <dt>99.9%</dt>
              <dd>API Uptime</dd>
            </div>
            <div>
              <dt>25%</dt>
              <dd>Faster Queries</dd>
            </div>
            <div>
              <dt>45%</dt>
              <dd>Performance Gain</dd>
            </div>
          </dl>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-hero", PortfolioHero);
