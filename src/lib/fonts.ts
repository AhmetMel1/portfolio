import { Inter, Space_Grotesk } from 'next/font/google';

// latin-ext covers Turkish characters (ğ, ş, ı, İ).
const fontSans = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
});

const fontDisplay = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
});

export const fonts = [fontSans.variable, fontDisplay.variable];
