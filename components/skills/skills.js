class PortfolioSkills extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section" id="skills" aria-labelledby="skills-title">
        <div class="section-heading">
          <p class="eyebrow">Browse by category</p>
          <h2 id="skills-title">Technical Skills</h2>
        </div>
        <div class="skill-rows">
          <div class="skill-row">
            <h3>Languages</h3>
            <div class="chip-track">
              <span>Java</span><span>JavaScript</span><span>TypeScript</span><span>SQL</span><span>Shell</span><span>HTML5</span><span>CSS3</span>
            </div>
          </div>
          <div class="skill-row">
            <h3>Frameworks</h3>
            <div class="chip-track">
              <span>Spring Boot</span><span>Django</span><span>Angular</span><span>ReactJS</span><span>Vue.js</span><span>Node.js</span><span>Express.js</span>
            </div>
          </div>
          <div class="skill-row">
            <h3>Databases</h3>
            <div class="chip-track">
              <span>MySQL</span><span>SQL Server</span><span>DynamoDB</span><span>MongoDB</span><span>PostgreSQL</span><span>Amazon RDS</span><span>NoSQL</span>
            </div>
          </div>
          <div class="skill-row">
            <h3>Cloud, DevOps & Testing</h3>
            <div class="chip-track">
              <span>AWS</span><span>Azure</span><span>Docker</span><span>Kubernetes</span><span>Jenkins</span><span>GitHub Actions</span><span>JUnit</span><span>Mockito</span><span>Jest</span><span>Postman</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-skills", PortfolioSkills);
