import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const mode = el.getAttribute('data-reveal');
      const delay = parseFloat(el.getAttribute('data-delay') || '0');
      const fromVars =
        mode === 'scale'
          ? { opacity: 0, scale: 0.92 }
          : { opacity: 0, y: 40 };

      gsap.from(el, {
        ...fromVars,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    gsap.utils.toArray('[data-float]').forEach((el) => {
      const yOffset = gsap.utils.random(8, 14) * (Math.random() > 0.5 ? 1 : -1);
      const rot = gsap.utils.random(3, 6) * (Math.random() > 0.5 ? 1 : -1);
      const duration = gsap.utils.random(2.5, 4);

      gsap.to(el, {
        y: yOffset,
        rotation: rot,
        duration,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    gsap.utils.toArray('[data-words]').forEach((block) => {
      const words = block.querySelectorAll('[data-word]');
      if (!words.length) return;

      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: block,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: true,
          },
        },
      );
    });
  }, document.body);

  ScrollTrigger.refresh();
  return () => ctx.revert();
}
