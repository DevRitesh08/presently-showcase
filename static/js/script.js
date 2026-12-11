document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const heroMainImg = document.getElementById("heroMainImg");
  const heroPreviewToggle = document.getElementById("heroPreviewToggle");
  const heroPreviewLabel = document.getElementById("heroPreviewLabel");

  function setHeroPreview(mode) {
    if (!heroMainImg || !heroPreviewLabel) return;
    const isLight = mode === "light";
    heroMainImg.src = isLight ? heroMainImg.dataset.light : heroMainImg.dataset.dark;
    heroPreviewLabel.textContent = isLight ? "Light" : "Dark";
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("presently-showcase-theme", theme);
    if (themeToggleLabel) {
      themeToggleLabel.textContent = theme === "dark" ? "Light theme" : "Dark theme";
    }
    setHeroPreview(theme);
  }

  const savedTheme = localStorage.getItem("presently-showcase-theme") || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  if (heroPreviewToggle) {
    heroPreviewToggle.addEventListener("click", () => {
      const curr = heroPreviewLabel && heroPreviewLabel.textContent === "Light" ? "light" : "dark";
      setHeroPreview(curr === "dark" ? "light" : "dark");
    });
  }

  // Dual-element custom cursor with mix-blend-difference
  const ring = document.getElementById("cursorRing");
  const dot = document.getElementById("cursorDot");
  if (ring && dot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let rx = -999;
    let ry = -999;
    let tx = -999;
    let ty = -999;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx - 3.5}px, ${ty - 3.5}px, 0)`;
    });

    const tickCursor = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate3d(${rx - 19}px, ${ry - 19}px, 0)`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        ring.style.width = "54px";
        ring.style.height = "54px";
        dot.style.opacity = "0";
      });
      el.addEventListener("mouseleave", () => {
        ring.style.width = "38px";
        ring.style.height = "38px";
        dot.style.opacity = "1";
      });
    });
  }

  // Magnetic spring buttons (inspired by Portfolio MagneticButton)
  document.querySelectorAll(".magnetic").forEach((el) => {
    const strength = parseFloat(el.dataset.strength || "0.35");
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });

  // Mouse-tracking spotlight radial hover on cards
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Scroll progress bar & hero floating card parallax
  const scrollBar = document.getElementById("scrollProgress");
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar && maxScroll > 0) {
      scrollBar.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
    const y = window.scrollY;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0");
      const baseRotate = el.classList.contains("shot-left") ? -4 : 4;
      el.style.transform = `translate3d(0, ${y * speed}px, 0) rotate(${baseRotate}deg)`;
    });
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Scroll-velocity kinetic marquee (inspired by Portfolio HeroSection marquee)
  const track = document.getElementById("marqueeTrack");
  const segment = document.getElementById("marqueeSegment");
  if (track && segment) {
    for (let i = 0; i < 4; i += 1) {
      track.appendChild(segment.cloneNode(true));
    }
    let loopWidth = segment.getBoundingClientRect().width;
    let offset = 0;
    let direction = -1;
    let boost = 0;
    let lastScroll = window.scrollY;
    let lastTime = performance.now();

    window.addEventListener("resize", () => {
      loopWidth = segment.getBoundingClientRect().width || loopWidth;
    });

    window.addEventListener(
      "scroll",
      () => {
        const dy = window.scrollY - lastScroll;
        lastScroll = window.scrollY;
        if (dy !== 0) {
          direction = dy > 0 ? 1 : -1;
          boost = Math.min(340, Math.abs(dy) * 7);
        }
      },
      { passive: true }
    );

    const stepMarquee = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      boost *= Math.pow(0.08, dt);
      const speed = 48 + boost;
      offset += direction * speed * dt;
      if (loopWidth > 0) {
        if (offset <= -loopWidth) offset += loopWidth;
        if (offset > 0) offset -= loopWidth;
      }
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      requestAnimationFrame(stepMarquee);
    };
    requestAnimationFrame(stepMarquee);
  }

  // Intersection reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal-scroll").forEach((el) => observer.observe(el));

  // Teacher Step 06 view tabs
  const insightsImg = document.getElementById("insightsImg");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (insightsImg && btn.dataset.img) {
        insightsImg.src = btn.dataset.img;
      }
    });
  });
});
