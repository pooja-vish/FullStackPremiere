const email = "official.poojavishwakarma@gmail.com";

const initializeHeaderState = () => {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
};

const initializeNavObserver = () => {
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = [...document.querySelectorAll("main section[id]")];
  if (!navLinks.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
};

const initializeContactActions = () => {
  const copyButton = document.querySelector("[data-copy-email]");
  if (!copyButton) return;

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyButton.textContent = "Email Copied";
      setTimeout(() => {
        copyButton.textContent = "Copy Email";
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
};

const initializePortfolio = () => {
  initializeHeaderState();
  initializeNavObserver();
  initializeContactActions();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
  initializePortfolio();
}
