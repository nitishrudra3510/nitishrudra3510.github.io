(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const cards = [...document.querySelectorAll('.project-card')];
  document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      cards.forEach(card => { card.hidden = filter !== 'all' && !card.dataset.category.split(/\s+/).includes(filter); });
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }



  // Scroll progress, section-aware navigation, and quick-jump command palette.
  const progress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const pointerGlow = document.getElementById('pointerGlow');
  const palette = document.getElementById('commandPalette');
  const paletteInput = document.getElementById('paletteInput');
  const paletteList = document.getElementById('paletteList');
  const paletteTrigger = document.getElementById('commandTrigger');
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  let paletteIndex = 0;

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 600);
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

  if (pointerGlow && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('pointermove', event => {
      pointerGlow.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
    }, { passive: true });
  }

  const paletteButtons = () => [...(paletteList ? paletteList.querySelectorAll('button:not([hidden])') : [])];
  const openPalette = () => {
    if (!palette || typeof palette.showModal !== 'function') return;
    if (!palette.open) palette.showModal();
    if (paletteInput) { paletteInput.value = ''; paletteInput.focus(); }
    filterPalette('');
  };
  const closePalette = () => { if (palette && palette.open) palette.close(); if (paletteTrigger) paletteTrigger.focus(); };
  const filterPalette = query => {
    const normalized = query.trim().toLowerCase();
    if (!paletteList) return;
    paletteList.querySelectorAll('button').forEach(button => {
      button.hidden = normalized.length > 0 && !button.textContent.toLowerCase().includes(normalized);
    });
    paletteIndex = 0;
    focusPaletteItem();
  };
  const focusPaletteItem = () => {
    const items = paletteButtons();
    items.forEach((item, index) => item.classList.toggle('palette-selected', index === paletteIndex));
    if (items[paletteIndex]) items[paletteIndex].focus({ preventScroll: true });
  };
  if (paletteTrigger) paletteTrigger.addEventListener('click', openPalette);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (palette && palette.open) closePalette(); else openPalette();
    }
    if (!palette || !palette.open) return;
    const items = paletteButtons();
    if (event.key === 'ArrowDown') { event.preventDefault(); paletteIndex = (paletteIndex + 1) % Math.max(items.length, 1); focusPaletteItem(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); paletteIndex = (paletteIndex - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1); focusPaletteItem(); }
    if (event.key === 'Escape') { palette.close(); }
  });
  if (paletteInput) paletteInput.addEventListener('input', () => filterPalette(paletteInput.value));
  if (paletteList) paletteList.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const target = button.dataset.target;
    const action = button.dataset.action;
    palette.close();
    if (action === 'section') document.getElementById(target)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (action === 'link' && target === 'github') window.open('https://github.com/nitishrudra3510', '_blank', 'noopener,noreferrer');
    if (action === 'link' && target === 'linkedin') window.open('https://www.linkedin.com/in/nitish-rudra/', '_blank', 'noopener,noreferrer');
  });
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
  }

  // Accessible project case studies: concise engineering narratives, not fabricated demos.
  const projectDetails = {
    smartsupport: {
      type: 'FULL-STACK · AI-ASSISTED SUPPORT · RAG',
      title: 'SmartSupport AI',
      summary: 'A customer-support and developer-assistance platform that combines ticket workflows with LLM-assisted classification, summaries, suggested replies, and documentation-grounded retrieval. The public README marks the project as under development.',
      problem: 'Support teams need a consistent way to track tickets and find relevant documentation while helping users and developers troubleshoot issues.',
      focus: ['Ticket creation, assignment, prioritization, tracking, and resolution as described in the repository README', 'Role-based access for customer, support agent, and administrator roles', 'LLM-assisted ticket classification, conversation summaries, and suggested replies', 'RAG-based FAQ/documentation retrieval with source references', 'Developer troubleshooting assistance grounded in documentation'],
      implementation: 'The repository README lists React, Vite, TypeScript, FastAPI, PostgreSQL with pgvector, LLM/RAG, Docker, GitHub Actions, and Coolify. Redis and rate limiting are not listed in the current README, so they are intentionally not presented as implemented features here.',
      evidence: 'The repository currently states that the project is under development and that features, setup instructions, screenshots, and deployment details may change. No production deployment or performance metrics are claimed.',
      repo: 'https://github.com/nitishrudra3510/smartsupport-ai'
    },
    resume: {
      type: 'FULL-STACK · GENERATIVE AI',
      title: 'AI Resume Builder',
      summary: 'A web application focused on helping users create and manage resume content, with AI-assisted writing as part of the workflow.',
      problem: 'Resume writing can be repetitive. The product explores a guided interface for composing resume content and using an LLM API to assist with wording.',
      focus: ['React UI and reusable form components', 'Node.js / Express API integration', 'MongoDB data persistence', 'Safe handling of external AI API configuration'],
      implementation: 'The documented stack includes React, Node.js, Express, MongoDB, and the Google Gemini API. Review the repository README and current source to confirm the exact authentication, validation, and persistence behavior.',
      evidence: 'The repository is the source of truth for current features. Useful next improvements include end-to-end tests, clear AI-output review controls, and validation for incomplete or malformed input.',
      repo: 'https://github.com/nitishrudra3510/Ai-Resume-Builder'
    },
    sql: {
      type: 'FULL-STACK · DEVELOPER TOOL',
      title: 'CipherSQLStudio',
      summary: 'An interactive SQL learning platform designed around query practice, execution feedback, and AI-assisted explanations where implemented.',
      problem: 'Learning SQL is easier when users can experiment, inspect query results, and understand why a query behaves a certain way.',
      focus: ['React-based learning experience', 'Express routes and backend organization', 'SQL execution and result presentation', 'Database separation for query and learning data, if confirmed by the source'],
      implementation: 'The resume describes React, Node.js, PostgreSQL, MongoDB, and OpenAI API. Query execution must be implemented with careful input validation and least-privilege database access; verify the current repository before describing security guarantees.',
      evidence: 'Review the repository for supported SQL operations, setup instructions, and implemented AI hints. Future work could include isolated query execution, test fixtures, and query timeouts.',
      repo: 'https://github.com/nitishrudra3510/CipherSQLStudio-Interactive-SQL-Learning-Platform'
    },
    grocery: {
      type: 'SOFTWARE DEVELOPMENT · DATABASES',
      title: 'Grocery Inventory & Orders',
      summary: 'A database-backed inventory and order management application built to organize product information and order workflows.',
      problem: 'Inventory workflows require consistent product records, valid quantities, reliable price calculations, and traceable order details.',
      focus: ['Flask application structure', 'Product CRUD and form validation', 'MySQL-backed data persistence', 'Order processing and transaction handling where implemented'],
      implementation: 'The documented stack includes Python, Flask, MySQL, JavaScript, and Bootstrap. The repository should be used to confirm exact transaction handling, tests, and Docker setup before presenting them as implemented features.',
      evidence: 'Useful next steps include integration tests for invalid quantities, edge cases around order totals, and documented database setup instructions.',
      repo: 'https://github.com/nitishrudra3510/Grocery_Full_stack_web_app'
    },
    fraud: {
      type: 'AI/ML ENGINEERING · MULTI-AGENT SYSTEM',
      title: 'Multi-Agent On-Device Fraud Detection',
      summary: 'An AI/ML project described in the resume that explores behavioral signals, anomaly detection, risk scoring, and an audit-oriented dashboard.',
      problem: 'Fraud detection may benefit from combining multiple behavioral signals rather than relying on a single signal or model.',
      focus: ['Behavioral feature processing', 'Anomaly detection and risk scoring', 'Model evaluation and inference constraints', 'Export or optimization with ONNX / TensorFlow Lite where confirmed'],
      implementation: 'The resume mentions Python, PyTorch, TensorFlow, scikit-learn, LangChain/CrewAI, ONNX, TensorFlow Lite, and Streamlit. The direct project repository has not been confirmed, so these details should be checked against the implementation before publication.',
      evidence: 'This card links to the GitHub profile rather than a confirmed repository. Replace that link when the exact public repository is available; do not treat prototype results as production performance.',
      repo: 'https://github.com/nitishrudra3510'
    }
  };
  const projectDialog = document.getElementById('projectDialog');
  const closeProjectDialog = document.getElementById('closeProjectDialog');
  const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
  document.querySelectorAll('.project-detail-trigger').forEach(button => {
    button.addEventListener('click', () => {
      const detail = projectDetails[button.dataset.project];
      if (!detail || !projectDialog || typeof projectDialog.showModal !== 'function') return;
      setText('projectDialogType', detail.type);
      setText('projectDialogTitle', detail.title);
      setText('projectDialogSummary', detail.summary);
      setText('projectDialogProblem', detail.problem);
      setText('projectDialogImplementation', detail.implementation);
      setText('projectDialogEvidence', detail.evidence);
      const focusList = document.getElementById('projectDialogFocus');
      if (focusList) {
        focusList.replaceChildren();
        detail.focus.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          focusList.appendChild(li);
        });
      }
      const repoLink = document.getElementById('projectDialogRepo');
      if (repoLink) repoLink.href = detail.repo;
      projectDialog.showModal();
    });
  });
  if (closeProjectDialog && projectDialog) closeProjectDialog.addEventListener('click', () => projectDialog.close());
  if (projectDialog) projectDialog.addEventListener('click', event => {
    if (event.target === projectDialog) projectDialog.close();
  });

  document.querySelectorAll('.copy-contact').forEach(button => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy || '';
      const original = button.textContent;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(value);
        button.textContent = '✓';
      } catch {
        button.textContent = value;
        button.setAttribute('aria-label', value);
      }
      window.setTimeout(() => { button.textContent = original; }, 2200);
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const note = document.getElementById('contactFormNote');
    if (!name || !email || !message) {
      if (note) note.textContent = 'Please complete all fields before continuing.';
      return;
    }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    if (note) note.textContent = 'Opening your email app with a pre-filled draft. The message is not sent automatically.';
    window.location.href = `mailto:nitishyadav4006@gmail.com?subject=${subject}&body=${body}`;
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Magnetic hover response for primary actions, disabled on touch and reduced-motion devices.
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.magnetic-button').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.12;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
        button.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      button.addEventListener('pointerleave', () => { button.style.transform = ''; });
    });
  }

  // Subtle 3D project-card tilt + cursor-following light on desktop; no motion on touch/reduced-motion.
  const canTilt = matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canTilt) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 5.5;
        const rotateX = (0.5 - y) * 4.5;
        card.style.setProperty('--spot-x', `${Math.round(x * 100)}%`);
        card.style.setProperty('--spot-y', `${Math.round(y * 100)}%`);
        card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        card.style.setProperty('--spot-x', '50%');
        card.style.setProperty('--spot-y', '50%');
      });
    });
  }

  // Interactive hero object: restrained pointer parallax, with reduced-motion and touch safeguards.
  const heroCore = document.querySelector('.hero-core');
  if (heroCore && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = document.querySelector('.cinematic-hero');
    hero?.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - .5;
      const ny = (event.clientY - rect.top) / rect.height - .5;
      heroCore.style.setProperty('--tilt-x', `${(ny * -7).toFixed(2)}deg`);
      heroCore.style.setProperty('--tilt-y', `${(nx * 9).toFixed(2)}deg`);
      heroCore.style.transform = `translateY(-50%) perspective(900px) rotateX(${(ny * -5).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
    }, { passive: true });
    hero?.addEventListener('pointerleave', () => { heroCore.style.transform = ''; });
  }

  // Word-level entrance animation is CSS-driven; this class marks the hero as ready.
  document.documentElement.classList.add('portfolio-ready');
})();
