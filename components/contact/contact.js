class PortfolioContact extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section contact-section" id="contact" aria-labelledby="contact-title">
        <div class="contact-copy">
          <p class="eyebrow">Ready for the next build</p>
          <h2 id="contact-title">Let's create reliable, scalable software.</h2>
          <p>
            Based in Ottawa, Pooja brings full stack engineering depth, clean code discipline, and delivery ownership to
            teams building enterprise products.
          </p>
        </div>
        <div class="contact-panel">
          <a href="mailto:official.poojavishwakarma@gmail.com">official.poojavishwakarma@gmail.com</a>
          <a href="tel:+12269759500">226-975-9500</a>
          <p>Ottawa, ON</p>
          <button type="button" data-copy-email>Copy Email</button>
        </div>
      </section>
    `;
  }
}

customElements.define("portfolio-contact", PortfolioContact);
