document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky nav state ---------- */
  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('navBurger');
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  document.getElementById('navMobile').querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- Animated gauges / rings / chart on view ---------- */
  const animateOnce = (el, cb) => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cb();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    obs.observe(el);
  };

  // Skin score gauge (circumference for r=68 -> 2*PI*68 ≈ 427.3)
  const gaugeArc = document.getElementById('gaugeArc');
  if (gaugeArc) {
    const circumference = 2 * Math.PI * 68;
    const score = 86;
    animateOnce(gaugeArc, () => {
      const offset = circumference - (score / 100) * circumference;
      gaugeArc.style.strokeDashoffset = offset;
    });
  }

  // Bars already animate via CSS var(--fill) transition, just needs class trigger
  document.querySelectorAll('.mock-bar').forEach(bar => {
    animateOnce(bar, () => bar.classList.add('animate'));
  });

  // Product match rings (r=27 -> circumference ≈ 169.6)
  document.querySelectorAll('.match-ring').forEach(ring => {
    const arc = ring.querySelector('.match-arc');
    const match = parseFloat(ring.dataset.match || '0');
    const circumference = 2 * Math.PI * 27;
    animateOnce(ring, () => {
      const offset = circumference - (match / 100) * circumference;
      arc.style.strokeDashoffset = offset;
    });
  });

  // Progress chart line draw
  const progressLine = document.querySelector('.progress-line');
  if (progressLine) {
    animateOnce(progressLine, () => {
      progressLine.style.strokeDashoffset = '0';
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});
