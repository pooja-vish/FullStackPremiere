class PortfolioExperience extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section timeline-section" id="experience" aria-labelledby="experience-title">
        <div class="section-heading">
          <p class="eyebrow">Career seasons</p>
          <h2 id="experience-title">Experience</h2>
        </div>
        <div class="timeline">
          <article class="timeline-item">
            <span class="date">Nov 2024 - Mar 2026</span>
            <div>
              <h3>Intermediate Software Developer</h3>
              <p class="company">Ross Video | Ottawa, Canada</p>
              <p>
                Built high-availability systems, secure REST APIs, optimized persistence with Spring Data JPA and
                Hibernate, and used Java concurrency to support distributed node management services.
              </p>
            </div>
          </article>
          <article class="timeline-item">
            <span class="date">Sep 2020 - Aug 2023</span>
            <div>
              <h3>Software Developer</h3>
              <p class="company">NEC Software Solutions | Mumbai, India</p>
              <p>
                Delivered enterprise modules across Java, JavaScript, Spring Boot, Angular, and React, including API
                integrations, global error handling, modular UI components, and performance-focused processing.
              </p>
            </div>
          </article>
          <article class="timeline-item">
            <span class="date">Sep 2018 - Aug 2020</span>
            <div>
              <h3>Associate Software Developer</h3>
              <p class="company">NEC Software Solutions | Mumbai, India</p>
              <p>
                Partnered with architects, QA, leads, and business users across the project life cycle, improving
                database performance and strengthening delivery quality through defect resolution.
              </p>
            </div>
          </article>
          <article class="timeline-item">
            <span class="date">Jan 2018 - Apr 2018</span>
            <div>
              <h3>Web Developer Intern</h3>
              <p class="company">Codeholic IT Services | Jabalpur, India</p>
              <p>
                Created responsive web pages and interactive front-end experiences using HTML, CSS, PHP, and JavaScript.
              </p>
            </div>
          </article>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-experience", PortfolioExperience);
