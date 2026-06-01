class PortfolioFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <p>(c) 2026 Pooja Vishwakarma. Built with a black and red cinematic portfolio style.</p>
      </footer>
    `;
  }
}

customElements.define("portfolio-footer", PortfolioFooter);
