(function () {
  "use strict";

  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");
  var navbar = document.getElementById("navbar");
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var navLinksContainer = document.getElementById("navLinks");

  window.addEventListener("scroll", function () {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }
    var currentId = "home";
    var scrollPos = window.scrollY + 140;
    sections.forEach(function (sec) {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute("id");
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  });

  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener("click", function () {
      var isOpen = navLinksContainer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navLinksContainer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Subtle 3D tilt for cards & hero frame */
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!prefersReduced && isFinePointer) {
    document.querySelectorAll("[data-tilt-3d]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        var ry = (x - 0.5) * 10;
        var rx = (0.5 - y) * 10;
        el.style.transform =
          "perspective(1000px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* Modal System */
  var modalBackdrop = document.getElementById("modalBackdrop");
  var modalBody = document.getElementById("modalBody");
  var modalCloseBtn = document.getElementById("modalCloseBtn");
  var toast = document.getElementById("toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(function () {
      toast.classList.remove("show");
    }, 3200);
  }

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  /* Real Project Details Data (Existing Content + New Sitara Khata PWA) */
  var projectData = {
    instantsellmart: {
      title: "InstantSellMart — Client Paid Project",
      subtitle: "PHP 8.2 • MySQL (InnoDB) • RazorpayX • HMAC-SHA256 • PWA • GA4",
      desc: "An end-to-end commercial reverse-commerce & doorstep logistics platform (instantsellmart.com) co-built with partner Aniket Dubey. Built on a triple guarantee: 2-Hour Doorstep Pickup across Mumbai, Free Professional Uninstallation, and 100% Cashless Digital Payouts via RazorpayX. Architected the PHP 8.2 RESTful backend, MySQL schema, RazorpayX payout webhooks, GA4 telemetry, and mobile bottom-bar UX.",
      live: "https://www.instantsellmart.com",
      github: "https://github.com/Saniya1207/InstantSellMart",
      caseStudy: "/blog/how-we-built-instantsellmart/"
    },
    nidhipharma: {
      title: "Nidhi Pharmaceuticals — Client Paid Project",
      subtitle: "HTML5 • CSS3 • ES6+ JS • Firebase • Cloud Firestore • Security.js",
      desc: "A full-fledged international medicine marketplace (nidhipharmaceutical.com) spanning 20+ specialized medical domains, co-built with partner Aniket Dubey. Engineered with proportional tiered pricing (30–500 units), dual-channel checkout (Direct Web Cart & 1-Click WhatsApp Express), real-time order tracking, atomic inventory decrement, custom security.js Anti-XSS protections, Apps Script email webhooks, and /admin portal.",
      live: "https://nidhipharmaceutical.com/",
      github: "https://github.com/Saniya1207/nidhi-pharmaceutical",
      caseStudy: ""
    },
    newsitara: {
      title: "New Sitara Khata PWA — Client Paid Project",
      subtitle: "ES6+ Modular JS • Firebase Auth • Cloud Firestore • Offline PWA • Chart.js • jsPDF / XLSX",
      desc: "A production Restaurant & Caterers Khata (Ledger) & Operations PWA built for New Sitara Restaurant & Caterers (new-sitara-e2669.web.app). Features daily sales & expense tracking, party/supplier udhaar ledgers, staff salary management, fixed costs, interactive Chart.js analytics, PDF/Excel report exports, Firestore security rules unit tests, and automated weekly GitHub Actions backups.",
      live: "https://new-sitara-e2669.web.app/",
      github: "",
      caseStudy: ""
    },
    kisanx: {
      title: "KisanX — Avishkar 2024–25 Flagship",
      subtitle: "PHP • MySQL • MERN Stack • React Native • JWT Auth • Render",
      desc: "A full-stack Direct-to-Consumer agricultural marketplace co-founded and built with partner Aniket Dubey, selected and presented at Mumbai University's Avishkar Research Convention. Connects farmers directly with buyers via web (PHP/MySQL) and mobile app (MERN + React Native).",
      live: "",
      github: "https://github.com/Saniya1207/kisanx-backend",
      caseStudy: "/blog/how-i-built-kisanx/"
    }
  };

  /* Project Filter Bar */
  var filterBtns = document.querySelectorAll(".proj-filter-btn");
  var filterTargets = document.querySelectorAll("[data-proj-cat]");
  if (filterBtns.length && filterTargets.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.dataset.filter;
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        filterTargets.forEach(function (el) {
          var cats = (el.dataset.projCat || "").split(" ");
          el.style.display = (cat === "all" || cats.indexOf(cat) !== -1) ? "" : "none";
        });
      });
    });
  }

  document.querySelectorAll(".project-card").forEach(function (card) {
    var openProj = function () {
      var data = projectData[card.dataset.project];
      if (!data) return;
      var actions = "";
      if (data.live) {
        actions += '<a href="' + data.live + '" target="_blank" rel="noopener" class="btn btn-primary">Visit Live Site ↗</a>';
      }
      if (data.github) {
        actions += '<a href="' + data.github + '" target="_blank" rel="noopener" class="btn btn-outline-soft">GitHub Repo ↗</a>';
      }
      if (data.caseStudy) {
        actions += '<a href="' + data.caseStudy + '" class="btn btn-outline-soft">Case Study →</a>';
      }
      openModal(
        '<h2 class="modal-title" id="modalTitle">' + data.title + "</h2>" +
        '<div class="modal-subtitle">' + data.subtitle + "</div>" +
        '<p class="modal-text">' + data.desc + "</p>" +
        '<div class="modal-actions">' + actions + "</div>"
      );
    };
    card.addEventListener("click", openProj);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProj();
      }
    });
  });

  var showcase = document.getElementById("projectsShowcase");
  var nextBtn = document.getElementById("projNext");
  var prevBtn = document.getElementById("projPrev");
  if (nextBtn && showcase) {
    nextBtn.addEventListener("click", function () {
      if (showcase.firstElementChild) showcase.appendChild(showcase.firstElementChild);
    });
  }
  if (prevBtn && showcase) {
    prevBtn.addEventListener("click", function () {
      if (showcase.lastElementChild) showcase.insertBefore(showcase.lastElementChild, showcase.firstElementChild);
    });
  }

  /* About Modal (Existing Profile Content) */
  var aboutBtn = document.getElementById("openAboutModalBtn");
  if (aboutBtn) {
    aboutBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">About Saniya Farooqui ♡</h2>' +
        '<div class="modal-subtitle">B.Sc. IT (Sem V · GPA 8.23) · Co-Founder of KisanX · Mumbai</div>' +
        '<p class="modal-text">Saniya Farooqui is a B.Sc. IT student at Patkar-Varde College, Mumbai University (Sem V, GPA 8.23 · FY 8.73 · SY 8.30) and a full-stack web developer in Mumbai &amp; Vasai-Virar who ships real products.</p>' +
        '<p class="modal-text">Co-Founder of <strong>KisanX</strong> (Avishkar Research Convention, Mumbai University) and builder of two live commercial client platforms (<strong>InstantSellMart</strong> &amp; <strong>Nidhi Pharmaceuticals</strong>). Certified by <strong>IIT Bombay (5x)</strong>, Deloitte job simulations (Tech + Cybersecurity) via Forage, and 7 external certifications.</p>' +
        '<div class="modal-actions"><a href="/RESUME.pdf" download class="btn btn-primary">Download Resume ↓</a></div>'
      );
    });
  }

  /* Skills Modal */
  var skillsBtn = document.getElementById("openSkillsModalBtn");
  if (skillsBtn) {
    skillsBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">Complete Technical Stack</h2>' +
        '<div class="modal-subtitle">Frontend · Backend · Databases · Mobile · Security</div>' +
        '<p class="modal-text"><strong>Frontend:</strong> React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</p>' +
        '<p class="modal-text"><strong>Backend &amp; APIs:</strong> Node.js, Express.js, PHP 8.2, REST APIs, JWT Auth, RazorpayX Webhooks</p>' +
        '<p class="modal-text"><strong>Databases &amp; Cloud:</strong> MongoDB, MySQL (InnoDB), Cloud Firestore, Firebase Auth</p>' +
        '<p class="modal-text"><strong>Mobile &amp; Languages:</strong> React Native (Expo), C++, Python, R, Git, GitHub</p>'
      );
    });
  }

  /* All Projects Modal (Includes Minor Projects) */
  var allProjBtn = document.getElementById("openAllProjectsBtn");
  if (allProjBtn) {
    allProjBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">All Shipped Projects</h2>' +
        '<div class="modal-subtitle">Client Platforms · Flagship Research · Client Websites</div>' +
        '<p class="modal-text"><strong>1. InstantSellMart (Client Paid):</strong> Reverse-commerce appliance resale &amp; 2-hr doorstep pickup (<a href="https://www.instantsellmart.com" target="_blank" rel="noopener">instantsellmart.com ↗</a>)</p>' +
        '<p class="modal-text"><strong>2. Nidhi Pharmaceuticals (Client Paid):</strong> International medicine marketplace on Firebase (<a href="https://nidhipharmaceutical.com/" target="_blank" rel="noopener">nidhipharmaceutical.com ↗</a>)</p>' +
        '<p class="modal-text"><strong>3. KisanX (Avishkar Flagship):</strong> Farmer-to-consumer marketplace (PHP/MySQL + MERN + React Native)</p>' +
        '<p class="modal-text"><strong>4. The Capital Home Website:</strong> Fast mobile-first real estate landing page (<a href="https://anniix.github.io/capital-home/" target="_blank" rel="noopener">Live Site ↗</a>)</p>' +
        '<p class="modal-text"><strong>5. Vastu Properties Website:</strong> React property listing app with dynamic filtering (<a href="https://anniix.github.io/vastuproperties/" target="_blank" rel="noopener">Live Site ↗</a>)</p>'
      );
    });
  }

  /* Journey Modal */
  var journeyBtn = document.getElementById("openJourneyModalBtn");
  if (journeyBtn) {
    journeyBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">Experience &amp; Journey</h2>' +
        '<div class="modal-subtitle">Jan 2026 – Present · Freelance &amp; Full-Stack Engineering</div>' +
        '<p class="modal-text"><strong>Freelance Full-Stack Web &amp; App Developer (Jan 2026 – Present):</strong> Shipped two major paid client platforms — InstantSellMart and Nidhi Pharmaceuticals — from architecture and database design to live deployment.</p>' +
        '<p class="modal-text"><strong>Avishkar Research Convention (2024–25):</strong> Co-founded and built KisanX, selected at Mumbai University\'s inter-collegiate research convention.</p>' +
        '<p class="modal-text"><strong>Deloitte Job Simulations (Forage, 2025–2026):</strong> Technology &amp; Cybersecurity virtual simulations covering enterprise workflows, threat analysis, and secure API practices.</p>'
      );
    });
  }

  /* Certifications Modal (All 7 Real Certs) */
  function openCertModal() {
    openModal(
      '<h2 class="modal-title" id="modalTitle">Certifications &amp; Credentials (7)</h2>' +
      '<div class="modal-subtitle">IIT Bombay (5x) · Deloitte (Forage) · CS4ALL / Erasmus+</div>' +
      '<p class="modal-text">• <strong>IIT Bombay Spoken Tutorial (5x):</strong> Advanced C++, PHP &amp; MySQL, R Programming, HTML, LibreOffice/IT</p>' +
      '<p class="modal-text">• <strong>Deloitte Technology Job Simulation</strong> — Forage (March 2026)</p>' +
      '<p class="modal-text">• <strong>Deloitte Cybersecurity Job Simulation</strong> — Forage (June 2025)</p>' +
      '<p class="modal-text">• <strong>Python for Cyber Security</strong> — CS4ALL / Erasmus+</p>'
    );
  }
  var certBtn = document.getElementById("openCertModalBtn");
  var moreCert = document.getElementById("moreCertCard");
  if (certBtn) certBtn.addEventListener("click", openCertModal);
  if (moreCert) moreCert.addEventListener("click", openCertModal);

  /* Achievements Modal */
  var achBtn = document.getElementById("openAchModalBtn");
  if (achBtn) {
    achBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">Achievements &amp; Milestones ♡</h2>' +
        '<div class="modal-subtitle">Academics · Production Delivery · Leadership</div>' +
        '<p class="modal-text">🏆 <strong>Avishkar Research Convention:</strong> Selected &amp; presented KisanX at Mumbai University (2024–25)</p>' +
        '<p class="modal-text">💼 <strong>2 Paid Client Platforms Shipped:</strong> InstantSellMart &amp; Nidhi Pharmaceuticals live in production</p>' +
        '<p class="modal-text">🎓 <strong>Consistent Top Performer:</strong> FY GPA 8.73 · SY GPA 8.30 · Sem V GPA 8.23 · HSC 86.17% · SSC 85.60%</p>' +
        '<p class="modal-text">🌟 <strong>Best Personality Award (HSC):</strong> Recognized for leadership, communication, and teamwork</p>'
      );
    });
  }

  /* Contact Modal (Direct WhatsApp + Email) */
  var contactBtn = document.getElementById("openContactModalBtn");
  if (contactBtn) {
    contactBtn.addEventListener("click", function () {
      openModal(
        '<h2 class="modal-title" id="modalTitle">Send a Message ♡</h2>' +
        '<div class="modal-subtitle">Open for Freelance Projects &amp; Internships · Reply within 24h</div>' +
        '<form class="contact-form" id="contactForm">' +
        '  <input type="text" id="cfName" placeholder="Your Name" required />' +
        '  <input type="email" id="cfEmail" placeholder="Your Email" required />' +
        '  <textarea id="cfMsg" rows="4" placeholder="Tell me about your freelance project or internship opportunity..." required></textarea>' +
        '  <button type="submit" class="btn btn-primary">Send via WhatsApp →</button>' +
        "</form>"
      );
      var form = document.getElementById("contactForm");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var name = document.getElementById("cfName").value.trim();
          var email = document.getElementById("cfEmail").value.trim();
          var msg = document.getElementById("cfMsg").value.trim();
          var text = "Hello Saniya,\n\n👤 Name: " + name + "\n📧 Email: " + email + "\n\n💬 Message:\n" + msg;
          window.open("https://wa.me/917666886033?text=" + encodeURIComponent(text), "_blank", "noopener");
          closeModal();
          showToast("Opening WhatsApp to send your message ♡");
        });
      }
    });
  }
})();


/* ================================================================
   MOBILE STACKED CARD DECK FOLD EFFECT
================================================================ */
(function () {
  if (!window.matchMedia || !window.matchMedia("(max-width: 768px)").matches) return;

  var deckSelectors = [
    ".projects-section .projects-detailed-grid",
    ".projects-section .more-projects-grid",
    ".services-section .services-grid",
    ".blog-section .blog-grid",
    ".certifications-section .four-card-grid",
    ".achievements-section .four-card-grid"
  ];

  var decks = [];
  function syncDeckOffsets() {
    deckSelectors.forEach(function (sel) {
      var container = document.querySelector(sel);
      if (!container) return;
      var section = container.closest("section");
      var leftHeader = section ? section.querySelector(".section-left") : null;
      if (leftHeader) {
        var deckTop = Math.round(70 + leftHeader.getBoundingClientRect().height + 8);
        container.style.setProperty("--deck-top", deckTop + "px");
      }
    });
  }

  deckSelectors.forEach(function (sel) {
    var container = document.querySelector(sel);
    if (!container) return;
    var cards = Array.prototype.slice.call(container.children);
    cards.forEach(function (card, idx) {
      card.style.setProperty("--stack-i", String(idx));
    });
    if (cards.length > 1) decks.push(cards);
  });

  syncDeckOffsets();
  window.addEventListener("load", syncDeckOffsets);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncDeckOffsets);
  }
  window.addEventListener("resize", syncDeckOffsets, { passive: true });

  if (!decks.length) return;

  var ticking = false;
  function updateStackFold() {
    ticking = false;
    decks.forEach(function (cards) {
      for (var i = 0; i < cards.length - 1; i++) {
        var current = cards[i];
        var next = cards[i + 1];
        var curRect = current.getBoundingClientRect();
        var nextRect = next.getBoundingClientRect();
        var stickyTop = parseFloat(window.getComputedStyle(current).top) || (82 + i * 14);
        var overlap = (stickyTop + curRect.height) - nextRect.top;

        if (overlap > 0) {
          var ratio = Math.min(1, overlap / Math.max(120, curRect.height));
          var scale = 1 - ratio * 0.06;
          var tilt = -ratio * 4;
          var bright = 1 - ratio * 0.06;
          current.style.transform =
            "perspective(900px) scale(" + scale.toFixed(3) + ") rotateX(" + tilt.toFixed(2) + "deg)";
          current.style.filter = "brightness(" + bright.toFixed(3) + ")";
        } else {
          current.style.transform = "";
          current.style.filter = "";
        }
      }
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateStackFold);
      }
    },
    { passive: true }
  );

  updateStackFold();
})();


/* ================================================================
   PERSISTENT SCROLL DOWN -> SCROLL UP + MOBILE BOTTOM-RIGHT TOP FAB
================================================================ */
(function () {
  var indicator = document.getElementById("scrollIndicator");
  var label = document.getElementById("scrollIndicatorText");
  var mobileFab = document.getElementById("mobileTopFab");

  function isAtBottom() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight;
    return scrollTop + window.innerHeight >= docHeight - 180;
  }

  function updateIndicator() {
    var bottom = isAtBottom();
    if (indicator && label) {
      indicator.classList.toggle("is-bottom", bottom);
      label.textContent = bottom ? "SCROLL UP" : "SCROLL DOWN";
      indicator.setAttribute("aria-label", bottom ? "Scroll back to top" : "Scroll down");
    }
    if (mobileFab) {
      mobileFab.classList.toggle("visible", bottom);
    }
  }

  if (indicator && label) {
    indicator.addEventListener("click", function () {
      if (isAtBottom()) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollBy({ top: Math.round(window.innerHeight * 0.85), behavior: "smooth" });
      }
    });
  }

  if (mobileFab) {
    mobileFab.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", updateIndicator, { passive: true });
  window.addEventListener("resize", updateIndicator, { passive: true });
  updateIndicator();
})();


/* ================================================================
   SCROLL PROGRESS BAR & STAGGERED REVEAL ANIMATIONS
================================================================ */
(function () {
  var progressBar = document.getElementById("scrollProgressBar");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      function () {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = pct.toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  var isMobile = window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
  var targets = [
    ".section-left",
    ".projects-head-row",
    ".skill-cat-group",
    ".timeline-item",
    ".journey-step-card",
    ".credentials-centerpiece",
    ".contact-details-col",
    ".contact-visual",
    ".quote-box"
  ];

  // On desktop, also stagger-reveal grid cards (on mobile they use sticky deck)
  if (!isMobile) {
    targets.push(
      ".detailed-project-card",
      ".compact-proj-card",
      ".service-card",
      ".blog-card",
      ".credential-card",
      ".achievement-card",
      ".polaroid"
    );
  }

  var nodes = document.querySelectorAll(targets.join(","));
  if (!nodes.length || !("IntersectionObserver" in window)) return;

  nodes.forEach(function (el) {
    el.classList.add("anim-reveal");
    var parent = el.parentElement;
    if (parent) {
      var idx = Array.prototype.indexOf.call(parent.children, el);
      if (idx > 0 && idx < 6) {
        el.style.setProperty("--reveal-delay", idx * 75 + "ms");
      }
    }
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  nodes.forEach(function (el) {
    observer.observe(el);
  });
})();
