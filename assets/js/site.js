/* ==========================================================================
   ameliadash.com — shared site script
   --------------------------------------------------------------------------
   - <site-header> : top navigation + floating "Let's get in touch" button
   - <site-footer> : closing call-to-action + footer links
   - Scroll reveal  : add data-reveal to any element to fade it in on scroll

   To change the menu, the resume link or the footer text, edit SITE below.
   Every page picks the change up automatically.
   ========================================================================== */

const SITE = {
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects/" },
    { label: "Off the clock", href: "/off-the-clock/" },
    { label: "Contact", href: "/contact/" },
    // DEMO ONLY: remove this "Notes" item (and the /notes/ folder) before the real launch.
    { label: "Notes", href: "/notes/" },
  ],
  linkedin: "https://www.linkedin.com/in/amelia-dash/",
  resume: "https://drive.google.com/file/d/1pHq2AGqdF4_COrbsydaSSN5CAvD1qm-C/view?usp=sharing",
  cta: {
    title: "Taking a product into a new category?",
    text: "I help B2B SaaS teams reposition for what is next without losing the story that got them here. Tell me what you are working on.",
    button: "Get in touch",
    note: "and make the story land",
  },
  footerTagline: "Open to product marketing and GTM roles",
};

document.documentElement.classList.add("js");

/* The rotating "Hire me" badge, reused in a few places. */
function hireBadge() {
  return `
    <a class="hire-badge" href="/contact/" aria-label="Hire me — get in touch">
      <svg class="hire-badge__ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs><path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
        <text><textPath href="#badge-circle">hire me. i work for snacks (&amp; salary).</textPath></text>
      </svg>
      <img class="hire-badge__icon" src="/assets/icons/envelope.svg" alt="" />
    </a>`;
}

function isCurrent(href) {
  const path = location.pathname.replace(/index\.html$/, "");
  return href === "/" ? path === "/" : path.startsWith(href);
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const links = SITE.nav
      .map((l) => `<a href="${l.href}"${isCurrent(l.href) ? ' aria-current="page"' : ""}>${l.label}</a>`)
      .join("");

    this.innerHTML = `
      <header class="site-header">
        <div class="container site-header__menu">
          <div class="site-header__bar">
            <a class="site-header__logo" href="/" aria-label="Amelia Dash — home">
              <img src="/assets/img/logo.webp" alt="Amelia" width="73" height="44" />
            </a>
            <nav class="site-header__nav" id="site-nav" aria-label="Main">${links}</nav>
            <a class="site-header__social" href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">
              <img src="/assets/img/icon-linkedin.webp" alt="" width="26" height="26" />
            </a>
            <button class="site-header__toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
          </div>
        </div>
      </header>
      <a class="float-cta" href="/contact/">Let's get in touch</a>`;

    const header = this.querySelector(".site-header");
    const toggle = this.querySelector(".site-header__toggle");
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const { cta } = SITE;
    this.innerHTML = `
      <footer class="site-footer">
        ${hireBadge()}
        <div class="container">
          <div class="cta">
            <img class="cta__icon" src="/assets/icons/chat.svg" alt="" />
            <h2>${cta.title}</h2>
            <p>${cta.text}</p>
            <div class="cta__action">
              <a class="btn" href="/contact/">${cta.button}</a>
              <span class="cta__note"><img src="/assets/icons/arrow-scribble.svg" alt="" />${cta.note}</span>
            </div>
          </div>
          <div class="footer-bar">
            <p>${SITE.footerTagline}</p>
            <nav aria-label="Footer">
              <a href="/projects/">Portfolio</a>
              <a href="/#about">About Me</a>
              <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            </nav>
            <small>© Amelia Dash ${new Date().getFullYear()}</small>
          </div>
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

/* Fill in any element marked with data-badge with the "Hire me" badge. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-badge]").forEach((el) => (el.outerHTML = hireBadge()));
  document.querySelectorAll("[data-resume]").forEach((a) => (a.href = SITE.resume));

  /* Scroll reveal */
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el) => io.observe(el));
});
