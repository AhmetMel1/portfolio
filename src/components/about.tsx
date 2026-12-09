'use client';

import { motion } from 'framer-motion';

import { useI18n } from '@/components/i18n-provider';
import { SectionHeading } from '@/components/section-heading';
import { Skills } from '@/components/skills';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { formatDateRange } from '@/i18n/format';
import { educationData, trainingData } from '@/lib/data';

const cardClassName =
  'border-border/60 bg-background/70 rounded-2xl border p-4';

export default function About() {
  const { ref } = useSectionInView('about');
  const { dict } = useI18n();
  const { about } = dict;

  return (
    <motion.section
      ref={ref}
      id="about"
      className="my-24 w-full scroll-mt-32"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
    >
      <SectionHeading heading={about.heading} />

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border-border/60 bg-background/70 rounded-3xl border p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] backdrop-blur sm:p-8">
          <p className="text-muted-foreground text-sm leading-8 sm:text-base">
            {about.summary}
          </p>
        </div>

        <div className="from-primary/10 via-background to-background border-border/60 space-y-6 rounded-3xl border bg-gradient-to-br p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-8">
          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {about.education.heading}
            </h3>
            <ul className="space-y-3 text-sm leading-6">
              {educationData.map(({ id, start, end }) => (
                <li key={id} className={cardClassName}>
                  <div className="font-medium">
                    {about.education.items[id].school}
                  </div>
                  <div className="text-muted-foreground">
                    {about.education.items[id].program}
                  </div>
                  <div className="text-muted-foreground mt-1 text-xs">
                    {formatDateRange(start, end, dict)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {about.training.heading}
            </h3>
            <ul className="space-y-3 text-sm leading-6">
              {trainingData.map(({ id, start, end }) => (
                <li key={id} className={cardClassName}>
                  <div className="font-medium">
                    {about.training.items[id].school}
                  </div>
                  <div className="text-muted-foreground">
                    {about.training.items[id].program}
                  </div>
                  <div className="text-muted-foreground mt-1 text-xs">
                    {formatDateRange(start, end, dict)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {about.languages.heading}
            </h3>
            <ul className={`${cardClassName} space-y-1 text-sm leading-6`}>
              {about.languages.items.map(({ name, level }) => (
                <li key={name}>
                  <span className="font-medium">{name}</span>{' '}
                  <span className="text-muted-foreground">({level})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Skills />
    </motion.section>
  );
}
