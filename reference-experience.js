(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lenis adds the soft desktop scroll feel used by the reference site.
  // Native scrolling remains available if the CDN is unavailable or motion is reduced.
  if (!reduceMotion) {
    import('https://cdn.jsdelivr.net/npm/lenis@1.3.23/+esm')
      .then(({ default: Lenis }) => {
        if (!Lenis) return;
        const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
        window.nitishPortfolioLenis = lenis;
      })
      .catch(() => document.documentElement.classList.add('native-scroll-fallback'));
  }

  // Tilt the floating hero identity card with pointer movement.
  const heroCard = document.getElementById('heroMiniCard');
  if (heroCard && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const resetHeroTilt = () => { heroCard.style.transform = 'perspective(1000px) rotateY(-14deg) rotateX(5deg) rotateZ(-3deg)'; };
    heroCard.addEventListener('pointermove', (event) => {
      const rect = heroCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroCard.style.transform = `perspective(1000px) rotateY(${(-14 + x * 18).toFixed(2)}deg) rotateX(${(5 - y * 15).toFixed(2)}deg) rotateZ(${-3 + x * 3}deg)`;
    });
    heroCard.addEventListener('pointerleave', resetHeroTilt);
  }

  // Doors navigate to the relevant portfolio section; project doors activate the existing filters.
  document.querySelectorAll('[data-door-filter]').forEach((door) => {
    door.addEventListener('click', () => {
      const filter = door.dataset.doorFilter;
      const filterButton = document.querySelector(`.filter-button[data-filter="${filter}"]`);
      if (filterButton) filterButton.click();
    });
  });

  // Interactive ability-card dialog with tilt, drag tracking, and flip interaction.
  const dialog = document.getElementById('abilityDialog');
  const openButton = document.getElementById('openAbilityCard');
  const closeButton = document.getElementById('closeAbilityCard');
  const flipButton = document.getElementById('flipAbilityCard');
  const card = document.getElementById('abilityHoloCard');

  if (dialog && openButton && closeButton && flipButton && card) {
    const resetCard = () => {
      card.classList.remove('is-flipped');
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      card.setAttribute('aria-label', 'Interactive ability card. Activate to flip.');
    };
    const flipCard = () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-label', flipped ? 'Ability card back. Activate to return to front.' : 'Interactive ability card. Activate to flip.');
    };

    openButton.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      resetCard();
    });
    closeButton.addEventListener('click', () => dialog.close());
    flipButton.addEventListener('click', flipCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        flipCard();
      }
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', resetCard);

    if (!reduceMotion) {
      let pointerDown = false;
      let startX = 0;
      let startY = 0;
      let baseX = 0;
      let baseY = 0;

      card.addEventListener('pointerdown', (event) => {
        pointerDown = true;
        startX = event.clientX;
        startY = event.clientY;
        card.setPointerCapture?.(event.pointerId);
      });
      card.addEventListener('pointermove', (event) => {
        if (!pointerDown) return;
        const rect = card.getBoundingClientRect();
        const dx = (event.clientX - rect.left) / rect.width - 0.5;
        const dy = (event.clientY - rect.top) / rect.height - 0.5;
        baseY = Math.max(-24, Math.min(24, dx * 34));
        baseX = Math.max(-20, Math.min(20, -dy * 28));
        if (!card.classList.contains('is-flipped')) {
          card.style.transform = `rotateX(${baseX.toFixed(2)}deg) rotateY(${baseY.toFixed(2)}deg)`;
        }
      });
      const endPointer = (event) => {
        if (!pointerDown) return;
        pointerDown = false;
        const moved = Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY);
        if (moved < 12 || Math.abs(event.clientX - startX) > 75) {
          // A tap or deliberate horizontal swipe flips the card; other drags tilt it.
          flipCard();
        }
        if (!card.classList.contains('is-flipped')) card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      };
      card.addEventListener('pointerup', endPointer);
      card.addEventListener('pointercancel', endPointer);
      card.addEventListener('pointerleave', () => {
        pointerDown = false;
        if (!card.classList.contains('is-flipped')) card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  }
})();
