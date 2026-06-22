/* ============================================
   ROMANTIC APOLOGY — For Nora
   INTERACTIVE EDITION — All JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==============================
  // LOVE COUNTER
  // ==============================
  let heartCount = 0;
  const counterEl = document.getElementById('loveCounter');
  const counterNum = document.getElementById('counterNum');

  function addHearts(n = 1) {
    heartCount += n;
    counterNum.textContent = heartCount;
    counterEl.classList.remove('bump');
    void counterEl.offsetWidth; // force reflow
    counterEl.classList.add('bump');
    setTimeout(() => counterEl.classList.remove('bump'), 400);
  }

  // Show counter after a short delay
  setTimeout(() => counterEl.classList.add('show'), 3000);

  // ==============================
  // CLICK HEART PARTICLES (global)
  // ==============================
  const heartEmojis = ['♡', '❤', '💕', '💗', '🤍', '💖'];

  function spawnClickHearts(x, y, count = 3) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div');
      heart.className = 'click-heart';
      heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = (x + (Math.random() - 0.5) * 40) + 'px';
      heart.style.top = (y + (Math.random() - 0.5) * 20) + 'px';
      heart.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1600);
    }
    addHearts(1);
  }

  // Click anywhere spawns hearts (outside interactive elements)
  document.addEventListener('click', (e) => {
    // Don't double-trigger on interactive elements (they handle their own)
    if (e.target.closest('.flip-card, .love-btn, .hold-love-btn, .lantern-btn, .love-note-trigger, .envelope, .ending-heart, #keepReadingBtn')) return;
    spawnClickHearts(e.clientX, e.clientY, 2);
  });

  // ==============================
  // SPARKLE CURSOR TRAIL
  // ==============================
  let lastSparkle = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 60) return;
    lastSparkle = now;

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = (e.clientX + (Math.random() - 0.5) * 10) + 'px';
    sparkle.style.top = (e.clientY + (Math.random() - 0.5) * 10) + 'px';

    const colors = ['#E8D5A8', '#F2D7D9', '#E0B4B7', '#C9A96E'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.boxShadow = `0 0 6px ${sparkle.style.background}`;

    const size = 3 + Math.random() * 5;
    sparkle.style.width = size + 'px';
    sparkle.style.height = size + 'px';

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  });

  // ==============================
  // PAGE LOADER
  // ==============================
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      setTimeout(() => startOpeningSequence(), 600);
    }, 800);
  });

  // ==============================
  // OPENING SEQUENCE
  // ==============================
  function startOpeningSequence() {
    const lines = [
      document.getElementById('openLine1'),
      document.getElementById('openLine2'),
      document.getElementById('openLine3'),
      document.getElementById('openLine4'),
    ];
    const btn = document.getElementById('openBtn');

    lines.forEach((line, i) => {
      setTimeout(() => line.classList.add('show'), 600 + i * 1200);
    });
    setTimeout(() => btn.classList.add('show'), 600 + lines.length * 1200 + 600);
  }

  // Keep reading button with ripple
  const keepReadingBtn = document.getElementById('keepReadingBtn');
  if (keepReadingBtn) {
    keepReadingBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Ripple effect
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = keepReadingBtn.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      ripple.style.width = ripple.style.height = '20px';
      keepReadingBtn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1200);

      spawnClickHearts(e.clientX, e.clientY, 6);

      setTimeout(() => {
        document.getElementById('sorry').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);
    });
  }

  // ==============================
  // ENVELOPE INTERACTION
  // ==============================
  const envelopeBtn = document.getElementById('envelopeBtn');
  const envelopeHint = document.getElementById('envelopeHint');
  const sorryContent = document.getElementById('sorryContent');

  if (envelopeBtn) {
    envelopeBtn.addEventListener('click', (e) => {
      if (envelopeBtn.classList.contains('opened')) return;

      envelopeBtn.classList.add('opened');
      envelopeHint.style.display = 'none';

      // Spawn hearts from envelope
      const rect = envelopeBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      spawnClickHearts(cx, cy, 8);

      // Reveal content after envelope opens
      setTimeout(() => {
        sorryContent.classList.add('revealed');
        // Trigger animations on newly revealed content
        setTimeout(() => {
          sorryContent.querySelectorAll('[data-animate]').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 300);
          });
        }, 500);
      }, 800);
    });
  }

  // ==============================
  // SECRET LOVE NOTES
  // ==============================
  document.querySelectorAll('.love-note-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const noteId = trigger.getAttribute('data-note');
      const noteContent = document.getElementById(noteId);
      if (noteContent) {
        noteContent.classList.toggle('open');
        spawnClickHearts(e.clientX, e.clientY, 4);
      }
    });
  });

  // ==============================
  // SPARKLE ON HIGHLIGHTED WORDS
  // ==============================
  document.querySelectorAll('[data-sparkle]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const sparkle = document.createElement('div');
          sparkle.className = 'word-sparkle';
          sparkle.style.left = (Math.random() * 100) + '%';
          sparkle.style.top = (Math.random() * 100) + '%';
          el.style.position = 'relative';
          el.appendChild(sparkle);
          setTimeout(() => sparkle.remove(), 600);
        }, i * 80);
      }
    });

    el.addEventListener('click', (e) => {
      spawnClickHearts(e.clientX, e.clientY, 3);
    });
  });

  // ==============================
  // FLIP CARDS
  // ==============================
  let flippedCount = 0;
  const totalCards = 8;
  const cardsProgress = document.getElementById('cardsProgress');
  const cardsSecret = document.getElementById('cardsSecret');

  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (card.classList.contains('flipped')) return;

      card.classList.add('flipped');
      flippedCount++;

      // Hearts burst
      spawnClickHearts(e.clientX, e.clientY, 5);

      // Update progress
      cardsProgress.classList.add('show');
      cardsProgress.textContent = `${flippedCount} of ${totalCards} revealed`;

      // Secret message when all flipped
      if (flippedCount >= totalCards) {
        setTimeout(() => {
          cardsSecret.classList.add('revealed');
          // Big celebration
          for (let i = 0; i < 5; i++) {
            setTimeout(() => {
              const x = window.innerWidth * (0.2 + Math.random() * 0.6);
              const y = window.innerHeight * (0.3 + Math.random() * 0.4);
              spawnClickHearts(x, y, 4);
            }, i * 300);
          }
        }, 600);
      }
    });
  });

  // ==============================
  // LOVE BUTTONS (I Love You section)
  // ==============================
  document.querySelectorAll('.love-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('clicked')) return;

      btn.classList.add('clicked');

      // Heart explosion from button
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'explosion-heart';
        heart.textContent = '♡';
        heart.style.left = cx + 'px';
        heart.style.top = cy + 'px';
        heart.style.color = ['#C4878E', '#E0B4B7', '#F2D7D9', '#C9A96E'][Math.floor(Math.random() * 4)];

        const angle = (Math.PI * 2 / 8) * i + (Math.random() - 0.5) * 0.5;
        const dist = 60 + Math.random() * 80;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        const rot = (Math.random() - 0.5) * 720;

        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        heart.style.setProperty('--rot', rot + 'deg');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
      }

      addHearts(3);
    });
  });

  // ==============================
  // HOLD TO LOVE
  // ==============================
  const holdBtn = document.getElementById('holdLoveBtn');
  const holdRing = document.getElementById('holdRing');
  const loveWarmth = document.getElementById('loveWarmth');
  let holdInterval = null;
  let holdProgress = 0;
  const circumference = 2 * Math.PI * 62;

  if (holdRing) {
    holdRing.style.strokeDasharray = circumference;
    holdRing.style.strokeDashoffset = circumference;
  }

  function startHold() {
    holdProgress = 0;
    holdInterval = setInterval(() => {
      holdProgress = Math.min(holdProgress + 2, 100);
      const offset = circumference - (holdProgress / 100) * circumference;
      if (holdRing) holdRing.style.strokeDashoffset = offset;

      // Warmth effect grows
      if (loveWarmth) loveWarmth.style.opacity = holdProgress / 100 * 0.6;

      // Spawn hearts as you hold
      if (holdProgress % 10 === 0) {
        const rect = holdBtn.getBoundingClientRect();
        const angle = Math.random() * Math.PI * 2;
        const dist = 60 + Math.random() * 40;
        spawnClickHearts(
          rect.left + rect.width / 2 + Math.cos(angle) * dist,
          rect.top + rect.height / 2 + Math.sin(angle) * dist,
          1
        );
      }

      // Complete
      if (holdProgress >= 100) {
        clearInterval(holdInterval);
        holdInterval = null;

        // Massive celebration
        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            const rect = holdBtn.getBoundingClientRect();
            const angle = (Math.PI * 2 / 10) * i;
            const dist = 100 + Math.random() * 60;
            spawnClickHearts(
              rect.left + rect.width / 2 + Math.cos(angle) * dist,
              rect.top + rect.height / 2 + Math.sin(angle) * dist,
              3
            );
          }, i * 100);
        }

        // Fade warmth back out
        setTimeout(() => {
          if (loveWarmth) loveWarmth.style.opacity = 0;
          holdProgress = 0;
          if (holdRing) holdRing.style.strokeDashoffset = circumference;
        }, 2000);
      }
    }, 50);
  }

  function stopHold() {
    if (holdInterval) {
      clearInterval(holdInterval);
      holdInterval = null;
    }
    // Reset if not complete
    if (holdProgress < 100) {
      holdProgress = 0;
      if (holdRing) {
        holdRing.style.transition = 'stroke-dashoffset 0.4s ease';
        holdRing.style.strokeDashoffset = circumference;
        setTimeout(() => {
          if (holdRing) holdRing.style.transition = 'stroke-dashoffset 0.1s linear';
        }, 400);
      }
      if (loveWarmth) loveWarmth.style.opacity = 0;
    }
  }

  if (holdBtn) {
    holdBtn.addEventListener('mousedown', startHold);
    holdBtn.addEventListener('mouseup', stopHold);
    holdBtn.addEventListener('mouseleave', stopHold);
    holdBtn.addEventListener('touchstart', (e) => { e.preventDefault(); startHold(); });
    holdBtn.addEventListener('touchend', stopHold);
    holdBtn.addEventListener('touchcancel', stopHold);
  }

  // ==============================
  // FLOATING LANTERNS
  // ==============================
  const lanternBtn = document.getElementById('lanternBtn');
  if (lanternBtn) {
    lanternBtn.addEventListener('click', (e) => {
      const futureSection = document.getElementById('future');
      if (!futureSection) return;

      const rect = lanternBtn.getBoundingClientRect();
      const sectionRect = futureSection.getBoundingClientRect();

      // Create lantern
      const lantern = document.createElement('div');
      lantern.className = 'lantern';
      lantern.innerHTML = '<div class="lantern-body"><div class="lantern-glow"></div></div>';

      const startX = rect.left - sectionRect.left + rect.width / 2;
      const startY = rect.top - sectionRect.top;

      lantern.style.left = startX + 'px';
      lantern.style.top = startY + 'px';
      lantern.style.setProperty('--drift', ((Math.random() - 0.5) * 200) + 'px');

      futureSection.appendChild(lantern);

      // Hearts from button
      spawnClickHearts(e.clientX, e.clientY, 4);

      // Remove after animation
      setTimeout(() => lantern.remove(), 8500);
    });
  }

  // ==============================
  // INTERSECTION OBSERVER (Scroll animations)
  // ==============================
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15,
  };

  // Whole sections
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { root: null, rootMargin: '0px 0px -100px 0px', threshold: 0.05 });

  document.querySelectorAll('.fade-section').forEach(el => sectionObserver.observe(el));

  // Individual elements
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Skip elements inside unrevealed sorry-content
        const sorryContent = entry.target.closest('.sorry-content');
        if (sorryContent && !sorryContent.classList.contains('revealed')) return;

        const parent = entry.target.parentElement;
        const siblings = Array.from(parent.querySelectorAll('[data-animate]'));
        const index = siblings.indexOf(entry.target);
        const delay = Math.min(index * 150, 1200);

        setTimeout(() => entry.target.classList.add('visible'), delay);
        elementObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-animate]').forEach(el => {
    // Don't auto-animate sorry content items (they animate after envelope opens)
    const sorryContent = el.closest('.sorry-content');
    if (sorryContent) return;
    elementObserver.observe(el);
  });

  // ==============================
  // ENDING SECTION
  // ==============================
  const endingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startEndingSequence();
        endingObserver.unobserve(entry.target);
      }
    });
  }, { root: null, threshold: 0.3 });

  const endingSection = document.getElementById('ending');
  if (endingSection) endingObserver.observe(endingSection);

  let endingStarted = false;
  function startEndingSequence() {
    if (endingStarted) return;
    endingStarted = true;

    const lines = [
      document.getElementById('endLine1'),
      document.getElementById('endLine2'),
      document.getElementById('endLine3'),
      document.getElementById('endLine4'),
    ];
    const heart = document.getElementById('endHeart');

    lines.forEach((line, i) => {
      setTimeout(() => line.classList.add('show'), i * 2000);
    });
    setTimeout(() => heart.classList.add('show'), lines.length * 2000 + 1000);
  }

  // Click final heart = massive explosion
  const endHeart = document.getElementById('endHeart');
  if (endHeart) {
    endHeart.addEventListener('click', (e) => {
      const rect = endHeart.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      for (let i = 0; i < 25; i++) {
        setTimeout(() => {
          const heart = document.createElement('div');
          heart.className = 'explosion-heart';
          heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
          heart.style.left = cx + 'px';
          heart.style.top = cy + 'px';
          heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';

          const angle = Math.random() * Math.PI * 2;
          const dist = 80 + Math.random() * 180;
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist - 50;
          const rot = (Math.random() - 0.5) * 720;

          heart.style.setProperty('--tx', tx + 'px');
          heart.style.setProperty('--ty', ty + 'px');
          heart.style.setProperty('--rot', rot + 'deg');

          document.body.appendChild(heart);
          setTimeout(() => heart.remove(), 1500);
        }, i * 50);
      }

      addHearts(25);
    });
  }

  // ==============================
  // INTERACTIVE STAR FIELD (click to create stars)
  // ==============================
  function createStars() {
    const ending = document.getElementById('ending');
    if (!ending) return;

    for (let i = 0; i < 150; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 3 + 1;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.opacity = 0.2 + Math.random() * 0.6;
      star.style.animation = `starTwinkle ${2 + Math.random() * 4}s ease-in-out ${Math.random() * 5}s infinite, starDrift ${10 + Math.random() * 20}s ease-in-out ${Math.random() * 10}s infinite alternate`;

      if (Math.random() > 0.7) star.style.background = 'rgba(232, 213, 168, 0.9)';
      if (Math.random() > 0.9) {
        star.style.background = 'rgba(242, 215, 217, 0.9)';
        star.style.boxShadow = '0 0 6px rgba(242, 215, 217, 0.5)';
      }
      ending.appendChild(star);
    }
  }
  createStars();

  // Click sky to place stars
  if (endingSection) {
    endingSection.addEventListener('click', (e) => {
      if (e.target.closest('.ending-text, .ending-heart')) return;

      const rect = endingSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const star = document.createElement('div');
      star.className = 'user-star';
      star.style.left = x + 'px';
      star.style.top = y + 'px';
      endingSection.appendChild(star);

      addHearts(1);
    });
  }

  // ==============================
  // CAT SILHOUETTES
  // ==============================
  function createCatSilhouettes() {
    const ending = document.getElementById('ending');
    if (!ending) return;

    const cats = [
      `<svg width="60" height="50" viewBox="0 0 60 50"><path d="M15 48 C15 35 12 30 15 22 C18 14 22 12 25 8 L28 12 C30 10 32 10 34 12 L37 8 C40 12 44 14 47 22 C50 30 47 35 47 48 Z" fill="currentColor"/><circle cx="28" cy="20" r="1.5" fill="rgba(255,255,255,0.3)"/><circle cx="38" cy="20" r="1.5" fill="rgba(255,255,255,0.3)"/><path d="M10 45 Q5 42 2 48" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
      `<svg width="80" height="45" viewBox="0 0 80 45"><path d="M20 35 C20 25 18 20 22 15 C25 10 28 8 30 5 L33 9 C35 7 37 7 39 9 L42 5 C45 8 48 10 50 15 C54 20 52 25 55 30 C58 33 62 35 62 38 L55 38 L52 32 L48 38 L30 38 L27 32 L23 38 L18 38 Z" fill="currentColor"/><path d="M62 33 Q68 30 75 32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
      `<svg width="55" height="35" viewBox="0 0 55 35"><ellipse cx="28" cy="22" rx="22" ry="12" fill="currentColor"/><circle cx="42" cy="15" r="8" fill="currentColor"/><polygon points="38,8 41,3 44,8" fill="currentColor"/><polygon points="44,8 47,3 49,9" fill="currentColor"/><circle cx="42" cy="14" r="1" fill="rgba(255,255,255,0.3)"/><circle cx="46" cy="14" r="1" fill="rgba(255,255,255,0.3)"/><path d="M8 24 Q3 20 6 28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
    ];

    const positions = [
      { left: '8%', bottom: '5%' },
      { right: '12%', bottom: '3%' },
      { left: '45%', bottom: '8%' },
      { right: '30%', bottom: '4%' },
      { left: '25%', bottom: '2%' },
    ];

    positions.forEach((pos, i) => {
      const catDiv = document.createElement('div');
      catDiv.className = 'cat-silhouette';
      catDiv.innerHTML = cats[i % cats.length];
      Object.keys(pos).forEach(key => catDiv.style[key] = pos[key]);
      catDiv.style.color = 'rgba(255,255,255,0.12)';

      setTimeout(() => catDiv.classList.add('show'), 3000 + i * 2500);
      if (i > 1) {
        setInterval(() => catDiv.classList.toggle('show'), 8000 + i * 3000);
      }
      ending.appendChild(catDiv);
    });

    // Cat that follows cursor
    const follower = document.createElement('div');
    follower.className = 'cat-follower';
    follower.innerHTML = cats[0];
    follower.style.left = '50%';
    ending.appendChild(follower);

    setTimeout(() => follower.classList.add('show'), 6000);

    ending.addEventListener('mousemove', (e) => {
      const rect = ending.getBoundingClientRect();
      const x = e.clientX - rect.left;
      follower.style.left = Math.max(30, Math.min(x, rect.width - 80)) + 'px';
    });
  }
  createCatSilhouettes();

  // ==============================
  // SHOOTING STARS
  // ==============================
  function createShootingStar() {
    const ending = document.getElementById('ending');
    if (!ending) return;

    const star = document.createElement('div');
    star.style.cssText = `position:absolute;width:2px;height:2px;background:white;border-radius:50%;pointer-events:none;z-index:5;box-shadow:0 0 6px 2px rgba(255,255,255,0.4);`;
    star.style.left = (10 + Math.random() * 60) + '%';
    star.style.top = (5 + Math.random() * 40) + '%';

    star.animate([
      { transform: 'translateX(0) translateY(0) scaleX(1)', opacity: 1 },
      { transform: `translateX(${100 + Math.random() * 150}px) translateY(${50 + Math.random() * 80}px) scaleX(20)`, opacity: 0 }
    ], { duration: 800 + Math.random() * 400, easing: 'ease-out', fill: 'forwards' });

    ending.appendChild(star);
    setTimeout(() => star.remove(), 2000);
  }
  setInterval(() => { if (Math.random() > 0.6) createShootingStar(); }, 4000);

  // ==============================
  // FLOATING PETALS
  // ==============================
  const petalsContainer = document.getElementById('petalsContainer');
  const petalColors = ['#F2D7D9', '#E0B4B7', '#C4878E', '#E8D5A8', '#FADCE0'];

  function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    const size = 8 + Math.random() * 14;
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 12;
    const delay = Math.random() * 2;
    const wobble = (Math.random() - 0.5) * 100;

    petal.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}"><ellipse cx="12" cy="12" rx="10" ry="6" fill="${color}" opacity="0.7" transform="rotate(${Math.random() * 360} 12 12)"/></svg>`;
    petal.style.left = left + '%';
    petal.style.top = '-20px';

    petal.animate([
      { transform: `translateX(0) translateY(-20px) rotate(0deg)`, opacity: 0 },
      { opacity: 0.6, offset: 0.1 },
      { opacity: 0.5, offset: 0.9 },
      { transform: `translateX(${wobble}px) translateY(100vh) rotate(${180 + Math.random() * 360}deg)`, opacity: 0 }
    ], { duration: duration * 1000, delay: delay * 1000, easing: 'ease-in', fill: 'forwards' });

    petalsContainer.appendChild(petal);
    setTimeout(() => petal.remove(), (duration + delay) * 1000 + 500);
  }

  function startPetals() {
    for (let i = 0; i < 5; i++) setTimeout(createPetal, i * 800);
    setInterval(() => { if (Math.random() > 0.3) createPetal(); }, 2500);
  }
  setTimeout(startPetals, 2000);

  // ==============================
  // PARALLAX ON OPENING
  // ==============================
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const opening = document.getElementById('opening');
        if (opening && scrollY < window.innerHeight) {
          const opacity = 1 - scrollY / (window.innerHeight * 0.8);
          const translate = scrollY * 0.3;
          const text = opening.querySelector('.opening-text');
          if (text) {
            text.style.transform = `translateY(${translate}px)`;
            text.style.opacity = Math.max(0, opacity);
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // ==============================
  // AMBIENT GLOW
  // ==============================
  const ambientGlow = document.createElement('div');
  ambientGlow.style.cssText = `position:fixed;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(242,215,217,0.08) 0%,transparent 60%);pointer-events:none;z-index:0;transform:translate(-50%,-50%);transition:left 0.8s ease,top 0.8s ease;`;
  document.body.appendChild(ambientGlow);

  document.addEventListener('mousemove', (e) => {
    ambientGlow.style.left = e.clientX + 'px';
    ambientGlow.style.top = e.clientY + 'px';
  });

});
