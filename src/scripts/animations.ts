import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimationOptions {
  root?: HTMLElement;
}

export function initReveals({ root }: AnimationOptions = {}): () => void {
  const scope = root ?? document;

  const targets = scope.querySelectorAll('[data-reveal]');

  const ctx = gsap.context(() => {
    targets.forEach((el) => {
      const delay = parseFloat((el as HTMLElement).dataset.revealDelay ?? '0');
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
          },
        }
      );
    });

    const groups = scope.querySelectorAll('[data-reveal-group]');
    groups.forEach((group) => {
      const children = group.children;
      gsap.fromTo(
        children,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
          },
        }
      );
    });
  }, scope as HTMLElement);

  return () => ctx.revert();
}

export function initMagnetic() {
  const magnets = document.querySelectorAll('[data-magnetic]');
  magnets.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = (el as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

export function initProjectFilters() {
  const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter ?? 'all';

      filters.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });

      cards.forEach((card) => {
        const categories = card.dataset.categories?.split(',') ?? [];
        const visible = filter === 'all' || categories.includes(filter);
        gsap.to(card, {
          opacity: visible ? 1 : 0,
          scale: visible ? 1 : 0.9,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => {
            card.style.display = visible ? '' : 'none';
          },
        });
        if (visible) {
          card.style.display = '';
        }
      });
    });
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(document.querySelectorAll('[data-reveal], [data-reveal-group] > *'), {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      return;
    }
    initReveals();
    initMagnetic();
    initProjectFilters();
  });
}