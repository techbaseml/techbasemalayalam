(() => {
  const nav = document.querySelector("#primary-nav");
  const menu = document.querySelector(".menu-toggle");
  const icon = menu.querySelector("use");
  const links = [...nav.querySelectorAll("a")];
  const smallScreen = window.matchMedia("(max-width: 47.99rem)");

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    icon.setAttribute("href", open ? "#icon-close" : "#icon-menu");
    nav.hidden = smallScreen.matches && !open;
  }
  function adaptMenu() {
    menu.hidden = !smallScreen.matches;
    setMenu(false);
  }
  adaptMenu();
  smallScreen.addEventListener("change", adaptMenu);
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".topbar") && menu.getAttribute("aria-expanded") === "true") setMenu(false);
  });

  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  let queued = false;
  function markSection() {
    const line = document.querySelector(".topbar").offsetHeight + 55;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
      current = sections[sections.length - 1];
    }
    links.forEach((link) => {
      if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    queued = false;
  }
  function updateSection() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(markSection);
    }
  }
  window.addEventListener("scroll", updateSection, {passive: true});
  window.addEventListener("resize", updateSection);
  window.addEventListener("load", updateSection);
  markSection();

  const flip = document.getElementById("flip-card");
  const turner = document.getElementById("card-turner");
  const front = turner.querySelector(".card-front");
  const back = turner.querySelector(".card-back");
  const message = document.getElementById("card-status");
  flip.hidden = false;
  flip.addEventListener("click", () => {
    const showingBack = turner.classList.toggle("show-back");
    front.setAttribute("aria-hidden", String(showingBack));
    back.setAttribute("aria-hidden", String(!showingBack));
    flip.setAttribute("aria-label", showingBack ? "Flip business card to the front" : "Flip business card to the back");
    message.textContent = showingBack ? "Back of the business card." : "Front of the business card.";
  });
})();
