'use client';

import { PropsWithChildren } from 'react';
import { MotionConfig } from 'framer-motion';

/** Disables transform animations for visitors who prefer reduced motion. */
export const MotionProvider = ({ children }: PropsWithChildren) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
