'use client';

import { motion } from 'framer-motion';

import { Card } from '@/components/card';
import { useI18n } from '@/components/i18n-provider';

const MotionCard = motion(Card);

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 30,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.04 * index,
    },
  }),
};

export const Skills = () => {
  const { dict } = useI18n();

  return (
    <div className="mx-auto mt-14 max-w-5xl">
      <h3 className="font-display mb-6 text-center text-xl font-semibold tracking-tight">
        {dict.skills.heading}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dict.skills.categories.map(({ name, items }, index) => (
          <MotionCard
            key={name}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            custom={index}
            className="rounded-2xl p-5"
          >
            <h4 className="text-brand text-sm font-semibold">{name}</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="border-border/60 bg-muted/50 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </MotionCard>
        ))}
      </div>
    </div>
  );
};
