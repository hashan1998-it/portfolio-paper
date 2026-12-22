'use client';
import { useEffect, useRef } from 'react';

export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    function update() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
      if (button) {
        button.hidden = window.scrollY < window.innerHeight;
        button.style.setProperty('--progress', String(progress * 100) + '%');
      }
    }
    update();
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    observer?.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <button
      hidden
      ref={ref}
      type="button"
      className="back-top"
      aria-label="Back to top"
      onClick={() => {
        if (location.hash)
          history.replaceState(
            history.state,
            '',
            location.pathname + location.search,
          );
        document.getElementById('main-content')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 11l7-7 7 7M12 4v16" />
      </svg>
    </button>
  );
}
