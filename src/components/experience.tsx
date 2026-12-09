'use client';

import { motion } from 'framer-motion';

import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import { SectionHeading } from '@/components/section-heading';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { formatDateRange } from '@/i18n/format';
import { experiencesData } from '@/lib/data';

export const Experience = () => {
  const { ref } = useSectionInView('experience');
  const { dict } = useI18n();

  return (
    <section ref={ref} id="experience" className="my-28 w-full scroll-mt-28">
      <SectionHeading
        heading={dict.experience.heading}
        content={dict.experience.content}
      />

      <div className="mx-auto grid max-w-5xl gap-5">
        {experiencesData.map(
          ({ id, company, url, urlLabel, start, end }, index) => {
            const { role, bullets } = dict.experience.items[id];

            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="border-border/60 bg-background/80 rounded-3xl border p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] backdrop-blur"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 gap-4">
                    <div className="bg-primary/10 text-primary flex size-12 shrink-0 items-center justify-center rounded-2xl">
                      <Icons.briefcase />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight">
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
                              className="text-primary underline-offset-4 hover:underline"
                            >
                              {urlLabel}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="text-muted-foreground shrink-0 text-sm font-medium sm:text-right">
                    {formatDateRange(start, end, dict)}
                  </div>
                </div>

                <ul className="text-muted-foreground marker:text-primary/60 mt-5 list-disc space-y-2 pl-5 text-sm leading-7 sm:ml-16">
                  {bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.article>
            );
          }
        )}
      </div>
    </section>
  );
};
