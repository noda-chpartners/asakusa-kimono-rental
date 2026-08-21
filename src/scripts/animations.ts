import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.1
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
  const heroImage = document.querySelector<HTMLElement>('.hero__image');
  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (heroImage) {
    heroTimeline.fromTo(heroImage, { scale: 1.12 }, { scale: 1.035, duration: 1.8 }, 0);
  }

  if (heroItems.length) {
    heroTimeline.fromTo(
      heroItems,
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
      0.2
    );
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.fromTo(
      element,
      { y: 42, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 84%',
          once: true
        }
      }
    );
  });

  const cards = gsap.utils.toArray<HTMLElement>('[data-card]');
  if (cards.length) {
    gsap.fromTo(
      cards,
      { y: 64, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.plan-grid',
          start: 'top 80%',
          once: true
        }
      }
    );
  }

  if (heroImage) {
    gsap.to(heroImage, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }
}
