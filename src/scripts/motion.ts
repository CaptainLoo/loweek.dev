import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let mm: gsap.MatchMedia | null = null;
let rafId = 0;

/**
 * Initialise le moteur de motion (Lenis + ScrollTrigger).
 * Tout est encapsulé dans gsap.matchMedia : sous `prefers-reduced-motion:
 * reduce`, rien n'est animé et le contenu reste intégralement visible (FR-008).
 */
export function initMotion(): void {
  cleanupMotion();
  document.documentElement.classList.add('js');

  mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Smooth scroll
    lenis = new Lenis({ lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);

    // Arrivée sur une URL avec ancre : se positionner immédiatement dessus
    if (location.hash) {
      const target = document.querySelector<HTMLElement>(location.hash);
      if (target) lenis.scrollTo(target, { immediate: true });
    }
    const raf = (time: number) => {
      lenis?.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Révélations au scroll : les éléments [data-reveal] reçoivent .is-inview
    for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => el.classList.add('is-inview'),
      });
    }

    // Sortie du hero : le bloc glisse et s'estompe pendant qu'on le quitte
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    if (hero) {
      gsap.to(hero, {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Timeline : la ligne verticale se dessine au fil de la lecture
    for (const line of document.querySelectorAll<HTMLElement>('[data-draw-line]')) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: line.parentElement,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: true,
          },
        },
      );
    }

    // Parallaxe discrète : [data-parallax] dérive verticalement (transform only)
    for (const el of document.querySelectorAll<HTMLElement>('[data-parallax]')) {
      const amount = Number(el.dataset.parallax) || 40;
      gsap.fromTo(
        el,
        { y: amount },
        {
          y: -amount,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };
  });

  // Scroll-hijack horizontal des projets phares : desktop animé uniquement.
  // Ailleurs (mobile, reduced-motion, sans JS), la section reste une piste
  // horizontale native avec scroll-snap.
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
    const section = document.querySelector<HTMLElement>('[data-hpan]');
    const track = document.querySelector<HTMLElement>('[data-hpan-track]');
    if (!section || !track) return;

    section.classList.add('is-hijacked');
    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      section.classList.remove('is-hijacked');
      gsap.set(track, { clearProps: 'transform' });
    };
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    // Contenu intégralement visible, aucune animation.
    for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      el.classList.add('is-inview');
    }
  });
}

/** Nettoyage complet, appelé avant chaque View Transition. */
export function cleanupMotion(): void {
  mm?.revert();
  mm = null;
  ScrollTrigger.getAll().forEach((st) => st.kill());
  cancelAnimationFrame(rafId);
  lenis?.destroy();
  lenis = null;
}

// Compatible View Transitions : ré-init après chaque navigation.
document.addEventListener('astro:page-load', initMotion);
document.addEventListener('astro:before-swap', cleanupMotion);
