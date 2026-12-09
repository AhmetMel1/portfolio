'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

import { Card } from '@/components/card';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import { Project } from '@/components/project';
import { SectionHeading } from '@/components/section-heading';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { projectsData } from '@/lib/data';

const projects = projectsData.filter(({ kind }) => kind === 'project');
const packages = projectsData.filter(({ kind }) => kind === 'package');

export default function Projects() {
  const { ref } = useSectionInView('projects');
  const { dict } = useI18n();

  return (
    <section ref={ref} id="projects" className="my-28 w-full scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        viewport={{ once: true }}
      >
        <SectionHeading
          index={2}
          heading={dict.projects.heading}
          content={dict.projects.content}
        />
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <Project key={project.id} project={project} index={index} />
        ))}
      </div>

      <h3 className="font-display mb-6 mt-16 text-center text-xl font-semibold tracking-tight">
        {dict.projects.packagesHeading}
      </h3>

      <Card className="divide-border/60 mx-auto max-w-5xl divide-y overflow-hidden">
        {packages.map(({ id, title, image, links, ...rest }) => {
          const { description, downloads } = dict.projects.items[id];
          const coDeveloped = 'coDeveloped' in rest && rest.coDeveloped;

          return (
            <div
              key={id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-5"
            >
              <div className="bg-muted/70 border-border/60 flex size-11 shrink-0 items-center justify-center rounded-xl border">
                <Image src={image} alt="" width={24} height={24} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="font-semibold">{title}</h4>
                  {(downloads || coDeveloped) && (
                    <span className="text-brand text-xs font-medium">
                      {[downloads, coDeveloped && dict.projects.coDeveloped]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground mt-1 text-sm leading-6">
                  {description}
                </p>
              </div>

              <div className="flex shrink-0 gap-2 text-sm">
                <a
                  href={links.preview}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`npm: ${title}`}
                  className="border-border/60 hover:bg-muted/80 inline-flex items-center rounded-xl border px-3 py-2 font-medium transition-colors"
                >
                  npm <Icons.preview className="ml-1.5 size-3.5" />
                </a>
                {links.github && (
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.projects.codeAria}: ${title}`}
                    className="border-border/60 hover:bg-muted/80 inline-flex items-center rounded-xl border px-3 py-2 font-medium transition-colors"
                  >
                    <Icons.githubOutline className="mr-1.5 size-3.5" />
                    {dict.projects.code}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </Card>
    </section>
  );
}
