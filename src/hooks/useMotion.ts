import { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useInViewOnce<T extends HTMLElement = HTMLDivElement>(
  rootMargin = '0px 0px -10% 0px'
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, rootMargin]);

  return [ref, visible];
}

export function useCountUp(target: number, start: boolean, durationMs = 1300): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState<number>(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!start) {
      return;
    }
    const t0 = performance.now();
    const id = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - t0) / durationMs);
      if (progress >= 1) {
        setValue(target);
        window.clearInterval(id);
      } else {
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [target, start, durationMs, reduced]);

  return value;
}

export function useHexDecodeText(finalText: string, durationMs = 1900): string {
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState<string>(finalText);

  useEffect(() => {
    if (reduced) {
      setText(finalText);
      return;
    }
    const hexChars = '0123456789ABCDEF';
    const t0 = performance.now();
    const id = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - t0) / durationMs);
      if (progress >= 1) {
        setText(finalText);
        window.clearInterval(id);
      } else {
        const revealed = Math.floor(finalText.length * progress);
        const tail = finalText
          .slice(revealed, revealed + 5)
          .replace(/./g, () => hexChars[Math.floor(Math.random() * 16)]);
        setText(finalText.slice(0, revealed) + tail);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [finalText, durationMs, reduced]);

  return text;
}
