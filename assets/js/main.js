(function () {
  // 1. Theme toggle with localStorage persistence + system preference fallback
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const toggleIcon = document.getElementById("theme-icon");
  const toggleLabel = document.getElementById("theme-label");

  function getEffectiveTheme() {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) localStorage.setItem("theme", theme);
    if (toggleIcon && toggleLabel) {
      if (theme === "dark") {
        toggleIcon.className = "fas fa-sun";
        toggleLabel.textContent = "Light";
      } else {
        toggleIcon.className = "fas fa-moon";
        toggleLabel.textContent = "Dark";
      }
    }
  }

  applyTheme(getEffectiveTheme(), false);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // 2. Expandable "Details" toggles for research & project items
  document.querySelectorAll("[data-toggle-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-toggle-target");
      const box = document.getElementById(targetId);
      if (!box) return;
      const isOpen = box.classList.toggle("open");
      btn.classList.toggle("is-open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 3. Category filter pills for Selected Projects
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      projectItems.forEach(function (item) {
        const cats = (item.getAttribute("data-category") || "").split(" ");
        const show = cat === "all" || cats.includes(cat);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 4. Subtle scroll-spy for sidebar navigation links
  const navLinks = document.querySelectorAll(".side-nav a");
  const sections = Array.from(navLinks)
    .map(function (link) {
      const id = link.getAttribute("href").replace("#", "");
      return { link: link, el: document.getElementById(id) };
    })
    .filter(function (pair) {
      return pair.el !== null;
    });

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = sections[0];
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      current = sections[sections.length - 1];
    } else {
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].el.offsetTop <= scrollY) {
          current = sections[i];
        }
      }
    }
    sections.forEach(function (pair) {
      pair.link.classList.toggle("active", pair === current);
    });
  }

  if (sections.length > 0) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }
})();
