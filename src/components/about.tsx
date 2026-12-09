'use client';

import { motion } from 'framer-motion';

import { Card } from '@/components/card';
import { useI18n } from '@/components/i18n-provider';
import { SectionHeading } from '@/components/section-heading';
import { Skills } from '@/components/skills';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { formatDateRange } from '@/i18n/format';
import { educationData, trainingData } from '@/lib/data';

type TTimelineItem = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
};

/** A plain list with a left rule, so the side panel is not cards in a card. */
const InfoList = ({
  heading,
  items,
}: {
  heading: string;
  items: TTimelineItem[];
}) => (
  <div>
    <h3 className="mb-3 text-sm font-semibold">{heading}</h3>
    <ul className="border-border space-y-4 border-l-2 pl-4 text-sm leading-6">
      {items.map(({ id, title, subtitle, date }) => (
        <li key={id}>
          <div className="font-medium">{title}</div>
          <div className="text-muted-foreground">{subtitle}</div>
          <div className="text-muted-foreground mt-0.5 text-xs">{date}</div>
        </li>
      ))}
    </ul>
  </div>
);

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
      <SectionHeading index={1} heading={about.heading} />

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6 sm:p-8">
          <p className="text-muted-foreground text-sm leading-8 sm:text-base">
            {about.summary}
          </p>
        </Card>

        <Card className="space-y-7 p-6 sm:p-8">
          <InfoList
            heading={about.education.heading}
            items={educationData.map(({ id, start, end }) => ({
              id,
              title: about.education.items[id].school,
              subtitle: about.education.items[id].program,
              date: formatDateRange(start, end, dict),
            }))}
          />

          <InfoList
            heading={about.training.heading}
            items={trainingData.map(({ id, start, end }) => ({
              id,
              title: about.training.items[id].school,
              subtitle: about.training.items[id].program,
              date: formatDateRange(start, end, dict),
            }))}
          />

          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {about.languages.heading}
            </h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {about.languages.items.map(({ name, level }) => (
                <li
                  key={name}
                  className="border-border/60 bg-muted/50 rounded-full border px-3 py-1"
                >
                  <span className="font-medium">{name}</span>{' '}
                  <span className="text-muted-foreground">· {level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <Skills />
    </motion.section>
  );
}
