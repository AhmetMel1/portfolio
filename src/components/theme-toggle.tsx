'use client';

import { useTheme } from 'next-themes';

import { Button, ButtonProps } from '@/components/button';
import { useI18n } from '@/components/i18n-provider';
import { Icons } from '@/components/icons';

export default function ThemeToggle({ className }: ButtonProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { dict } = useI18n();

  return (
    <Button
      className={className}
      variant="secondary"
      size="icon"
      aria-label={dict.common.themeToggle}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Icons.sun className="size-5 dark:hidden" />
      <Icons.moon className="hidden size-5 dark:block" />
    </Button>
  );
}
