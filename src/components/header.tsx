'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { useActiveSection } from '@/components/active-section-provider';
import { Button } from '@/components/button';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import LanguageSwitcher from '@/components/language-switcher';
import ThemeToggle from '@/components/theme-toggle';
import { cvPaths } from '@/i18n/config';
import { links } from '@/lib/data';
import { cn } from '@/lib/utils';

/** The intro is where the page starts anyway, so the bar skips "Home". */
const navLinks = links.filter(({ id }) => id !== 'home');

const MOBILE_MENU_ID = 'mobile-menu';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [showAvatar, setShowAvatar] = useState(false);
  const didHandleInitialHash = useRef(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { locale, dict } = useI18n();
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSection();

  useEffect(() => {
    // Run once per page load (React StrictMode invokes effects twice in dev).
    if (didHandleInitialHash.current) return;
    didHandleInitialHash.current = true;

    const { hash, pathname } = window.location;
    const section = links.find((link) => link.hash === hash);

    // Arriving with a section hash (e.g. after switching language): go there.
    // Otherwise start at the top, as before.
    if (section) {
      setActiveSection(section.id);
      setTimeOfLastClick(Date.now());
      document.querySelector(section.hash)?.scrollIntoView();
    } else {
      window.scroll(0, 0);
    }

    window.history.replaceState(null, document.title, pathname);
  }, [setActiveSection, setTimeOfLastClick]);

  // Once the big intro photo has scrolled away, a small one takes its place
  // in the bar, so the page always shows whose portfolio it is.
  useEffect(() => {
    const photo = document.getElementById('hero-photo');
    if (!photo) return;

    const observer = new IntersectionObserver(([entry]) =>
      setShowAvatar(!entry.isIntersecting)
    );
    observer.observe(photo);

    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape or on a tap outside the bar.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      const inside =
        pillRef.current?.contains(target) || menuRef.current?.contains(target);
      if (!inside) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const goTo = (id: (typeof links)[number]['id']) => {
    setOpen(false);
    setActiveSection(id);
    setTimeOfLastClick(Date.now());
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 sm:top-6 [&>*]:pointer-events-auto"
    >
      <div
        ref={pillRef}
        className="border-border/50 bg-background/70 mx-auto flex w-fit items-center gap-2 rounded-full border p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:p-3"
      >
        <AnimatePresence initial={false}>
          {showAvatar && (
            <motion.div
              key="avatar"
              initial={{ width: 0, opacity: 0, scale: 0.6 }}
              animate={{ width: 'auto', opacity: 1, scale: 1 }}
              exit={{ width: 0, opacity: 0, scale: 0.6 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="shrink-0 overflow-hidden"
            >
              <Link
                href="#home"
                onClick={() => goTo('home')}
                aria-label={dict.common.backToTop}
                className="block"
              >
                <Image
                  src="/ahmetmelihtemiz.webp"
                  alt=""
                  width={36}
                  height={36}
                  className="border-border/60 size-9 rounded-full border object-cover"
                />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          ref={menuButtonRef}
          variant="secondary"
          className="rounded-full md:hidden"
          aria-expanded={open}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setOpen((value) => !value)}
        >
          {dict.nav.menu}
          <Icons.chevronDown
            className={cn(
              'ml-2 size-4 transition-transform duration-200',
              open && 'rotate-180'
            )}
          />
        </Button>

        <nav className="text-muted-foreground hidden text-sm md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ id, hash }) => (
              <li key={id}>
                <Link
                  href={hash}
                  className="hover:text-foreground relative px-3 py-2 transition-colors lg:px-4"
                  onClick={() => goTo(id)}
                >
                  {dict.nav.links[id]}
                  {id === activeSection && (
                    <motion.span
                      className="bg-muted border-border/50 absolute inset-0 -z-10 rounded-full border"
                      layoutId="activeSection"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-border/60 flex items-center gap-2 border-l pl-2">
          <LanguageSwitcher />
          <ThemeToggle className="size-9 rounded-full" />
          <Button
            size="sm"
            className="hidden h-9 rounded-full px-4 md:inline-flex"
            asChild
          >
            <a href={cvPaths[locale]} download>
              <Icons.download className="mr-1.5 size-4" />
              CV
            </a>
          </Button>
        </div>
      </div>

      {/* Mobile menu: drops out of the pill instead of opening a modal. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id={MOBILE_MENU_ID}
            aria-label={dict.nav.navigation}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="border-border/50 bg-background/90 mt-2 w-full max-w-sm origin-top rounded-3xl border p-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map(({ id, hash }) => {
                const active = id === activeSection;

                return (
                  <li key={id}>
                    <Link
                      href={hash}
                      onClick={() => goTo(id)}
                      aria-current={active ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                        active
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                      )}
                    >
                      {dict.nav.links[id]}
                      {active && (
                        <span
                          className="bg-foreground size-1.5 rounded-full"
                          aria-hidden
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Button className="mt-2 h-11 w-full rounded-2xl" asChild>
              <a href={cvPaths[locale]} download onClick={() => setOpen(false)}>
                {dict.intro.downloadCv}
                <Icons.download className="ml-2 size-4" />
              </a>
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
