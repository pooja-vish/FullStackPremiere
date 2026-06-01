class PortfolioHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="site-header" data-header>
        <a class="brand" href="#home" aria-label="Pooja Vishwakarma home">
          <span class="brand-mark">PV</span>
          <span class="brand-name">Pooja</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <a class="resume-link" href="Pooja-Vishwakarma-Resume.pdf" download>Resume</a>
      </header>
    `;
  }
}

customElements.define("portfolio-header", PortfolioHeader);
