'use client';

import { motion } from 'framer-motion';

import { useI18n } from '@/components/i18n-provider';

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
    <div className="mx-auto mt-10 max-w-5xl">
      <h3 className="mb-5 text-center text-lg font-semibold tracking-tight">
        {dict.skills.heading}
      </h3>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dict.skills.categories.map(({ name, items }, index) => (
          <motion.li
            key={name}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            custom={index}
            className="border-border/60 bg-background/80 rounded-2xl border p-5 shadow-sm backdrop-blur"
          >
            <div className="text-primary text-sm font-semibold">{name}</div>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {items}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};
