// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ScrollMotion } from './scroll-motion';

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.motion;
});

it.each(['enabled', 'off', 'reduced'])(
  'observes once and respects %s motion',
  (mode) => {
    const disconnect = vi.fn();
    const unobserve = vi.fn();
    const observe = vi.fn();
    let notify: (
      entries: { target: Element; isIntersecting: boolean }[],
    ) => void = () => {
      throw new Error('Observer missing');
    };
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof notify) {
          notify = callback;
        }
        observe = observe;
        unobserve = unobserve;
        disconnect = disconnect;
      },
    );
    vi.stubGlobal('matchMedia', () => ({ matches: mode === 'reduced' }));
    const view = render(
      <>
        <footer className="endnote">Footer</footer>
        <ScrollMotion />
      </>,
    );
    const target = view.getByText('Footer');
    expect(observe).toHaveBeenCalledWith(target);
    notify([{ target, isIntersecting: false }]);
    expect(unobserve).not.toHaveBeenCalled();
    if (mode === 'off') document.documentElement.dataset.motion = 'off';
    notify([{ target, isIntersecting: true }]);
    expect(unobserve).toHaveBeenCalledWith(target);
    expect(target.classList.contains('paper-reveal')).toBe(mode === 'enabled');
    target.dispatchEvent(
      Object.assign(new Event('animationcancel', { bubbles: true }), {
        animationName: 'paper-reveal',
      }),
    );
    expect(target).not.toHaveClass('paper-reveal');
    view.unmount();
    expect(disconnect).toHaveBeenCalled();
  },
);
