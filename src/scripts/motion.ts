import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

function initMotion() {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotionQuery.matches) {
    // Ensure route spine is fully visible in reduced-motion mode
    const spinePath = document.querySelector<SVGPathElement>('[data-route-spine-path]');
    if (spinePath) {
      spinePath.style.strokeDashoffset = '0';
    }
    return;
  }

  // Smooth scroll with Lenis synced to GSAP ticker
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);
  window.addEventListener('scroll', () => ScrollTrigger.update(), { passive: true });

  const tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector<HTMLElement>(targetId);
      if (!targetEl) return;
      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -86 });
    });
  });

  // Scroll-drawn Red Route Line Spine
  const spinePath = document.querySelector<SVGPathElement>('[data-route-spine-path]');
  const spineWrap = document.querySelector<HTMLElement>('.spine-wrap') || document.querySelector<HTMLElement>('main');
  if (spinePath && spineWrap) {
    const pathLength = spinePath.getTotalLength();
    gsap.set(spinePath, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    gsap.to(spinePath, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: spineWrap,
        start: 'top 70%',
        end: 'bottom 85%',
        scrub: 0.35,
      },
    });
  }

  // Subtle velocity skew on the 13-District Highway Ticker
  const tickerBand = document.querySelector<HTMLElement>('[data-ticker-skew]');
  if (tickerBand) {
    const skewSetter = gsap.quickTo(tickerBand, 'skewX', {
      duration: 0.4,
      ease: 'power3.out',
    });

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const clamped = gsap.utils.clamp(-5.5, 5.5, velocity / 360);
        skewSetter(clamped);
      },
    });
  }

  // Non-blocking GPU-accelerated reveals via IntersectionObserver + GSAP
  // Elements stay opacity:1 by default (never stuck hidden on fast scroll / jumps / prints)
  const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          gsap.fromTo(
            el,
            { y: 20, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.95) {
        observer.observe(el);
      }
    });
  }

  // Hero subtle red speed-streak parallax
  const heroStreak = document.querySelector<HTMLElement>('[data-hero-streak]');
  const heroSection = document.querySelector<HTMLElement>('[data-hero]');
  if (heroStreak && heroSection) {
    gsap.to(heroStreak, {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Subtle header elevation state on scroll
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (header) {
    ScrollTrigger.create({
      start: 40,
      onEnter: () => header.classList.add('is-scrolled'),
      onLeaveBack: () => header.classList.remove('is-scrolled'),
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
