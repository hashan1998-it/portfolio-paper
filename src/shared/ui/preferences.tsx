'use client';
import {
  useRef,
  useState,
  useEffect,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
} from 'react';
const event = 'paper-preference';
function subscribe(refresh: () => void) {
  window.addEventListener(event, refresh);
  return () => {
    window.removeEventListener(event, refresh);
  };
}
function update(key: 'theme' | 'motion', value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem('paper-' + key, value);
  } catch {
    /* Keep this page usable in private browsing. */
  }
  window.dispatchEvent(new Event(event));
}
function Button({
  type = 'button',
  ...props
}: ComponentPropsWithoutRef<'button'>) {
  return <button type={type} {...props} />;
}
function ThemeIcon({ theme }: { theme: string }) {
  return (
    <svg data-icon={theme} aria-hidden="true" viewBox="0 0 24 24">
      {theme === 'dark' ? (
        <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
      ) : theme === 'light' ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>
      ) : (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M12 17v3m-4 0h8" />
        </>
      )}
    </svg>
  );
}
export function Preferences() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (e.target instanceof Node && !picker.current?.contains(e.target))
        setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme ?? 'auto',
    () => 'auto',
  );
  const motion = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion !== 'off',
    () => true,
  );
  return (
    <div className="preferences" role="group" aria-label="Display preferences">
      <div
        ref={picker}
        className="theme-picker"
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            e.stopPropagation();
            close();
          }
        }}
      >
        <button
          type="button"
          ref={trigger}
          aria-label="Color theme"
          aria-expanded={open}
          title={'Color theme: ' + theme}
          onClick={() => {
            setOpen(!open);
          }}
        >
          <ThemeIcon theme="auto" />
          <ThemeIcon theme="light" />
          <ThemeIcon theme="dark" />
        </button>
        {open && (
          <div className="theme-options" role="group" aria-label="Choose theme">
            {['Auto', 'Light', 'Dark'].map((label) => {
              const value = label.toLowerCase();
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={theme === value}
                  onClick={() => {
                    update('theme', value);
                    close();
                  }}
                >
                  <ThemeIcon theme={value} />
                  {label}
                  {theme === value && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <Button
        aria-label="Motion effects"
        title={motion ? 'Turn motion off' : 'Turn motion on'}
        aria-pressed={motion}
        onClick={() => {
          update('motion', motion ? 'off' : 'on');
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M3 8h11a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 1-2 4M5 16h5a3 3 0 1 1-3 3" />
          <path className="motion-off" d="M3 3l18 18" />
        </svg>
      </Button>
    </div>
  );
}
