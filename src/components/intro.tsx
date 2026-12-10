'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/button';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { cvPaths } from '@/i18n/config';

export default function Intro() {
  const { ref } = useSectionInView('home');
  const { locale, dict } = useI18n();

  return (
    <section
      ref={ref}
      id="home"
      className="flex min-h-[78vh] w-full scroll-mt-96 flex-col items-center justify-center pb-16 pt-36 text-center sm:pb-24 sm:pt-48"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <Image
          id="hero-photo"
          src="/ahmetmelihtemiz.webp"
          alt={dict.intro.photoAlt}
          width={224}
          height={224}
          priority
          sizes="(min-width: 640px) 224px, 160px"
          className="size-40 rounded-full object-cover grayscale transition duration-700 hover:scale-105 hover:grayscale-0 sm:size-56"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="border-border/60 bg-background/70 text-muted-foreground mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold sm:text-sm"
      >
        <span className="bg-foreground size-1.5 rounded-full" aria-hidden />
        {dict.intro.role}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-display text-4xl font-bold tracking-tight sm:text-6xl"
      >
        Ahmet Melih Temiz
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground mt-5 max-w-2xl text-base leading-8 sm:text-lg"
      >
        {dict.intro.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <Button asChild size="lg" className="rounded-xl px-6">
          <Link href="#contact">
            {dict.intro.letsTalk} <Icons.arrowRight className="ml-2 size-4" />
          </Link>
        </Button>

        <Button
          variant="secondary"
          size="lg"
          className="rounded-xl px-6"
          asChild
        >
          <a href={cvPaths[locale]} download>
            {dict.intro.downloadCv} <Icons.download className="ml-2 size-4" />
          </a>
        </Button>

        <Button variant="secondary" size="icon" className="rounded-xl" asChild>
          <a
            href="https://www.linkedin.com/in/ahmet-melih-temiz/"
            aria-label={dict.intro.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icons.linkedin className="size-5" />
          </a>
        </Button>

        <Button variant="secondary" size="icon" className="rounded-xl" asChild>
          <a
            href="https://github.com/AhmetMel1"
            aria-label={dict.intro.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icons.github className="size-5" />
          </a>
        </Button>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="border-border/60 bg-background/60 mt-12 grid w-full max-w-3xl grid-cols-2 overflow-hidden rounded-2xl border sm:grid-cols-4"
      >
        {dict.intro.stats.map(({ value, label }) => (
          <div
            key={label}
            className="border-border/60 flex flex-col-reverse gap-1 border-b border-r px-4 py-5 sm:border-b-0 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:[&:nth-child(4n)]:border-r-0 [&:nth-child(n+3)]:border-b-0"
          >
            <dt className="text-muted-foreground text-xs leading-5">{label}</dt>
            <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
