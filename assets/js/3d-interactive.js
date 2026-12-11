/* ================================================================
   3d-interactive.js
   - GPU-friendly 3D perspective geometric depth canvas
   - Mouse-driven 3D tilt + specular glare for cards & hero
   - Interactive project filter, inline view tabs & 3D modal viewer
================================================================ */
(function () {
  "use strict";

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------
     1. 3D PERSPECTIVE GEOMETRIC DEPTH CANVAS
  ------------------------------------------------ */
  function init3DCanvas() {
    var canvas = document.getElementById("hero3dCanvas");
    if (!canvas || prefersReduced) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var nodes = [];
    var nodeCount = 34;
    var isVisible = true;
    var rafId = null;
    var mouseX = 0;
    var mouseY = 0;
    var targetRotX = 0;
    var targetRotY = 0;
    var rotX = 0;
    var rotY = 0;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedNodes() {
      nodes = [];
      for (var i = 0; i < nodeCount; i++) {
        nodes.push({
          x: (Math.random() - 0.5) * 900,
          y: (Math.random() - 0.5) * 650,
          z: Math.random() * 600 - 200,
          r: Math.random() * 2.2 + 1.1,
          vz: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize();
    seedNodes();
    window.addEventListener("resize", resize);

    window.addEventListener("mousemove", function (e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = mouseX * 0.22;
      targetRotX = -mouseY * 0.16;
    });

    var t = 0;
    function frame() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      t += 0.008;
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      var dotColor = isDark ? "rgba(232, 160, 187, " : "rgba(176, 56, 106, ";
      var lineColor = isDark ? "rgba(244, 114, 182, " : "rgba(176, 56, 106, ";

      var fov = 480;
      var cx = width * 0.55;
      var cy = height * 0.5;
      var cosY = Math.cos(rotY + t * 0.15);
      var sinY = Math.sin(rotY + t * 0.15);
      var cosX = Math.cos(rotX);
      var sinX = Math.sin(rotX);

      var projected = [];
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.z += n.vz;
        if (n.z > 400) n.z = -200;
        if (n.z < -200) n.z = 400;

        var floatY = n.y + Math.sin(t * 1.4 + n.phase) * 10;

        // Rotate Y then X
        var rx = n.x * cosY - n.z * sinY;
        var rz = n.x * sinY + n.z * cosY;
        var ry = floatY * cosX - rz * sinX;
        var rz2 = floatY * sinX + rz * cosX;

        var depth = fov + rz2 + 260;
        if (depth <= 20) continue;
        var scale = fov / depth;
        var px = cx + rx * scale;
        var py = cy + ry * scale;
        var alpha = Math.max(0.08, Math.min(0.65, scale * 0.55));
        projected.push({ x: px, y: py, s: scale, a: alpha, r: n.r * scale });
      }

      // Draw subtle 3D mesh connections
      for (var a = 0; a < projected.length; a++) {
        for (var b = a + 1; b < projected.length; b++) {
          var dx = projected[a].x - projected[b].x;
          var dy = projected[a].y - projected[b].y;
          var distSq = dx * dx + dy * dy;
          if (distSq < 15000) {
            var lineAlpha = (1 - distSq / 15000) * 0.14;
            ctx.strokeStyle = lineColor + lineAlpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[a].x, projected[a].y);
            ctx.lineTo(projected[b].x, projected[b].y);
            ctx.stroke();
          }
        }
      }

      // Draw 3D nodes
      for (var k = 0; k < projected.length; k++) {
        var p = projected[k];
        ctx.fillStyle = dotColor + p.a.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.r), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(frame);
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(frame);
      }
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        isVisible = entries[0] ? entries[0].isIntersecting : true;
        if (isVisible) startLoop();
      }, { threshold: 0.01 });
      io.observe(canvas);
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) startLoop();
    });

    startLoop();
  }

  /* ------------------------------------------------
     2. MOUSE-DRIVEN 3D TILT + SPECULAR GLARE
  ------------------------------------------------ */
  function init3DTilt() {
    if (prefersReduced || !isFinePointer) return;

    var selectors = [
      "[data-tilt-3d]",
      ".hero-portrait",
      ".brand-card",
      ".stat-card",
      ".minor-card",
      ".service-card-3d",
      ".client-showcase-card"
    ];
    var elements = document.querySelectorAll(selectors.join(","));

    elements.forEach(function (el) {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = "true";

      var maxTilt = el.classList.contains("hero-portrait") ? 7 : 8;

      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var rotateY = (x - 0.5) * (maxTilt * 2);
        var rotateX = (0.5 - y) * (maxTilt * 2);

        el.style.setProperty("--glare-x", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--glare-y", (y * 100).toFixed(1) + "%");
        el.style.transform =
          "perspective(1100px) rotateX(" +
          rotateX.toFixed(2) +
          "deg) rotateY(" +
          rotateY.toFixed(2) +
          "deg) translateZ(8px)";
      });

      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------
     3. PROJECT FILTER BAR & INLINE CARD TABS
  ------------------------------------------------ */
  function initProjectControls() {
    var filterBtns = document.querySelectorAll(".proj-filter-btn");
    var filterItems = document.querySelectorAll("[data-proj-category]");

    if (filterBtns.length && filterItems.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cat = btn.dataset.filter;
          filterBtns.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");

          filterItems.forEach(function (item) {
            var cats = (item.dataset.projCategory || "").split(" ");
            if (cat === "all" || cats.indexOf(cat) !== -1) {
              item.style.display = "";
              item.classList.add("visible");
            } else {
              item.style.display = "none";
            }
          });
        });
      });
    }

    // Inline tab switchers inside Client Project cards
    document.querySelectorAll(".client-tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".client-showcase-card");
        if (!card) return;
        var target = btn.dataset.tab;
        card.querySelectorAll(".client-tab-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        card.querySelectorAll(".client-tab-panel").forEach(function (panel) {
          panel.classList.toggle("active", panel.dataset.panel === target);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    init3DTilt();
    initProjectControls();
    if ("requestIdleCallback" in window) {
      requestIdleCallback(init3DCanvas, { timeout: 250 });
    } else {
      setTimeout(init3DCanvas, 60);
    }
  });
})();
