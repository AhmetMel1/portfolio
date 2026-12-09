import { forwardRef, type HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

/** Shared surface style for the site's cards. */
export const cardClassName =
  'border-border/60 bg-background/80 rounded-3xl border shadow-[0_10px_40px_rgba(0,0,0,0.04)] backdrop-blur';

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(cardClassName, className)} {...props} />
  )
);
Card.displayName = 'Card';
