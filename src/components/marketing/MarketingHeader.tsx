'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { ButtonLink, Logo, MarketingContainer, cn } from './ui';

const ANCHOR_LINKS = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#industries', label: 'Industries' },
  { href: '#security', label: 'Security' },
] as const;

export default function MarketingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    if (window.location.hash !== '#top') {
      window.history.pushState(window.history.state, '', '#top');
    }
    closeMenu();

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
      ? 'auto'
      : 'smooth';
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior }));
    });
  }

  return (
    <>
      <header
        id='top'
        className='sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md'
      >
        <MarketingContainer className='relative flex min-h-18 items-center justify-between py-2'>
          <Link
            href='#top'
            aria-label='Naorijo home'
            className='shrink-0'
            onClick={handleLogoClick}
          >
            <Logo />
          </Link>

          <nav
            aria-label='Main navigation'
            className='absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-semibold text-foreground-muted lg:flex'
          >
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                className='whitespace-nowrap transition-colors hover:text-brand'
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className='ml-auto hidden items-center gap-4 lg:flex'>
            <ThemeToggle />
            <Link
              href='/login'
              className='text-sm font-semibold text-foreground-muted transition-colors hover:text-foreground'
            >
              Log in
            </Link>
            <ButtonLink href='/register-company' className='px-4 py-2 text-sm'>
              Register company
            </ButtonLink>
          </div>

          <button
            ref={menuButtonRef}
            type='button'
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls='mobile-navigation-drawer'
            onClick={() => setMenuOpen((open) => !open)}
            className='ml-auto grid size-11 place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden'
          >
            {menuOpen ? (
              <FiX aria-hidden='true' className='size-5' />
            ) : (
              <FiMenu aria-hidden='true' className='size-5' />
            )}
          </button>
        </MarketingContainer>
      </header>

      <div
        id='mobile-navigation-drawer'
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          'fixed inset-0 z-50 lg:hidden',
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <button
          type='button'
          tabIndex={menuOpen ? 0 : -1}
          aria-label='Close navigation menu'
          onClick={closeMenu}
          className={cn(
            'absolute inset-0 cursor-pointer bg-foreground/35 transition-opacity duration-300 motion-reduce:transition-none',
            menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        />
        <aside
          ref={drawerRef}
          role='dialog'
          aria-modal={menuOpen || undefined}
          aria-label='Site navigation'
          className={cn(
            'absolute inset-y-0 right-0 flex w-[min(24rem,88vw)] flex-col border-l border-border bg-background px-6 pb-8 pt-5 shadow-dialog transition-transform duration-300 ease-out motion-reduce:transition-none',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className='flex items-center justify-between border-b border-border pb-5'>
            <Link
              href='#top'
              aria-label='Naorijo home'
              onClick={handleLogoClick}
            >
              <Logo />
            </Link>
            <button
              type='button'
              onClick={closeMenu}
              aria-label='Close navigation menu'
              className='grid size-10 cursor-pointer place-items-center rounded-lg text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
            >
              <FiX aria-hidden='true' className='size-5' />
            </button>
          </div>

          <nav aria-label='Mobile navigation' className='grid gap-1 py-6'>
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className='rounded-lg px-3 py-3 text-base font-semibold transition-colors hover:bg-surface hover:text-brand'
              >
                {link.label}
              </a>
            ))}
            <Link
              href='/login'
              onClick={closeMenu}
              className='rounded-lg px-3 py-3 text-base font-semibold transition-colors hover:bg-surface hover:text-brand'
            >
              Log in
            </Link>
          </nav>

          <div className='mt-auto border-t border-border pt-5'>
            <ThemeToggle />
          </div>

          <ButtonLink
            href='/register-company'
            onClick={closeMenu}
            className='mt-4 w-full justify-center'
          >
            Register company
          </ButtonLink>
        </aside>
      </div>
    </>
  );
}
