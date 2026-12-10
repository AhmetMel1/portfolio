'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

import { useI18n } from '@/components/i18n-provider';
import { SectionHeading } from '@/components/section-heading';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { formatDateRange } from '@/i18n/format';
import { experiencesData } from '@/lib/data';

/** Matches figures like 50+, 7,500+, 280.000+ or 3 (not the 2 in "V2"). */
const FIGURE = /(?<![\w.,])(\d(?:[\d.,]*\d)?\+?)/g;

/** Renders a bullet with its figures in bold, so they stand out when skimming. */
const highlightFigures = (text: string) =>
  text.split(FIGURE).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-foreground font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  );

export const Experience = () => {
  const { ref } = useSectionInView('experience');
  const { dict } = useI18n();

  return (
    <section ref={ref} id="experience" className="my-28 w-full scroll-mt-28">
      <SectionHeading
        index={3}
        heading={dict.experience.heading}
        content={dict.experience.content}
      />

      <ol className="border-border relative ml-6 max-w-4xl border-l sm:mx-auto">
        {experiencesData.map(
          ({ id, logo, company, url, urlLabel, start, end }, index) => {
            const { role, bullets } = dict.experience.items[id];
            const current = end === null;

            return (
              <motion.li
                key={id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="relative pb-14 pl-8 last:pb-0 sm:pl-12"
              >
                {/* Timeline marker: company logo sitting on the line. */}
                <div className="border-border bg-background absolute -left-6 top-0 flex size-12 items-center justify-center overflow-hidden rounded-2xl border shadow-sm">
                  <Image src={logo} alt="" width={28} height={28} />
                </div>

                <div className="flex flex-col gap-2 pl-4 sm:flex-row sm:items-start sm:justify-between sm:pl-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {company}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                      {role}
                      {url && (
                        <>
                          {' · '}
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand underline-offset-4 hover:underline"
                          >
                            {urlLabel}
                          </a>
                        </>
                      )}
                    </p>
                  </div>

                  <div
                    className={
                      current
                        ? 'border-border/60 bg-muted/60 text-foreground w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-semibold'
                        : 'text-muted-foreground shrink-0 py-1 text-sm font-medium'
                    }
                  >
                    {formatDateRange(start, end, dict)}
                  </div>
                </div>

                <ul className="text-muted-foreground marker:text-brand/60 mt-4 list-disc space-y-2 pl-9 text-sm leading-7 sm:pl-7">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{highlightFigures(bullet)}</li>
                  ))}
                </ul>
              </motion.li>
            );
          }
        )}
      </ol>
    </section>
  );
};
