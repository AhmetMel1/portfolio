'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

import { Button } from '@/components/button';
import { cardClassName } from '@/components/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';
import { projectsData } from '@/lib/data';
import { cn } from '@/lib/utils';

type TProject = (typeof projectsData)[number];
type TProjectExt = TProject & {
  disabled?: boolean;
  coDeveloped?: boolean;
  demo?: string;
};

type TProps = {
  project: TProject;
  index: number;
};

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 24,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * (index % 3),
    },
  }),
};

export const Project = ({ project, index }: TProps) => {
  const { id, image, title, technologies, links, disabled, coDeveloped, demo } =
    project as TProjectExt;
  const { dict } = useI18n();
  const { description, downloads } = dict.projects.items[id];

  return (
    // The entrance animation lives on this wrapper and the hover lift on the
    // inner card, so framer-motion and the CSS transition never fight over
    // the same element's transform.
    <motion.div
      variants={fadeInAnimationVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
      custom={index}
      className="h-full"
    >
      <article
        className={cn(
          cardClassName,
          'relative flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(0,0,0,0.08)]'
        )}
      >
        {disabled && (
          <span className="border-border/60 bg-muted/70 text-muted-foreground absolute right-4 top-4 z-10 rounded-full border px-3 py-1 text-xs font-semibold">
            {dict.projects.pastWork}
          </span>
        )}

        <div className="relative flex h-full flex-col p-6">
          <div className="flex items-center gap-3">
            <div className="bg-muted/70 border-border/60 flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border">
              <Image src={image} alt="" width={26} height={26} />
            </div>
            <h3 className="font-display text-xl font-semibold tracking-tight">
              {title}
            </h3>
          </div>

          <p className="text-muted-foreground mt-4 text-sm leading-7">
            {description}
          </p>
          {(downloads || coDeveloped) && (
            <p className="text-brand mt-3 text-xs font-medium">
              {[downloads, coDeveloped && dict.projects.coDeveloped]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}

          <ul className="mt-5 flex flex-wrap gap-2">
            {(technologies ?? []).map((tech) => (
              <li
                className="border-border/60 bg-muted/60 rounded-full border px-3 py-1 text-xs font-medium"
                key={tech}
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap gap-2">
              {disabled ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="rounded-xl px-5">
                      <Icons.info className="mr-2 size-4" />
                      {dict.projects.details}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md rounded-3xl p-6">
                    <DialogHeader>
                      <DialogTitle>{title}</DialogTitle>
                    </DialogHeader>
                    <p className="text-muted-foreground text-sm leading-7">
                      {dict.projects.pastWorkReason}
                    </p>
                    <a
                      href={links.preview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand mt-2 inline-block text-sm font-medium underline underline-offset-4"
                    >
                      {dict.projects.visitRelated}
                    </a>
                    {demo && (
                      <div className="border-border/60 mt-2 border-t pt-4">
                        <p className="text-sm leading-7">
                          {dict.projects.demoNote}
                        </p>
                        <Button asChild className="mt-4 rounded-xl px-5">
                          <a
                            href={demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Icons.preview className="mr-2 size-4" />
                            {dict.projects.openDemo}
                          </a>
                        </Button>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              ) : (
                <>
                  <Button variant="outline" asChild className="rounded-xl px-5">
                    <a
                      href={links?.preview}
                      aria-label={`${dict.projects.livePreviewAria}: ${title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icons.preview className="mr-2 size-4" />
                      {dict.projects.livePreview}
                    </a>
                  </Button>

                  {links.github !== '' && (
                    <Button
                      variant="secondary"
                      asChild
                      className="rounded-xl px-5"
                    >
                      <a
                        href={links.github}
                        aria-label={`${dict.projects.codeAria}: ${title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icons.githubOutline className="mr-2 size-4" />
                        {dict.projects.code}
                      </a>
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
};
