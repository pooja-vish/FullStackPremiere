const header = document.querySelector("[data-header]");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const copyButton = document.querySelector("[data-copy-email]");
const email = "official.poojavishwakarma@gmail.com";

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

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

document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

copyButton?.addEventListener("click", async () => {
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
