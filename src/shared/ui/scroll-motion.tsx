'use client';
import { useEffect } from 'react';

const targets = [
  '.about :is(h1,h2)',
  '.biography p',
  '.timeline h2',
  '.timeline article',
  '.skills h2',
  '.skill-group',
  '.projects h2',
  '.projects article > div',
  '.endnote',
].join(', ');

export function ScrollMotion() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = document.querySelectorAll<HTMLElement>(targets);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (
          !reduced.matches &&
          document.documentElement.dataset.motion !== 'off'
        ) {
          target.classList.add('paper-reveal');
        }
      }
    });
    function finish(event: AnimationEvent) {
      if (
        event.animationName === 'paper-reveal' &&
        event.target instanceof Element
      )
        event.target.classList.remove('paper-reveal');
    }
    document.addEventListener('animationend', finish);
    document.addEventListener('animationcancel', finish);
    elements.forEach((element) => {
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      document.removeEventListener('animationend', finish);
      document.removeEventListener('animationcancel', finish);
      elements.forEach((element) => {
        element.classList.remove('paper-reveal');
      });
    };
  }, []);
  return null;
}
