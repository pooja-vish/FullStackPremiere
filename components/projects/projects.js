class PortfolioProjects extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section projects-section" id="projects" aria-labelledby="projects-title">
        <div class="section-heading">
          <p class="eyebrow">Original portfolio titles</p>
          <h2 id="projects-title">Projects</h2>
        </div>
        <div class="project-grid">
          <article class="project-card project-card-large">
            <div>
              <span class="card-tag">Python / Django</span>
              <h3>Pet Warriors</h3>
              <p>
                Led development of a pet adoption platform with user profiles, pet listings, forums, nearest-vet
                discovery, and lost/found pet support, using Django for integrated data flows.
              </p>
            </div>
            <div class="project-footer">
              <span>Python</span><span>Django</span><span>HTML</span><span>CSS</span><span>JavaScript</span>
              <a href="https://github.com/pooja-vish/Pet-Warriors" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </article>
          <article class="project-card">
            <div>
              <span class="card-tag">Django / Bootstrap</span>
              <h3>EcoExchange</h3>
              <p>
                Built a marketplace for trading eco-friendly products, including product exchange flows and bid auction
                interactions for sustainability-focused users.
              </p>
            </div>
            <div class="project-footer">
              <span>Python</span><span>Django</span><span>Bootstrap</span><span>JavaScript</span>
              <a href="https://github.com/pooja-vish/EcoExchange" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </article>
          <article class="project-card">
            <div>
              <span class="card-tag">Socket Programming</span>
              <h3>Server Client Architecture</h3>
              <p>
                Constructed a socket-based communication system where multiple clients connect to a server and mirror
                instances, make requests, and receive server responses.
              </p>
            </div>
            <div class="project-footer">
              <span>Java</span><span>Client Server</span><span>Sockets</span>
              <a href="https://github.com/pooja-vish/Server-Client-communication" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </article>
          <article class="project-card">
            <div>
              <span class="card-tag">Algorithms</span>
              <h3>Code Review System</h3>
              <p>
                Created a Java-based reviewer recommendation system that suggests reviewers for new code based on file
                location, Gerrit repository data, and matching algorithms.
              </p>
            </div>
            <div class="project-footer">
              <span>Java</span><span>Edit Distance</span><span>Longest Common Prefix</span>
              <a href="https://github.com/pooja-vish/Code-Review-System" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </article>
          <article class="project-card">
            <div>
              <span class="card-tag">Search / Scraping</span>
              <h3>Car Rental Analysis</h3>
              <p>
                Developed a Java application that analyzes car rental websites and recommends deals using web crawling,
                scraping, inverted indexing, validation, page ranking, and frequency analysis.
              </p>
            </div>
            <div class="project-footer">
              <span>Java</span><span>Web Scraping</span><span>Page Ranking</span>
              <a href="https://github.com/pooja-vish/Car-Rental-Analysis" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </article>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-projects", PortfolioProjects);
