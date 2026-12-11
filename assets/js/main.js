/* ==========================================================================
   DVP Cricket Tournament 2027 — Shared Scripts
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /** Single configuration constant for tournament schedule window & registration endpoint */
  const TOURNAMENT_CONFIG = {
    startDate: '2027-01-09T00:00:00+05:30',
    endDate: '2027-01-19T23:59:59+05:30',
    // Deploy your Google Apps Script Web App ("Anyone" access) and paste its /exec URL here:
    registrationWebAppUrl:
      'https://script.google.com/macros/s/AKfycbwGfKFoihkiBc0X9IQaVUfuucsRPqzd_K_0EEbRlFXe0n0Pr3jd64ES3zJJwMwvEkev/exec',
  };

  /** Complete Round 1 schedule (25 matches across Jan 10–16, Groups A–D) */
  const FIXTURES = [
    { day: 'Jan 10', group: 'Group B', teamA: 'Velikalu village', teamB: 'Vembuluru - A', time: '10:00 AM' },
    { day: 'Jan 10', group: 'Group C', teamA: 'Amuduru', teamB: 'Mopuru YoungStars', time: '12:00 PM' },
    { day: 'Jan 10', group: 'Group A', teamA: 'Mitta Vaddipalli - A', teamB: 'Sanganapalli', time: '02:00 PM' },
    { day: 'Jan 10', group: 'Group D', teamA: 'D.vellampalli - A', teamB: 'Thirthampadu', time: '04:00 PM' },

    { day: 'Jan 11', group: 'Group B', teamA: 'Kammapalli - A', teamB: 'KPR Soldiers', time: '09:00 AM' },
    { day: 'Jan 11', group: 'Group A', teamA: 'Lingasamudram - A', teamB: 'Naidupalm', time: '11:00 AM' },
    { day: 'Jan 11', group: 'Group A', teamA: 'Mittapalem - A', teamB: 'D.vaddipalli - B(Hari)', time: '01:00 PM' },
    { day: 'Jan 11', group: 'Group B', teamA: 'Lingasamudram - B', teamB: 'Marlagunata - C', time: '03:00 PM' },

    { day: 'Jan 12', group: 'Group C', teamA: 'Vemuluru (Samba Siva)', teamB: 'Kammapalli(Demon)', time: '09:00 AM' },
    { day: 'Jan 12', group: 'Group A', teamA: 'Mopuru Road', teamB: 'Kammapalli Stump Breakers', time: '11:00 AM' },
    { day: 'Jan 12', group: 'Group B', teamA: 'Matumadugu', teamB: 'Madhayatalem - A', time: '01:00 PM' },
    { day: 'Jan 12', group: 'Group D', teamA: 'Lingasamudram - C', teamB: 'Kammapalli F&F', time: '03:00 PM' },

    { day: 'Jan 13', group: 'Group C', teamA: 'Mittapalem - B', teamB: 'Maralagunata(Anji)', time: '09:00 AM' },
    { day: 'Jan 13', group: 'Group A', teamA: 'ALTHURUPADU(MOHAN)', teamB: 'MARLAGUNTA B', time: '11:00 AM' },
    { day: 'Jan 13', group: 'Group A', teamA: 'Madhayatalem Reddy', teamB: 'vadipalli D', time: '01:00 PM' },
    { day: 'Jan 13', group: 'Group C', teamA: 'Kuppayalem B', teamB: 'Mopuruvellampalli', time: '03:00 PM' },

    { day: 'Jan 14', group: 'Group D', teamA: 'VEMBULURU C', teamB: 'PALUGODU', time: '09:00 AM' },
    { day: 'Jan 14', group: 'Group A', teamA: 'VADDIPALLI A', teamB: 'DAKKILI SPIRIT 11S', time: '11:00 AM' },
    { day: 'Jan 14', group: 'Group A', teamA: 'ALTHURUPADU(HARINADH)', teamB: 'DIGUVA MARLAGUNTA', time: '01:00 PM' },
    { day: 'Jan 14', group: 'Group D', teamA: 'DVP B', teamB: 'KUPPAYAPALEM D', time: '03:00 PM' },

    { day: 'Jan 15', group: 'Group D', teamA: 'KUPPAYAPALEM(SANJAY)', teamB: 'MITTA VADDIPALLI B', time: '09:00 AM' },
    { day: 'Jan 15', group: 'Group B', teamA: 'MARLAGUNTA A', teamB: 'MOPURU RAISING STARS', time: '11:00 AM' },
    { day: 'Jan 15', group: 'Group A', teamA: 'DEVALAPALLI', teamB: 'VELIKALLU(BALU)', time: '01:00 PM' },
    { day: 'Jan 15', group: 'Group B', teamA: 'KUPPAYAPALEM A', teamB: 'MADHAYAPALEM B', time: '03:00 PM' },

    { day: 'Jan 16', group: 'Group C', teamA: 'YELLAVAJJULA PALLI', teamB: 'ALTHURUPADU VELLAMPALLI', time: '09:00 AM' },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navbar, Mobile Drawer & Active Section Highlighting ---------- */
  function initNavbar() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-links');

    if (header) {
      const onScrollHeader = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      onScrollHeader();
      window.addEventListener('scroll', onScrollHeader, { passive: true });
    }

    if (toggle && navList) {
      const closeMenu = () => {
        navList.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      };

      toggle.addEventListener('click', () => {
        const isOpen = navList.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      navList.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });

      document.addEventListener('click', (e) => {
        if (navList.classList.contains('is-open') && !header.contains(e.target)) {
          closeMenu();
        }
      });
    }

    // Highlight active section on landing page
    const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!sectionLinks.length || !('IntersectionObserver' in window)) return;

    const sectionMap = sectionLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const target = id ? document.getElementById(id) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (!sectionMap.length) return;

    const setActive = (activeLink) => {
      sectionLinks.forEach((l) => l.classList.remove('active'));
      if (activeLink) activeLink.classList.add('active');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sectionMap.find((item) => item.target === entry.target);
            if (match) setActive(match.link);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionMap.forEach((item) => observer.observe(item.target));
  }

  /* ---------- Scroll-Reveal Animations ---------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Scroll To Top Button ---------- */
  function initScrollTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle('visible', window.scrollY > 420);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ---------- Countdown Timer with Graceful Completed / Live States ---------- */
  function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const headingEl = document.getElementById('countdownHeading');
    const dotEl = document.getElementById('countdownDot');
    const bannerEl = document.getElementById('countdownStatus');

    const startMs = new Date(TOURNAMENT_CONFIG.startDate).getTime();
    const endMs = new Date(TOURNAMENT_CONFIG.endDate).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
    let timerId = null;

    function render() {
      const now = Date.now();
      const distance = startMs - now;

      if (distance <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';

        if (now <= endMs) {
          if (headingEl) headingEl.textContent = 'Tournament Live';
          if (dotEl) {
            dotEl.classList.add('is-live');
            dotEl.classList.remove('is-complete');
          }
          if (bannerEl) {
            bannerEl.hidden = false;
            bannerEl.classList.add('is-live');
            bannerEl.innerHTML = '<i class="fas fa-broadcast-tower" aria-hidden="true"></i> Tournament Live Now — Jan 9–19, 2027';
          }
        } else {
          if (headingEl) headingEl.textContent = 'Tournament Completed';
          if (dotEl) {
            dotEl.classList.remove('is-live');
            dotEl.classList.add('is-complete');
          }
          if (bannerEl) {
            bannerEl.hidden = false;
            bannerEl.classList.remove('is-live');
            bannerEl.innerHTML = '<i class="fas fa-trophy" aria-hidden="true"></i> Completed — Season 5 Concluded (Jan 9–19, 2027)';
          }
          if (timerId) {
            clearInterval(timerId);
            timerId = null;
          }
        }
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minutesEl.textContent = pad(minutes);
      secondsEl.textContent = pad(seconds);
    }

    render();
    if (Date.now() <= endMs) {
      timerId = setInterval(render, 1000);
    }
  }

  /* ---------- Animated Stat Counters ---------- */
  function initStatCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const formatNumber = (el, val) => {
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      return `${prefix}${val.toLocaleString('en-IN')}${suffix}`;
    };

    const animateCounter = (el) => {
      const target = Number(el.dataset.count) || 0;
      if (prefersReducedMotion) {
        el.textContent = formatNumber(el, target);
        return;
      }

      const duration = 1100;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = formatNumber(el, current);
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ---------- Infinite Gallery Carousel + Accessible Lightbox ---------- */
  function initGalleryAndLightbox() {
    const slider = document.getElementById('gallerySlider');
    const track = slider ? slider.querySelector('.gallery-track') : null;
    if (!slider || !track) return;

    const originalSlides = Array.from(track.children);
    const total = originalSlides.length;
    if (!total) return;

    const prevBtn = slider.querySelector('.slider-nav.prev');
    const nextBtn = slider.querySelector('.slider-nav.next');
    const counterEl = slider.querySelector('.gallery-counter');
    const dotsContainer = document.getElementById('galleryDots');

    // Clone edge slides for seamless infinite wrap
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[total - 1].cloneNode(true);
    firstClone.setAttribute('aria-hidden', 'true');
    lastClone.setAttribute('aria-hidden', 'true');
    track.appendChild(firstClone);
    track.insertBefore(lastClone, originalSlides[0]);

    let trackIndex = 1; // 1..total correspond to original slides 0..total-1
    let isTransitioning = false;
    let autoplayTimer = null;
    let lightboxOpen = false;

    const getLogicalIndex = () => (trackIndex - 1 + total) % total;

    // Build pagination dots
    const dots = [];
    if (dotsContainer) {
      originalSlides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `View photo ${idx + 1} of ${total}`);
        dot.addEventListener('click', () => {
          goToLogical(idx);
          restartAutoplay();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateIndicators() {
      const activeIdx = getLogicalIndex();
      if (counterEl) {
        counterEl.textContent = `${activeIdx + 1} / ${total}`;
      }
      dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));
    }

    function applyTransform(animate) {
      track.style.transition = animate && !prefersReducedMotion ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
      track.style.transform = `translateX(-${trackIndex * 100}%)`;
    }

    function snapIfClone() {
      if (trackIndex === 0) {
        trackIndex = total;
        applyTransform(false);
      } else if (trackIndex === total + 1) {
        trackIndex = 1;
        applyTransform(false);
      }
      isTransitioning = false;
      updateIndicators();
    }

    track.addEventListener('transitionend', snapIfClone);

    function moveBy(delta) {
      if (isTransitioning) return;
      if (prefersReducedMotion) {
        trackIndex += delta;
        if (trackIndex < 1) trackIndex = total;
        if (trackIndex > total) trackIndex = 1;
        applyTransform(false);
        updateIndicators();
        return;
      }
      isTransitioning = true;
      trackIndex += delta;
      applyTransform(true);
      updateIndicators();
      // Safety fallback in case transitionend doesn't fire
      setTimeout(() => {
        if (isTransitioning) snapIfClone();
      }, 560);
    }

    function goToLogical(idx) {
      if (isTransitioning) return;
      trackIndex = idx + 1;
      applyTransform(true);
      updateIndicators();
    }

    function startAutoplay() {
      if (prefersReducedMotion || lightboxOpen) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => moveBy(1), 5000);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        moveBy(-1);
        restartAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        moveBy(1);
        restartAutoplay();
      });
    }

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    slider.addEventListener('focusin', stopAutoplay);
    slider.addEventListener('focusout', startAutoplay);

    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveBy(1);
        restartAutoplay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveBy(-1);
        restartAutoplay();
      }
    });

    // Touch / pointer swipe support
    let touchStartX = 0;
    let touchStartY = 0;

    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
        stopAutoplay();
      },
      { passive: true }
    );

    track.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          moveBy(dx < 0 ? 1 : -1);
        }
        startAutoplay();
      },
      { passive: true }
    );

    // Initialize position
    applyTransform(false);
    updateIndicators();
    startAutoplay();

    // Lightbox modal
    const lightbox = document.getElementById('galleryLightbox');
    const lbImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
    const lbCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
    const lbClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    const lbPrev = lightbox ? lightbox.querySelector('.lightbox-nav.prev') : null;
    const lbNext = lightbox ? lightbox.querySelector('.lightbox-nav.next') : null;

    if (!lightbox || !lbImg) return;

    let lbIndex = 0;
    let lastFocusedEl = null;

    const getSlideImageInfo = (idx) => {
      const img = originalSlides[idx].querySelector('img');
      const webp = originalSlides[idx].querySelector('source[type="image/webp"]');
      return {
        src: webp ? webp.srcset : img.currentSrc || img.src,
        fallback: img.src,
        alt: img.alt || `Tournament Photo ${idx + 1}`,
      };
    };

    const showLightboxSlide = (idx) => {
      lbIndex = (idx + total) % total;
      const info = getSlideImageInfo(lbIndex);
      lbImg.src = info.src;
      lbImg.onerror = () => {
        if (lbImg.src !== info.fallback) lbImg.src = info.fallback;
      };
      lbImg.alt = info.alt;
      if (lbCaption) {
        lbCaption.textContent = `${info.alt} (${lbIndex + 1} / ${total})`;
      }
    };

    const openLightbox = (idx) => {
      lastFocusedEl = document.activeElement;
      lightboxOpen = true;
      stopAutoplay();
      showLightboxSlide(idx);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    };

    const closeLightbox = () => {
      lightboxOpen = false;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
      startAutoplay();
    };

    Array.from(track.children).forEach((slideEl) => {
      slideEl.addEventListener('click', () => {
        const idxAttr = Number(slideEl.dataset.slideIndex);
        openLightbox(Number.isFinite(idxAttr) ? idxAttr : getLogicalIndex());
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => showLightboxSlide(lbIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => showLightboxSlide(lbIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showLightboxSlide(lbIndex - 1);
      else if (e.key === 'ArrowRight') showLightboxSlide(lbIndex + 1);
    });
  }

  /* ---------- Fixtures Page (Splash, Sticky Date Tabs, Group Chips, Today Highlight) ---------- */
  function initFixturesPage() {
    const listEl = document.getElementById('fixturesList');
    if (!listEl) return;

    // Shorter, clean splash screen
    const splash = document.getElementById('splash-screen');
    const progressEl = document.getElementById('loadingProgress');

    if (splash) {
      if (prefersReducedMotion) {
        splash.classList.add('hidden');
        splash.style.display = 'none';
      } else {
        let progress = 20;
        if (progressEl) progressEl.style.width = `${progress}%`;
        const interval = setInterval(() => {
          progress = Math.min(100, progress + 28);
          if (progressEl) progressEl.style.width = `${progress}%`;
          if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              splash.classList.add('hidden');
              setTimeout(() => {
                splash.style.display = 'none';
              }, 360);
            }, 140);
          }
        }, 140);
      }
    }

    const emptyEl = document.getElementById('emptyState');
    const countEl = document.getElementById('fixturesCount');
    const dateTabsEl = document.getElementById('dateTabs');
    const groupChipsEl = document.getElementById('groupChips');

    const uniqueDays = Array.from(new Set(FIXTURES.map((f) => f.day)));
    const uniqueGroups = Array.from(new Set(FIXTURES.map((f) => f.group))).sort();

    let selectedDay = 'ALL';
    let selectedGroup = 'ALL';

    // Determine "today" string in 'Jan DD' format (specifically for Jan 2027 tournament dates)
    const now = new Date();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const todayLabel =
      now.getFullYear() === 2027
        ? `${monthNames[now.getMonth()]} ${now.getDate()}`
        : null;

    const getInitials = (name) =>
      name
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .trim()
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 3) || 'TM';

    const buildFilterChips = (container, items, allLabel, isGroup, onSelect) => {
      if (!container) return;
      container.innerHTML = '';

      const makeBtn = (value, label, active) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `filter-chip${isGroup ? ' group-chip' : ''}${active ? ' active' : ''}`;
        btn.textContent = label;
        btn.dataset.value = value;
        btn.setAttribute('aria-pressed', String(active));
        btn.addEventListener('click', () => {
          container.querySelectorAll('.filter-chip').forEach((c) => {
            c.classList.remove('active');
            c.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
          onSelect(value);
        });
        return btn;
      };

      container.appendChild(makeBtn('ALL', allLabel, true));
      items.forEach((item) => {
        const label = todayLabel && item === todayLabel ? `${item} • Today` : item;
        container.appendChild(makeBtn(item, label, false));
      });
    };

    const renderFixtures = () => {
      const filtered = FIXTURES.filter((f) => {
        const matchDay = selectedDay === 'ALL' || f.day === selectedDay;
        const matchGroup = selectedGroup === 'ALL' || f.group === selectedGroup;
        return matchDay && matchGroup;
      });

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${FIXTURES.length} matches`;
      }

      listEl.innerHTML = '';
      if (!filtered.length) {
        if (emptyEl) emptyEl.style.display = 'block';
        return;
      }
      if (emptyEl) emptyEl.style.display = 'none';

      const groupedByDate = filtered.reduce((acc, fixture) => {
        if (!acc[fixture.day]) acc[fixture.day] = [];
        acc[fixture.day].push(fixture);
        return acc;
      }, {});

      Object.entries(groupedByDate).forEach(([day, dayFixtures]) => {
        const isToday = todayLabel === day;

        const section = document.createElement('section');
        section.className = 'fixture-date-group';
        section.setAttribute('aria-label', `Matches on ${day}`);

        const heading = document.createElement('div');
        heading.className = `fixture-date-heading${isToday ? ' is-today' : ''}`;
        heading.innerHTML = `
          <h3><i class="fas fa-calendar-day" aria-hidden="true"></i> ${day}, 2027</h3>
          ${isToday ? '<span class="today-badge"><i class="fas fa-circle" aria-hidden="true"></i> Today</span>' : `<span class="fixtures-count">${dayFixtures.length} ${dayFixtures.length === 1 ? 'Match' : 'Matches'}</span>`}
        `;
        section.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'fixtures-grid';

        dayFixtures.forEach((f) => {
          const card = document.createElement('article');
          card.className = `glass-card fixture-card${isToday ? ' is-today' : ''}`;
          card.innerHTML = `
            <div class="fixture-meta-top">
              <span class="group-pill">${f.group}</span>
              <span class="time-pill"><i class="far fa-clock" aria-hidden="true"></i> ${f.time}</span>
            </div>
            <div class="fixture-matchup">
              <div class="team-side">
                <div class="team-badge" aria-hidden="true">${getInitials(f.teamA)}</div>
                <div class="team-name">${f.teamA}</div>
              </div>
              <div class="vs-pill" aria-label="versus">VS</div>
              <div class="team-side">
                <div class="team-badge" aria-hidden="true">${getInitials(f.teamB)}</div>
                <div class="team-name">${f.teamB}</div>
              </div>
            </div>
          `;
          grid.appendChild(card);
        });

        section.appendChild(grid);
        listEl.appendChild(section);
      });
    };

    buildFilterChips(dateTabsEl, uniqueDays, 'All Dates', false, (val) => {
      selectedDay = val;
      renderFixtures();
    });

    buildFilterChips(groupChipsEl, uniqueGroups, 'All Groups', true, (val) => {
      selectedGroup = val;
      renderFixtures();
    });

    renderFixtures();
  }

  /* ---------- Achievements ("Session Stars") Page ---------- */
  function initAchievementsPage() {
    const sessionButtons = document.querySelectorAll('.session-btn[data-session]');
    const panels = document.querySelectorAll('.stats-panel[data-session-panel]');
    if (!sessionButtons.length || !panels.length) return;

    const activateSession = (sessionNum) => {
      sessionButtons.forEach((btn) => {
        const isActive = btn.dataset.session === sessionNum;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      panels.forEach((panel) => {
        const show = panel.dataset.sessionPanel === sessionNum;
        panel.classList.toggle('is-active', show);
        panel.hidden = !show;
      });
    };

    sessionButtons.forEach((btn) => {
      btn.addEventListener('click', () => activateSession(btn.dataset.session));
    });

    const defaultBtn =
      Array.from(sessionButtons).find((btn) => btn.classList.contains('active')) ||
      sessionButtons[0];
    activateSession(defaultBtn.dataset.session);
  }

  /* ---------- Team Registration Page ---------- */
  function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    const membersContainer = document.getElementById('membersContainer');
    const addMemberBtn = document.getElementById('addMember');
    const countBadge = document.getElementById('memberCountBadge');
    const feedbackEl = document.getElementById('formFeedback');
    const successEl = document.getElementById('successMessage');

    if (!form || !membersContainer || !addMemberBtn) return;

    const MAX_MEMBERS = 10;
    const MIN_MEMBERS = 10;
    const phoneInput = document.getElementById('captainPhone');

    if (phoneInput) {
      const sanitizePhone = () => {
        const digitsOnly = phoneInput.value.replace(/\D/g, '').slice(0, 10);
        if (phoneInput.value !== digitsOnly) {
          phoneInput.value = digitsOnly;
        }
        phoneInput.setCustomValidity('');
      };

      phoneInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const allowedKeys = [
          'Backspace',
          'Delete',
          'Tab',
          'ArrowLeft',
          'ArrowRight',
          'Home',
          'End',
        ];
        if (allowedKeys.includes(e.key)) return;
        if (!/^[0-9]$/.test(e.key)) {
          e.preventDefault();
        }
      });

      phoneInput.addEventListener('input', sanitizePhone);
      phoneInput.addEventListener('paste', () => {
        requestAnimationFrame(sanitizePhone);
      });
      phoneInput.addEventListener('invalid', () => {
        phoneInput.setCustomValidity('Please enter a valid 10-digit phone number (numbers only).');
      });
    }

    let memberCount = 0;

    const showFeedback = (msg) => {
      if (!feedbackEl) return;
      if (!msg) {
        feedbackEl.hidden = true;
        feedbackEl.textContent = '';
      } else {
        feedbackEl.hidden = false;
        feedbackEl.textContent = msg;
      }
    };

    const updatePlayerNumbers = () => {
      const items = membersContainer.querySelectorAll('.member-item');
      memberCount = items.length;
      items.forEach((item, index) => {
        const num = index + 1;
        const label = item.querySelector('label');
        const input = item.querySelector('input');
        const removeBtn = item.querySelector('.remove-member');
        if (label) {
          label.setAttribute('for', `memberName${num}`);
          label.textContent = `Player ${num} Name *`;
        }
        if (input) {
          input.id = `memberName${num}`;
          input.placeholder = `Enter Player ${num} name`;
        }
        if (removeBtn) {
          removeBtn.disabled = memberCount <= 1;
          removeBtn.setAttribute('aria-label', `Remove Player ${num}`);
        }
      });

      if (countBadge) {
        countBadge.textContent = `${memberCount} / ${MAX_MEMBERS} Players Added`;
        countBadge.classList.toggle('is-ready', memberCount === MIN_MEMBERS);
      }

      addMemberBtn.disabled = memberCount >= MAX_MEMBERS;
    };

    const addMemberField = () => {
      if (memberCount >= MAX_MEMBERS) {
        showFeedback(`Maximum of ${MAX_MEMBERS} team members allowed.`);
        return;
      }
      showFeedback('');
      const nextNum = memberCount + 1;
      const memberDiv = document.createElement('div');
      memberDiv.className = 'member-item';
      memberDiv.innerHTML = `
        <button type="button" class="remove-member" aria-label="Remove Player ${nextNum}">&times;</button>
        <div class="form-group">
          <label for="memberName${nextNum}">Player ${nextNum} Name *</label>
          <input type="text" id="memberName${nextNum}" class="form-control" placeholder="Enter Player ${nextNum} name" required />
        </div>
      `;

      const removeBtn = memberDiv.querySelector('.remove-member');
      removeBtn.addEventListener('click', () => {
        if (membersContainer.children.length > 1) {
          memberDiv.remove();
          updatePlayerNumbers();
          showFeedback('');
        }
      });

      membersContainer.appendChild(memberDiv);
      updatePlayerNumbers();
    };

    addMemberField();
    addMemberBtn.addEventListener('click', addMemberField);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showFeedback('');

      const phoneValue = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      if (phoneInput && phoneValue.length !== 10) {
        showFeedback("Please enter a valid 10-digit Captain's Phone Number.");
        phoneInput.focus();
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (memberCount !== MIN_MEMBERS) {
        showFeedback(`Please add all ${MIN_MEMBERS} team members (${memberCount} added so far).`);
        return;
      }

      const players = [];
      for (let i = 1; i <= memberCount; i++) {
        const input = document.getElementById(`memberName${i}`);
        const name = input ? input.value.trim() : '';
        if (!name) {
          showFeedback(`Please enter name for Player ${i}.`);
          if (input) input.focus();
          return;
        }
        players.push(name);
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      try {
        const formData = {
          teamName: document.getElementById('teamName').value.trim(),
          teamCaptain: document.getElementById('teamCaptain').value.trim(),
          captainPhone: document.getElementById('captainPhone').value.trim(),
          player1: players[0] || '',
          player2: players[1] || '',
          player3: players[2] || '',
          player4: players[3] || '',
          player5: players[4] || '',
          player6: players[5] || '',
          player7: players[6] || '',
          player8: players[7] || '',
          player9: players[8] || '',
          player10: players[9] || '',
        };

        const response = await fetch(TOURNAMENT_CONFIG.registrationWebAppUrl, {
          method: 'POST',
          body: new URLSearchParams(formData),
        });

        if (!response.ok) {
          throw new Error(`Registration endpoint returned HTTP ${response.status}`);
        }

        const result = await response.json().catch(() => null);
        if (result && result.status === 'error') {
          throw new Error(result.message || 'Registration failed.');
        }

        form.hidden = true;
        if (successEl) successEl.hidden = false;
      } catch (err) {
        console.error('Error submitting form:', err);
        showFeedback('Unable to submit registration right now (registration service returned an error). Please contact the organizers or try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Registration';
        }
      }
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollReveal();
    initScrollTop();
    initCountdown();
    initStatCounters();
    initGalleryAndLightbox();
    initFixturesPage();
    initAchievementsPage();
    initRegistrationForm();
  });
})();
