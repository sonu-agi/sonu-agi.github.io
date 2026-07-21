import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target); 
          }
        });
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px 0px -50px 0px',
      }
    );

    // If the element has children with 'reveal-child' class, observe them too
    const children = element.querySelectorAll('.reveal-child');
    if (children.length > 0) {
      children.forEach(child => observer.observe(child));
    } else {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
        children.forEach(child => observer.unobserve(child));
      }
    };
  }, []);

  return ref;
};
