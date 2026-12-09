'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

import { useActiveSection } from '@/components/active-section-provider';
import { Button } from '@/components/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import ThemeToggle from '@/components/theme-toggle';
import { links } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const didHandleInitialHash = useRef(false);
  const { dict } = useI18n();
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

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center sm:top-6"
    >
      <div className="border-border/50 bg-background/70 mx-auto w-fit rounded-full border p-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl">
        <Dialog open={open} onOpenChange={setOpen}>
          <div className="flex items-center gap-2 sm:hidden">
            <DialogTrigger asChild>
              <Button variant="secondary" size="lg" className="rounded-full">
                {dict.nav.menu} <Icons.chevronDown className="ml-2 size-4" />
              </Button>
            </DialogTrigger>
            <ThemeToggle />
          </div>

          <DialogContent className="top-1/2 max-h-screen w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl text-center">
            <DialogHeader>
              <DialogTitle className="text-md self-start font-medium">
                {dict.nav.navigation}
              </DialogTitle>
            </DialogHeader>
            <nav>
              <ul>
                {links.map(({ id, hash }) => (
                  <li
                    key={id}
                    onClick={() => {
                      setOpen(false);
                      setActiveSection(id);
                      setTimeOfLastClick(Date.now());
                    }}
                    className="border-muted-foreground/20 py-3 text-sm [&:not(:last-child)]:border-b"
                  >
                    <Link className="block" href={hash}>
                      {dict.nav.links[id]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </DialogContent>
        </Dialog>

        <nav className="text-muted-foreground hidden text-sm sm:block">
          <ul className="flex items-center gap-1">
            {links.map(({ id, hash }) => (
              <li key={id}>
                <Link
                  href={hash}
                  className="hover:text-foreground relative px-4 py-2 transition-colors"
                  onClick={() => {
                    setActiveSection(id);
                    setTimeOfLastClick(Date.now());
                  }}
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
      </div>
    </motion.header>
  );
}
