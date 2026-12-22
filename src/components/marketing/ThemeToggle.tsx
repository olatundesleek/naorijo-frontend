'use client';

import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

const THEME_STORAGE_KEY = 'naorijo-theme';
const THEME_CHANGE_EVENT = 'naorijo-theme-change';

function applyTheme(isDark: boolean) {
  document
    .querySelectorAll<HTMLElement>('[data-public-theme-root]')
    .forEach((root) => root.classList.toggle('dark', isDark));
}

export default function ThemeToggle({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const cookieTheme = document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith(`${THEME_STORAGE_KEY}=`))
      ?.split('=')[1];
    const initialDark = storedTheme
      ? storedTheme === 'dark'
      : cookieTheme
        ? cookieTheme === 'dark'
        : true;
    applyTheme(initialDark);
    const initialPreference = initialDark ? 'dark' : 'light';
    localStorage.setItem(THEME_STORAGE_KEY, initialPreference);
    document.cookie = `${THEME_STORAGE_KEY}=${initialPreference}; path=/; max-age=31536000; samesite=lax`;
    setIsDark(initialDark);

    function syncTheme(event: Event) {
      const dark =
        event instanceof StorageEvent
          ? event.newValue === 'dark'
          : (event as CustomEvent<boolean>).detail;
      applyTheme(dark);
      setIsDark(dark);
    }

    window.addEventListener('storage', syncTheme);
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
    return () => {
      window.removeEventListener('storage', syncTheme);
      window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    };
  }, []);

  function toggleTheme() {
    if (isDark === null) return;
    const publicRoot = document.querySelector<HTMLElement>(
      '[data-public-theme-root]',
    );
    const nextDark = !(publicRoot?.classList.contains('dark') ?? isDark);
    applyTheme(nextDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    document.cookie = `${THEME_STORAGE_KEY}=${nextDark ? 'dark' : 'light'}; path=/; max-age=31536000; samesite=lax`;
    setIsDark(nextDark);
    window.dispatchEvent(
      new CustomEvent(THEME_CHANGE_EVENT, { detail: nextDark }),
    );
  }

  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={
        isDark === null
          ? 'Loading theme preference'
          : `Switch to ${isDark ? 'warm light' : 'tech dark'} mode`
      }
      aria-pressed={isDark ?? true}
      title={
        isDark === null
          ? 'Loading theme preference'
          : `Switch to ${isDark ? 'Warm Light' : 'Tech Dark'}`
      }
      disabled={isDark === null}
      className='group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-3 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:bg-brand-soft/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait'
    >
      <span className='relative size-4 shrink-0'>
        <FiMoon
          aria-hidden='true'
          className={`absolute inset-0 size-4 transition-transform duration-300 group-hover:rotate-12 ${isDark === false ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'}`}
        />
        <FiSun
          aria-hidden='true'
          className={`absolute inset-0 size-4 transition-transform duration-300 group-hover:-rotate-12 ${isDark === true ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
        />
      </span>
      <span className={compact ? 'hidden sm:inline' : undefined}>
        {isDark === null ? 'Theme' : isDark ? 'Warm Light' : 'Tech Dark'}
      </span>
    </button>
  );
}
