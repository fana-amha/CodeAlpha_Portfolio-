/* ==========================================================================
   Fana Amha — Portfolio Interactivity & Animations
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const printResumeBtn = document.getElementById("printResumeBtn");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const toastEl = document.getElementById("toast");
  const yearNowEl = document.getElementById("yearNow");

  // Project details modal elements
  const modalBackdrop = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDismiss = document.getElementById("modalDismiss");
  const modalStack = document.getElementById("modalStack");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalRepoLink = document.getElementById("modalRepoLink");

  const projectDetails = {
    portfolio: {
      stack: "HTML5 · CSS3 · Vanilla JavaScript",
      title: "Personal Developer Portfolio",
      desc: "Designed and engineered as a clean, responsive developer showcase for the CodeAlpha internship program.",
      highlights: [
        "Responsive layout using CSS Grid, Flexbox, and fluid typography.",
        "Dark and light theme toggle persisted in localStorage.",
        "IntersectionObserver reveal animations and skill-bar progress fills.",
        "Print-ready resume styles for quick PDF export."
      ],
      repo: "https://github.com/fana-amha/CodeAlpha_Portfolio"
    },
    taskflow: {
      stack: "HTML5 · CSS3 · JavaScript · LocalStorage",
      title: "TaskFlow Productivity Board",
      desc: "A distraction-free task tracker built to organize daily coding goals and sprint deliverables.",
      highlights: [
        "Create, edit, complete, and filter tasks by priority or status.",
        "Instant state persistence via browser LocalStorage.",
        "Accessible keyboard controls and responsive card layout."
      ],
      repo: "https://github.com/fana-amha"
    },
    gallery: {
      stack: "HTML5 · CSS Grid · Lightbox JS",
      title: "Curated Image Gallery & Lightbox",
      desc: "A visual showcase layout featuring responsive grid tiles, smooth hover zoom effects, and modal inspection.",
      highlights: [
        "Category tabs for effortless filtering across collections.",
        "Keyboard-friendly lightbox with Next/Previous and Escape navigation.",
        "Optimized transitions with reduced-motion support."
      ],
      repo: "https://github.com/fana-amha"
    },
    calculator: {
      stack: "HTML5 · CSS3 · Vanilla JS",
      title: "Smart Scientific Calculator",
      desc: "Clean calculator web app delivering responsive button ergonomics and full keyboard support.",
      highlights: [
        "Supports arithmetic, percentages, parentheses, and history recall.",
        "Clear visual hierarchy with tactile hover and active button states.",
        "Zero external dependencies — lightweight and instant to load."
      ],
      repo: "https://github.com/fana-amha"
    }
  };

  // Set current year in footer
  if (yearNowEl) {
    yearNowEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      showToast(`Switched to ${next} mode`);
    });
  }

  // Mobile navigation drawer
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("open", open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  // Scroll progress bar + active nav link highlight
  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    let currentSection = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentSection = sec.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSection}`);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Reveal elements & animate skill meters on scroll
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        // Animate skill meters inside revealed cards
        entry.target.querySelectorAll(".skill-meter").forEach((meter) => {
          const level = meter.getAttribute("data-level") || "0";
          const fill = meter.querySelector(".meter-fill");
          if (fill) {
            fill.style.width = `${level}%`;
          }
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Project category filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Project details modal
  function openModal(projectKey) {
    const info = projectDetails[projectKey];
    if (!info || !modalBackdrop) return;

    modalStack.textContent = info.stack;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalRepoLink.href = info.repo;

    modalHighlights.innerHTML = "";
    info.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      if (key) openModal(key);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDismiss) modalDismiss.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMobileMenu(false);
    }
  });

  // Copy email to clipboard
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "fanaamha00@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(email);
      }
    });
  }

  // Print / Save Resume as PDF
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Contact form handling (supports Netlify Forms when deployed, or friendly mailto fallback locally)
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("nameInput").value.trim();
      const email = document.getElementById("emailInput").value.trim();
      const subject = document.getElementById("subjectInput").value.trim();
      const message = document.getElementById("messageInput").value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all fields before sending.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      formStatus.textContent = "Message ready! Opening your mail client...";
      showToast("Thanks for reaching out!");

      const mailtoBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      const mailtoSubject = encodeURIComponent(subject);
      window.location.href = `mailto:fanaamha00@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
      contactForm.reset();
    });
  }
})();
