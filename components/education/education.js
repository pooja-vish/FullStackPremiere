class PortfolioEducation extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section awards-band" id="education" aria-labelledby="education-title">
        <div class="section-heading">
          <p class="eyebrow">Credentials and recognition</p>
          <h2 id="education-title">Education & Awards</h2>
        </div>
        <div class="award-grid">
          <article>
            <span>Master of Applied Computing</span>
            <h3>University of Windsor</h3>
            <p>Windsor, Ontario | Sep 2023 - Dec 2024</p>
          </article>
          <article>
            <span>Bachelor of Engineering</span>
            <h3>RGPV</h3>
            <p>Bhopal, India | Aug 2014 - Jun 2018</p>
          </article>
          <article>
            <span>Feather in Cap Award</span>
            <h3>Major Delivery Recognition</h3>
            <p>Recognized for delivering critical bottleneck tasks on expedited timelines and improving deliverables.</p>
          </article>
          <article>
            <span>Feather in Cap Award</span>
            <h3>Teamwork & Leadership</h3>
            <p>Awarded for dedication, self-learning, leadership, and software engineering process improvements.</p>
          </article>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-education", PortfolioEducation);
