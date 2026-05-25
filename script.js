// ── Navbar Loader ──────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const placeholder = document.getElementById("navbar-placeholder");
  if (!placeholder) return;

  fetch("navbar.html")
    .then(res => res.text())
    .then(html => {
      placeholder.innerHTML = html;
      setActiveNav();
      initMobileMenu();
      initThemeToggle();
    });
    loadFooter();
});

function setActiveNav() {
  const page = location.pathname.split("/").pop().replace(".html", "") || "index";
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === page) {
      link.classList.add("active");
    }
  });
}

function initMobileMenu() {
  const btn  = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu-floating");
  if (btn && menu) {
    btn.addEventListener("click", () => {
      menu.classList.toggle("open");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });
  }
}

function initThemeToggle() {
  const apply = dark => {
    document.documentElement.classList.toggle("dark", dark);
    ["theme-icon", "theme-icon-mobile"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle("fa-moon", !dark);
      el.classList.toggle("fa-sun",   dark);
    });
  };

  apply(localStorage.getItem("theme") === "dark");

  ["theme-toggle", "theme-toggle-mobile"].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      apply(isDark);
    });
  });
}
// ── End Navbar Loader ──────────────────────────────────────

// ── Footer Loader ──────────────────────────────────────────
function loadFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (!placeholder) return;

  fetch("footer.html")
    .then(res => res.text())
    .then(html => { placeholder.innerHTML = html; });
}
// ── End Footer Loader ──────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    // 1. Loader — remove after load
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "opacity 0.5s ease";
            setTimeout(() => loader.remove(), 500);
        }, 500);
    }

    // 2. AOS init
    if (typeof AOS !== "undefined") {
        AOS.init({ duration: 800, once: true, offset: 100 });
    }

    // 3. Theme toggle (in-page)
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeToggleMobileBtn = document.getElementById("theme-toggle-mobile");
    const themeIcon = document.getElementById("theme-icon");
    const themeIconMobile = document.getElementById("theme-icon-mobile");

    function updateThemeIcons() {
        const isDark = document.documentElement.classList.contains("dark");
        const iconClass = isDark ? "fa-sun" : "fa-moon";
        const removeClass = isDark ? "fa-moon" : "fa-sun";
        if (themeIcon) { themeIcon.classList.remove(removeClass); themeIcon.classList.add(iconClass); }
        if (themeIconMobile) { themeIconMobile.classList.remove(removeClass); themeIconMobile.classList.add(iconClass); }
    }

    function toggleTheme() {
        if (document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
        updateThemeIcons();
    }

    if (localStorage.getItem("theme") === "dark" ||
        (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.documentElement.classList.add("dark");
    } else {
        document.documentElement.classList.remove("dark");
    }
    updateThemeIcons();

    if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
    if (themeToggleMobileBtn) themeToggleMobileBtn.addEventListener("click", toggleTheme);

    // 4. Mobile menu (fallback for in-page elements)
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu-floating");
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("open");
        });
    }

    // 5. Back to Top — uses CSS class "visible"
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        });
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
