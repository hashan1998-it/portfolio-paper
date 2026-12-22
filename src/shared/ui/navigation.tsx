'use client';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';

const sections = ['About', 'Experience', 'Education', 'Skills', 'Projects'];
export function Navigation({
  current,
}: {
  current: '/' | '/about' | '/projects' | '/resume' | '/privacy' | '/contact';
}) {
  const trigger = useRef<HTMLElement>(null);

  const [hash, setHash] = useState('');
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = nav.current?.closest('header');
    if (!header) return;
    const root = document.documentElement;
    const measure = () => {
      root.style.setProperty(
        '--header-height',
        String(header.offsetHeight) + 'px',
      );
    };
    measure();
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(measure);
    observer?.observe(header);
    const targets = sections.map((name) => {
      const id = name.toLowerCase();
      const heading = document.getElementById(id);
      return { id, element: heading?.closest('section') ?? heading };
    });
    const sync = () => {
      const marker =
        header.offsetHeight + Math.min(160, window.innerHeight * 0.25);
      const active = targets.findLast(
        ({ element }) =>
          element && element.getBoundingClientRect().top <= marker,
      );
      setHash(active && window.scrollY > 0 ? '#' + active.id : '');
    };
    function dismiss(e: Event) {
      if (e.target instanceof Node && !nav.current?.contains(e.target))
        trigger.current?.parentElement?.removeAttribute('open');
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    if (current === '/') {
      window.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
    }
    const initial = window.location.hash;
    let frame = 0;
    const restore = () => {
      frame = requestAnimationFrame(() => {
        if (
          current === '/' &&
          initial === window.location.hash &&
          sections.some((name) => '#' + name.toLowerCase() === initial)
        ) {
          document
            .getElementById(initial.slice(1))
            ?.scrollIntoView({ behavior: 'instant' });
        }
        if (current === '/') sync();
      });
    };
    if (document.readyState === 'complete') restore();
    else window.addEventListener('load', restore, { once: true });
    return () => {
      window.removeEventListener('load', restore);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      root.style.removeProperty('--header-height');
    };
  }, [current]);
  useEffect(() => {
    const links = nav.current?.querySelector<HTMLElement>('.wide-links');
    const active = links?.querySelector<HTMLElement>('a[aria-current]');
    if (!links || !active) return;
    const align = () => {
      links.style.setProperty('--start', String(active.offsetLeft) + 'px');
      links.style.setProperty('--length', String(active.offsetWidth) + 'px');
    };
    align();
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(align);
    observer?.observe(links);
    return () => {
      observer?.disconnect();
    };
  }, [hash, current]);
  const secondaryLinks = sections.map((label) => {
    const target = '#' + label.toLowerCase();
    return (
      <a
        key={target}
        href={current === '/' ? target : '/' + target}
        aria-current={
          current === '/' && hash === target ? 'location' : undefined
        }
        onClick={(event) => {
          event.currentTarget.closest('details')?.removeAttribute('open');
        }}
      >
        {label}
      </a>
    );
  });
  const homeLink = (
    <Link
      href="/"
      onNavigate={() => {
        if (trigger.current?.parentElement)
          trigger.current.parentElement.removeAttribute('open');
        setHash('');
        if (current === '/') window.scrollTo({ top: 0 });
      }}
      aria-current={current === '/' && !hash ? 'page' : undefined}
    >
      Home
    </Link>
  );
  return (
    <nav ref={nav} className="primary-nav" aria-label="Primary">
      <span className="wide-links">
        {homeLink}
        {secondaryLinks}
      </span>
      <details
        onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.currentTarget.open = false;
            trigger.current?.focus();
          }
        }}
      >
        <summary ref={trigger} aria-label="Menu">
          Menu
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M3 12h18" />
            <path d="M3 18h18" />
          </svg>
        </summary>
        <div>
          {homeLink}
          {secondaryLinks}
        </div>
      </details>
    </nav>
  );
}
