'use client';

import { useActiveSection } from '@/components/active-section-provider';
import { useI18n } from '@/components/i18n-provider';
import { type Locale, localeCookieName } from '@/i18n/config';
import { links } from '@/lib/data';
import { cn } from '@/lib/utils';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Display order of the toggle: TR, EN. */
const displayOrder: Locale[] = ['tr', 'en'];

export default function LanguageSwitcher({
  className,
  orientation = 'horizontal',
}: {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}) {
  const { locale, dict } = useI18n();
  const { activeSection } = useActiveSection();

  const switchTo = (target: Locale) => {
    if (target === locale) return;

    document.cookie = `${localeCookieName}=${target}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;

    // Keep the visitor on the section they are currently reading.
    const hash =
      activeSection === 'home'
        ? ''
        : links.find(({ id }) => id === activeSection)?.hash ?? '';

    window.location.assign(`/${target}${hash}`);
  };

  return (
    <div
      role="group"
      aria-label={dict.nav.language}
      className={cn(
        'border-border/60 bg-muted/60 flex items-center gap-1 rounded-full border p-1 text-xs font-semibold',
        orientation === 'vertical' && 'flex-col',
        className
      )}
    >
      {displayOrder.map((target) => {
        const active = target === locale;

        return (
          <button
            key={target}
            type="button"
            lang={target}
            onClick={() => switchTo(target)}
            aria-pressed={active}
            aria-label={dict.nav.switchTo[target]}
            className={cn(
              'flex size-8 items-center justify-center rounded-full uppercase transition-colors',
              active
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {target}
          </button>
        );
      })}
    </div>
  );
}
