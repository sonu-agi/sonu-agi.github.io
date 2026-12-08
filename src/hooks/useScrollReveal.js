import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const { threshold = 0.08, rootMargin = '0px 0px -30px 0px', triggerKey } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const targets = new Set([element]);
    element.querySelectorAll('.reveal-child, .animate-reveal').forEach((node) => {
      targets.add(node);
    });

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    targets.forEach((node) => observer.observe(node));

    return () => {
      targets.forEach((node) => observer.unobserve(node));
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerKey]);

  return ref;
};
