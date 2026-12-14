(function () {
  const SOUND_PATHS = {
    capture: "assets/audio/capture.mp3",
    snap: "assets/audio/snap.mp3",
    eject: "assets/audio/eject.mp3"
  };

  const SKILLS = [
    { category: "Programming Languages", items: [{ name: "Python" }, { name: "Java", level: "Basic" }, { name: "SQL" }, { name: "HTML" }, { name: "CSS" }] },
    { category: "Computer Science Coursework", items: [{ name: "DBMS" }, { name: "Object-Oriented Programming" }, { name: "Data Structures" }, { name: "Algorithms" }, { name: "Machine Learning" }, { name: "Natural Language Processing" }, { name: "Artificial Intelligence" }] },
    { category: "Data & ML Libraries", items: [{ name: "Pandas" }, { name: "NumPy" }, { name: "Scikit-Learn" }, { name: "Matplotlib" }] },
    { category: "Developer Tools", items: [{ name: "Git / GitHub" }, { name: "Google Colab" }, { name: "VS Code" }, { name: "Jupyter Notebook" }, { name: "Anaconda" }] }
  ];

  const PROJECTS = [
    {
      icon: "🧬",
      title: "AI-Driven Skin Disease Classification: A Deep Learning Approach",
      start: "2024-10",
      end: "2025-05",
      periodLabel: "Oct 2024 — May 2025",
      description: "Developed a hybrid Vision Transformer–ResNet model in Python to classify nine skin diseases, integrating LIME-based explainability. On the final-year Kaggle dataset, it outperformed EfficientNet, DenseNet, and a standalone Vision Transformer.",
      tags: ["Python", "Vision Transformer", "ResNet", "LIME"]
    },
    {
      icon: "🌱",
      title: "Agri Assist: An AI-Integrated Farmer Assistant",
      start: "2024-01",
      end: "2024-06",
      periodLabel: "Jan 2024 — Jun 2024",
      description: "Built a full-stack smart agriculture platform with Angular and Python featuring a responsive interface, REST API integration, and an AI chatbot for crop recommendations, weather analytics, soil monitoring, and market insights.",
      note: "Presented at the International Conference on Machine Learning and Data Engineering (April 2025).",
      tags: ["Angular", "Python", "REST API"]
    },
    {
      icon: "☁️",
      title: "Cutting-Edge Steel Damage Classification Powered by Cloud Technology",
      start: "2024-09",
      end: "2024-12",
      periodLabel: "Sep 2024 — Dec 2024",
      description: "Engineered a Python-based serverless system on AWS utilizing Amazon Rekognition, Lambda, and API Gateway to analyze multiple images concurrently for scalable industrial quality control and faster defect detection.",
      tags: ["Python", "Amazon Rekognition", "AWS Lambda", "API Gateway"]
    }
  ];

  const PUBLICATIONS = [
    { title: "Agri Assist: An AI Integrated Farmer Assistant", venue: "International Conference on Machine Learning and Data Engineering", date: "2025-04", dateLabel: "April 2025", url: "https://www.sciencedirect.com/science/article/pii/S1877050925017119" },
    { title: "A Holistic Approach to Handling Metallic Waste for Environmental Sustainability", venue: "3rd International Conference for Advancement in Technology (ICONAT)", date: "2024-12", dateLabel: "December 2024", url: "https://ieeexplore.ieee.org/abstract/document/10774699" },
    { title: "Image Denoising using Multiscale Transforms", venue: "The 15th International IEEE Conference on Computing, Communication and Networking Technologies", date: "2024-11", dateLabel: "November 2024", url: "https://ieeexplore.ieee.org/abstract/document/10724429" }
  ];

  const CERTIFICATIONS = [
    { name: "AWS Certified Developer – Associate", issuer: "Infosys Springboard", url: "certs/aws.jpeg" },
    { name: "Google AI Professional Certificate", issuer: "Google", url: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/5MN2NVDCKZKG" },
    { name: "Python Programming", issuer: "Kaggle", url: "certs/python.jpeg" }
  ];

  const PHOTOS = [
    { src: "assets/images/photo1.jpeg", width: 960, height: 1280, caption: "A coral rose photographed up close.", alt: "A coral-pink rose in bloom, photographed close against dark leaves." },
    { src: "assets/images/photo2.jpeg", width: 960, height: 1280, caption: "The sun ringed by a halo in a bright sky.", alt: "The sun surrounded by a faint circular halo in a blue, lightly clouded sky." },
    { src: "assets/images/photo3.jpeg", width: 960, height: 1280, caption: "A figure walking into the surf at dusk.", alt: "A silhouetted person stepping into ocean waves under a dusk sky." },
    { src: "assets/images/photo4.jpeg", width: 960, height: 1280, caption: "A cold drink on a ledge above a beach at sunset.", alt: "A mason jar drink with wafers on a wooden ledge, overlooking a busy beach at sunset." },
    { src: "assets/images/photo5.jpeg", width: 1280, height: 960, caption: "Houses and trees spread across a steep, forested hillside.", alt: "A wide view of a forested hillside with scattered houses under a clear sky." },
    { src: "assets/images/photo6.jpeg", width: 960, height: 1280, caption: "A wheeled cannon on a paved plaza at sunset with a solar tree and railway coach behind.", alt: "A vintage wheeled cannon on a circular stone pad in a tiled plaza at sunset, with a branching solar structure and a red-and-cream rail coach in the background." }
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsCssScrollTimeline = CSS.supports && CSS.supports("animation-timeline: scroll()");

  /* Toast Helper */
  const toastEl = document.getElementById("toast-status");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  };

  /* Circular Canvas Favicon */
  const iconLink = document.getElementById("favicon");
  if (iconLink) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      const size = Math.max(img.width, img.height) || 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      const scale = Math.max(size / img.width, size / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
      iconLink.type = "image/png";
      iconLink.href = canvas.toDataURL("image/png");
    };
    img.src = iconLink.href;
  }

  /* Render Data-Driven Sections */
  let activeTag = "";
  let searchQuery = "";

  const skillsEl = document.getElementById("skills-container");
  if (skillsEl) {
    skillsEl.innerHTML = SKILLS.map((g, i) => `
      <article class="skill-card reveal spot" style="--i:${i}">
        <div class="skill-card-head"><h3>${g.category}</h3></div>
        <ul class="skill-list">${g.items.map((it) => `<li>${it.name}${it.level ? ` <span class="badge-level">${it.level}</span>` : ""}</li>`).join("")}</ul>
      </article>`).join("");
  }

  const projectsEl = document.getElementById("projects-container");
  const pubsEl = document.getElementById("publications-container");
  const certsEl = document.getElementById("certifications-container");
  const clearFiltersBtn = document.getElementById("clear-work-filters");
  const searchInput = document.getElementById("work-search-input");

  const renderWorkLists = () => {
    const q = searchQuery.trim().toLowerCase();

    if (projectsEl) {
      const filteredProjects = PROJECTS.filter((p) => {
        const matchesTag = !activeTag || p.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());
        const matchesQuery = !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        return matchesTag && matchesQuery;
      });

      projectsEl.innerHTML = filteredProjects.length
        ? filteredProjects.map((p, i) => `
          <article class="project-card spot is-visible" style="--i:${i}">
            <div class="project-icon" aria-hidden="true">${p.icon}</div>
            <div>
              <header class="project-top">
                <h3>${p.title}</h3>
                <p class="project-period"><time datetime="${p.start}">${p.periodLabel.split(" — ")[0]}</time> — <time datetime="${p.end}">${p.periodLabel.split(" — ")[1]}</time></p>
              </header>
              <p class="project-body">${p.description}</p>
              ${p.note ? `<p class="project-note">${p.note}</p>` : ""}
              <ul class="tag-row" aria-label="Technologies">${p.tags.map((t) => `<li><button type="button" class="tag-chip ${activeTag === t ? "is-selected" : ""}" data-tag="${t}">${t}</button></li>`).join("")}</ul>
            </div>
          </article>`).join("")
        : `<p class="empty-filter-note">No builds match "${activeTag || searchQuery}".</p>`;
    }

    if (pubsEl) {
      const filteredPubs = PUBLICATIONS.filter((pub) => {
        if (activeTag) return false;
        return !q || pub.title.toLowerCase().includes(q) || pub.venue.toLowerCase().includes(q);
      });
      pubsEl.innerHTML = filteredPubs.length
        ? filteredPubs.map((pub, i) => `
          <li class="paper-item spot is-visible" style="--i:${i}">
            <div>
              <p class="paper-title">${pub.title}</p>
              <p class="paper-venue">${pub.venue} · <time datetime="${pub.date}">${pub.dateLabel}</time></p>
            </div>
            <a class="paper-link" href="${pub.url}" target="_blank" rel="noopener noreferrer">Read Paper &rarr;</a>
          </li>`).join("")
        : `<li class="paper-item"><p class="paper-venue">No publications match the current filter.</p></li>`;
    }

    if (certsEl) {
      const filteredCerts = CERTIFICATIONS.filter((c) => {
        if (activeTag) return false;
        return !q || c.name.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q);
      });
      certsEl.innerHTML = filteredCerts.length
        ? filteredCerts.map((c, i) => `
          <li class="is-visible" style="--i:${i}">
            <a class="cert-card spot" href="${c.url}" target="_blank" rel="noopener noreferrer" title="View Certificate">
              <p class="cert-name">${c.name}</p>
              <div class="cert-meta"><span class="cert-issuer">${c.issuer}</span><span class="cert-badge-icon" aria-label="Certificate">↗</span></div>
            </a>
          </li>`).join("")
        : `<li class="empty-filter-note">No certifications match the current filter.</li>`;
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.hidden = !activeTag && !q;
    }

    attachSpotlightListeners();
  };

  const photoGrid = document.getElementById("interactive-photo-grid");
  if (photoGrid) {
    photoGrid.innerHTML = PHOTOS.map((ph, i) => `
      <figure class="gallery-card" style="--i:${i}">
        <button class="photo-trigger" type="button" data-src="${ph.src}" data-caption="${ph.caption}" aria-label="View Photograph ${i + 1}">
          <img src="${ph.src}" width="${ph.width}" height="${ph.height}" alt="${ph.alt}" loading="lazy" decoding="async" />
        </button>
      </figure>`).join("");
  }

  /* Year, Shrinking Dashboard, Scroll Progress & Section Glow Effects */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const progressBar = document.querySelector(".scroll-progress");
  const header = document.querySelector("[data-header]");
  const gridLayer = document.getElementById("scroll-grid");
  const orb1 = document.getElementById("orb-1");
  const orb2 = document.getElementById("orb-2");
  const orb3 = document.getElementById("orb-3");
  const allSections = Array.from(document.querySelectorAll("main > section"));
  const photoSection = document.getElementById("photography");
  const galleryCards = Array.from(document.querySelectorAll("#interactive-photo-grid .gallery-card"));

  const applyCardTransform = (card) => {
    card.style.transform =
      "translate3d(var(--img-px, 0px), calc(var(--img-py, 0px) + var(--img-scroll-y, 0px)), 0) " +
      "rotate(calc(var(--img-rot, 0deg) + var(--img-scroll-rot, 0deg)))";
  };

  const updateScrollEffects = () => {
    const scrollTop = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || 800;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));

    if (progressBar && !supportsCssScrollTimeline) {
      progressBar.style.width = (ratio * 100) + "%";
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 45);
    }

    if (!reduceMotion) {
      if (gridLayer) {
        gridLayer.style.setProperty("--grid-y", `${-(scrollTop * 0.16).toFixed(1)}px`);
        gridLayer.style.setProperty("--grid-r", `${(Math.sin(ratio * Math.PI) * 1.1).toFixed(2)}deg`);
      }
      if (orb1) {
        orb1.style.setProperty("--orb1-x", `${(Math.sin(ratio * Math.PI * 2) * 55).toFixed(1)}px`);
        orb1.style.setProperty("--orb1-y", `${(scrollTop * 0.24).toFixed(1)}px`);
        orb1.style.setProperty("--orb1-s", `${(1 + ratio * 0.22).toFixed(3)}`);
      }
      if (orb2) {
        orb2.style.setProperty("--orb2-x", `${(-Math.cos(ratio * Math.PI * 2) * 60).toFixed(1)}px`);
        orb2.style.setProperty("--orb2-y", `${(scrollTop * 0.18 - 40).toFixed(1)}px`);
        orb2.style.setProperty("--orb2-s", `${(1.12 - ratio * 0.16).toFixed(3)}`);
      }
      if (orb3) {
        orb3.style.setProperty("--orb3-x", `${(Math.sin(ratio * Math.PI * 1.5) * 48).toFixed(1)}px`);
        orb3.style.setProperty("--orb3-y", `${(-scrollTop * 0.14).toFixed(1)}px`);
        orb3.style.setProperty("--orb3-s", `${(1 + Math.sin(ratio * Math.PI) * 0.22).toFixed(3)}`);
      }

      const viewportCenter = scrollTop + vh * 0.45;
      allSections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight || 1;
        const dist = Math.abs(viewportCenter - (top + height * 0.5));
        const proximity = Math.max(0.15, Math.min(1, 1 - dist / (vh * 1.1)));
        sec.style.setProperty("--sec-glow", proximity.toFixed(2));

        if (viewportCenter >= top && viewportCenter <= top + height) {
          const glowColor = sec.getAttribute("data-glow");
          if (glowColor && orb1) {
            orb1.style.background = `radial-gradient(circle, ${glowColor}, transparent 72%)`;
          }
        }
      });

      if (photoSection) {
        const rect = photoSection.getBoundingClientRect();
        const progressInPhoto = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
        galleryCards.forEach((card, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1;
          const scrollShiftY = progressInPhoto * 10 * dir;
          const scrollRot = progressInPhoto * 1.2 * dir;
          card.style.setProperty("--img-scroll-y", `${scrollShiftY.toFixed(1)}px`);
          card.style.setProperty("--img-scroll-rot", `${scrollRot.toFixed(2)}deg`);
          applyCardTransform(card);
        });
      }
    }
  };

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  if (photoSection && !reduceMotion) {
    photoSection.addEventListener("pointermove", (e) => {
      const rect = photoSection.getBoundingClientRect();
      const relX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100));
      const relY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100));
      photoSection.style.setProperty("--booth-gx", `${relX.toFixed(1)}%`);
      photoSection.style.setProperty("--booth-gy", `${relY.toFixed(1)}%`);

      if (gridLayer) {
        const gx = ((relX - 50) * -0.35).toFixed(1);
        gridLayer.style.setProperty("--grid-x", `${gx}px`);
      }

      galleryCards.forEach((card, idx) => {
        const cRect = card.getBoundingClientRect();
        const cx = cRect.left + cRect.width * 0.5;
        const cy = cRect.top + cRect.height * 0.5;
        const dx = (e.clientX - cx) / Math.max(120, window.innerWidth * 0.5);
        const dy = (e.clientY - cy) / Math.max(120, window.innerHeight * 0.5);
        const clampDx = Math.max(-1, Math.min(1, dx));
        const clampDy = Math.max(-1, Math.min(1, dy));
        const depth = idx % 2 === 0 ? 9 : -9;

        card.style.setProperty("--img-px", `${(clampDx * depth).toFixed(1)}px`);
        card.style.setProperty("--img-py", `${(clampDy * depth * 0.75).toFixed(1)}px`);
        card.style.setProperty("--img-rot", `${(clampDx * 1.4).toFixed(2)}deg`);
        applyCardTransform(card);
      });
    });

    photoSection.addEventListener("pointerleave", () => {
      photoSection.style.setProperty("--booth-gx", "50%");
      photoSection.style.setProperty("--booth-gy", "25%");
      galleryCards.forEach((card) => {
        card.style.setProperty("--img-px", "0px");
        card.style.setProperty("--img-py", "0px");
        card.style.setProperty("--img-rot", "0deg");
        applyCardTransform(card);
      });
    });
  }

  /* Live Time, Timezone & Non-Intrusive Weather */
  const timeEl = document.getElementById("dash-time");
  const tzEl = document.getElementById("dash-tz");
  const weatherEl = document.getElementById("dash-weather");

  const getShortTimezone = (date) => {
    try {
      const parts = new Intl.DateTimeFormat("en", { timeZoneName: "short" }).formatToParts(date);
      const tzPart = parts.find((p) => p.type === "timeZoneName");
      if (tzPart && tzPart.value) {
        if (tzPart.value.includes("+5:30") || tzPart.value === "GMT+5:30") return "IST";
        return tzPart.value;
      }
    } catch (e) {}
    return "IST";
  };

  const updateClock = () => {
    const now = new Date();
    if (timeEl) {
      timeEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    }
    if (tzEl) {
      tzEl.textContent = getShortTimezone(now);
    }
  };
  updateClock();
  setInterval(updateClock, 15000);

  const weatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 82) return "🌦️";
    return "⛈️";
  };

  const fetchWeather = (lat, lon) => {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.current_weather && weatherEl) {
          const temp = Math.round(data.current_weather.temperature);
          weatherEl.textContent = `${weatherIcon(data.current_weather.weathercode)} ${temp}°`;
        }
      })
      .catch(() => {});
  };

  fetchWeather(17.38, 78.48);
  if (weatherEl) {
    weatherEl.addEventListener("click", () => {
      if (!("geolocation" in navigator)) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeather(pos.coords.latitude.toFixed(2), pos.coords.longitude.toFixed(2));
          showToast("Updated weather for your location");
        },
        () => showToast("Could not access location"),
        { timeout: 5000 }
      );
    });
  }

  /* "Say Hello" Greeting & Share Link */
  const sayHelloBtn = document.getElementById("say-hello-btn");
  const portraitWrap = document.getElementById("portrait-wrap");
  const greetingClose = document.getElementById("greeting-close");
  const shareBtn = document.getElementById("share-portfolio-btn");
  let greetingTimer = null;

  const triggerGreeting = () => {
    if (!portraitWrap) return;
    portraitWrap.classList.add("is-greeting");
    portraitWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    clearTimeout(greetingTimer);
    greetingTimer = setTimeout(() => portraitWrap.classList.remove("is-greeting"), 8000);
  };

  if (sayHelloBtn) sayHelloBtn.addEventListener("click", triggerGreeting);
  if (greetingClose && portraitWrap) {
    greetingClose.addEventListener("click", () => {
      clearTimeout(greetingTimer);
      portraitWrap.classList.remove("is-greeting");
    });
  }

  const copyTextToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      return false;
    }
  };

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: document.title,
        text: "Portfolio of Bhanu Prakash Kakarla — Applied AI, IEEE Research & Photography",
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      const copied = await copyTextToClipboard(window.location.href);
      showToast(copied ? "Portfolio link copied to clipboard" : "Copy link from address bar");
    });
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "bpkakarla@gmail.com";
      const copied = await copyTextToClipboard(email);
      showToast(copied ? `Copied ${email}` : `Email: ${email}`);
    });
  }

  /* Staggered Delays + Scroll Reveal */
  document.querySelectorAll(".skills-grid, .projects-stack, .cert-grid, .pillars-grid, .paper-list, .open-gallery-grid").forEach((grid) => {
    Array.from(grid.children).forEach((child, i) => child.style.setProperty("--i", i));
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Dynamic Roles */
  const roleEl = document.getElementById("role-word");
  const rolePrefixEl = document.getElementById("role-prefix");
  const roles = [
    { prefix: "I am an", word: "AI & ML Enthusiast" },
    { prefix: "I am a", word: "Photophile" },
    { prefix: "I am an", word: "IEEE Publisher" }
  ];
  if (roleEl && !reduceMotion) {
    let roleIdx = 0;
    setInterval(() => {
      roleEl.classList.add("is-out");
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        if (rolePrefixEl) rolePrefixEl.textContent = roles[roleIdx].prefix;
        roleEl.textContent = roles[roleIdx].word;
        roleEl.classList.remove("is-out");
      }, 300);
    }, 2600);
  }

  /* Cursor Spotlight on Cards */
  const attachSpotlightListeners = () => {
    document.querySelectorAll(".spot").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const b = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - b.left) + "px");
        card.style.setProperty("--my", (e.clientY - b.top) + "px");
      });
    });
  };
  attachSpotlightListeners();

  /* Mobile Navigation & Active Scroll Spy */
  const navToggle = document.querySelector(".nav-toggle");
  const dashRight = document.getElementById("dash-right-menu");
  const navLinks = Array.from(document.querySelectorAll(".dash-link"));
  if (navToggle && dashRight) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      dashRight.classList.toggle("is-open", !expanded);
    });
    dashRight.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        dashRight.classList.remove("is-open");
      });
    });
  }

  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* Work Category Filter, Tag Filtering & Search with View Transitions API */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workGroups = document.querySelectorAll(".work-group");

  const runWorkTransition = (fn) => {
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  };

  renderWorkLists();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      runWorkTransition(() => {
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        workGroups.forEach((group) => {
          const type = group.getAttribute("data-group");
          group.hidden = filter !== "all" && filter !== type;
        });
      });
    });
  });

  if (projectsEl) {
    projectsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".tag-chip");
      if (!chip) return;
      const tag = chip.getAttribute("data-tag") || "";
      runWorkTransition(() => {
        activeTag = activeTag === tag ? "" : tag;
        renderWorkLists();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderWorkLists();
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      runWorkTransition(() => {
        activeTag = "";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderWorkLists();
      });
    });
  }

  /* Polaroid Live Camera */
  const captureBtn = document.getElementById("capture-btn");
  const cameraBody = document.getElementById("polaroid-camera");
  const cameraFlash = document.getElementById("camera-flash");
  const flashOverlay = document.getElementById("flash-overlay");
  const webcamPanel = document.getElementById("webcam-panel");
  const webcamVideo = document.getElementById("webcam-video");
  const webcamCanvas = document.getElementById("webcam-canvas");
  const snapWebcamBtn = document.getElementById("snap-webcam-btn");
  const closeWebcamBtn = document.getElementById("close-webcam-btn");
  const webcamError = document.getElementById("webcam-error");
  const selfieStrip = document.getElementById("selfie-strip");

  const preloadedSounds = {
    capture: new Audio(SOUND_PATHS.capture),
    snap: new Audio(SOUND_PATHS.snap),
    eject: new Audio(SOUND_PATHS.eject)
  };
  Object.values(preloadedSounds).forEach((el) => { el.preload = "metadata"; });

  const playPreloaded = (key) => {
    const el = preloadedSounds[key];
    if (!el) return null;
    try {
      el.pause();
      el.currentTime = 0;
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
      return el;
    } catch (e) {
      return null;
    }
  };

  let mediaStream = null;
  let ejectTimeoutId = null;

  const triggerFlash = () => {
    if (cameraFlash) {
      cameraFlash.classList.add("flash-fire");
      setTimeout(() => cameraFlash.classList.remove("flash-fire"), 180);
    }
    if (flashOverlay) {
      flashOverlay.classList.add("is-flashing");
      requestAnimationFrame(() => requestAnimationFrame(() => flashOverlay.classList.remove("is-flashing")));
    }
    if (cameraBody) {
      cameraBody.classList.add("is-snapping");
      setTimeout(() => cameraBody.classList.remove("is-snapping"), 240);
    }
  };

  const stopWebcam = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      mediaStream = null;
    }
    if (webcamVideo) webcamVideo.srcObject = null;
    if (webcamPanel) webcamPanel.classList.remove("is-open");
  };

  const openWebcam = async () => {
    if (webcamError) { webcamError.hidden = true; webcamError.textContent = ""; }
    if (webcamPanel) webcamPanel.classList.add("is-open");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (webcamError) {
        webcamError.hidden = false;
        webcamError.textContent = "Webcam is not supported in this browser or context.";
      }
      return;
    }

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      if (webcamVideo) webcamVideo.srcObject = mediaStream;
    } catch (err) {
      if (webcamError) {
        webcamError.hidden = false;
        webcamError.textContent = "Camera permission denied or unavailable. Please allow camera access and try again.";
      }
    }
  };

  const createEjectingSelfiePolaroid = (dataUrl) => {
    if (!selfieStrip) return;

    const card = document.createElement("figure");
    card.className = "selfie-polaroid is-developing";
    card.style.setProperty("--selfie-tilt", `${(Math.random() * 4 - 2).toFixed(1)}deg`);
    card.style.transform = "translateY(-100%)";

    const img = document.createElement("img");
    img.src = dataUrl;
    img.alt = "Live Polaroid print sliding out of the camera";

    const footer = document.createElement("div");
    footer.className = "selfie-footer";

    const label = document.createElement("span");
    label.className = "selfie-label";
    label.textContent = "Polaroid Print ✨";

    const dlBtn = document.createElement("button");
    dlBtn.type = "button";
    dlBtn.className = "download-once-btn";
    dlBtn.textContent = "Download";

    dlBtn.addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `polaroid-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      dlBtn.remove();
      label.textContent = "Saved 😊";
    }, { once: true });

    footer.appendChild(label);
    footer.appendChild(dlBtn);
    card.appendChild(img);
    card.appendChild(footer);
    selfieStrip.prepend(card);

    void card.offsetHeight;

    requestAnimationFrame(() => {
      const ejectAudio = playPreloaded("eject");
      const audioDur = ejectAudio ? ejectAudio.duration : NaN;
      const ejectDurationSec = Number.isFinite(audioDur) && audioDur > 0.3 ? Math.min(audioDur * 1.4, 12) : 3.6;

      card.style.transform = "";
      card.style.animationDelay = "0s";
      card.style.animation = `printerFeedOut ${ejectDurationSec}s cubic-bezier(0.22, 0.75, 0.36, 1) forwards`;
      img.style.transition = `filter ${ejectDurationSec}s ease-out`;

      card.classList.remove("is-developing");
      card.classList.add("is-developed");
    });
  };

  if (captureBtn) {
    captureBtn.addEventListener("click", () => {
      playPreloaded("capture");
      openWebcam();
    });
  }

  if (snapWebcamBtn && webcamVideo && webcamCanvas) {
    snapWebcamBtn.addEventListener("click", () => {
      playPreloaded("snap");
      triggerFlash();

      const w = webcamVideo.videoWidth || 640;
      const h = webcamVideo.videoHeight || 480;
      webcamCanvas.width = w;
      webcamCanvas.height = h;
      const ctx = webcamCanvas.getContext("2d");
      ctx.save();
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(webcamVideo, 0, 0, w, h);
      ctx.restore();

      const dataUrl = webcamCanvas.toDataURL("image/png");
      stopWebcam();

      clearTimeout(ejectTimeoutId);
      ejectTimeoutId = setTimeout(() => createEjectingSelfiePolaroid(dataUrl), 400);
    });
  }

  if (closeWebcamBtn) closeWebcamBtn.addEventListener("click", stopWebcam);

  /* Native <dialog> Lightbox */
  const triggers = Array.from(document.querySelectorAll(".photo-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = lightbox ? lightbox.querySelector("[data-lightbox-img]") : null;
  const lbCaption = lightbox ? lightbox.querySelector("[data-lightbox-caption]") : null;
  const lbCounter = lightbox ? lightbox.querySelector("[data-lightbox-counter]") : null;
  const lbClose = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;
  const lbPrev = lightbox ? lightbox.querySelector("[data-lightbox-prev]") : null;
  const lbNext = lightbox ? lightbox.querySelector("[data-lightbox-next]") : null;
  let currentIndex = 0;

  const showPhoto = (index) => {
    if (!triggers.length || !lightbox || !lbImg) return;
    currentIndex = (index + triggers.length) % triggers.length;
    const btn = triggers[currentIndex];
    const img = btn.querySelector("img");
    lbImg.src = btn.getAttribute("data-src") || (img ? img.src : "");
    lbImg.alt = img ? img.alt : "";
    if (lbCaption) lbCaption.textContent = btn.getAttribute("data-caption") || "";
    if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${triggers.length}`;
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showPhoto(index);
    if (!lightbox.open && typeof lightbox.showModal === "function") {
      lightbox.showModal();
    }
  };

  const closeLightbox = () => {
    if (lightbox && lightbox.open && typeof lightbox.close === "function") {
      lightbox.close();
    }
  };

  triggers.forEach((btn, idx) => btn.addEventListener("click", () => openLightbox(idx)));
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => showPhoto(currentIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => showPhoto(currentIndex + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
    });
  }
})();
