class PortfolioWork extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section feature-band" id="work" aria-labelledby="work-title">
        <div class="section-heading">
          <p class="eyebrow">Featured development stories</p>
          <h2 id="work-title">Selected Impact</h2>
        </div>
        <div class="poster-grid">
          <article class="poster-card feature-card">
            <span class="card-tag">Ross Video</span>
            <h3>Distributed Node Management Platform</h3>
            <p>
              Developed and improved node management and high-availability systems using Java, Spring Boot, REST APIs,
              Spring Security, and JWT authentication for distributed services.
            </p>
            <ul class="metric-list">
              <li>Supported services with 99.9% uptime</li>
              <li>Improved database query execution by 25%</li>
              <li>Integrated a new product into an existing platform within 4 months</li>
            </ul>
          </article>
          <article class="poster-card">
            <span class="card-tag">TypeScript</span>
            <h3>Centralized NPX Logging</h3>
            <p>
              Implemented a centralized logging system across 6 products, creating faster investigation paths for
              production issues and improving incident response.
            </p>
            <strong>20% faster debugging and resolution</strong>
          </article>
          <article class="poster-card">
            <span class="card-tag">NEC Software Solutions</span>
            <h3>Enterprise Software Modules</h3>
            <p>
              Built robust modules with Java, Spring Boot, Angular, React, and database integrations while working
              through Agile SDLC from requirements to tested delivery.
            </p>
            <strong>30% efficiency improvement</strong>
          </article>
          <article class="poster-card">
            <span class="card-tag">Core Java</span>
            <h3>Concurrent Data Processing</h3>
            <p>
              Applied multithreading, collections, data structures, and algorithmic thinking to improve batch job
              performance and handle large datasets cleanly.
            </p>
            <strong>30% faster batch performance</strong>
          </article>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-work", PortfolioWork);
