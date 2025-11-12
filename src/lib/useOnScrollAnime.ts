import { useEffect } from 'react';

export interface OnScrollAnimeOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Custom hook for animating elements on scroll using framer-motion and IntersectionObserver
 */
export default function useOnScrollAnime(
  selector = '.anime-on-scroll',
  options: OnScrollAnimeOptions = { threshold: 0.15 }
) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add animation class when element comes into view
            const element = entry.target as HTMLElement;
            element.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? '0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [selector, options.threshold, options.rootMargin]);
}
