(function () {
  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sections = document.querySelectorAll("main section[id]");

  function setMenuOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          setMenuOpen(false);
        }
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenuOpen(false);
  });

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      const sec = link.getAttribute("data-section");
      link.classList.toggle("active", sec === id);
    });
  }

  function updateActiveSection() {
    if (!sections.length || !navLinks.length) return;
    const marker = window.innerHeight * 0.28;
    let current = sections[0].getAttribute("id") || "home";
    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker) {
        current = section.getAttribute("id") || current;
      }
    });
    setActiveNav(current);
  }

  var scrollTimer;
  function onScroll() {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateActiveSection, 40);
  }

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 769px)").matches) {
        setMenuOpen(false);
      }
      updateActiveSection();
    });
    updateActiveSection();
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });

      portfolioItems.forEach(function (item) {
        const cats = (item.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });
})();
