import { ImageResponse } from 'next/og';

import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Ahmet Melih Temiz | Full Stack Developer';

export default function OpengraphImage({
  params,
}: {
  params: { lang: string };
}) {
  const dict = getDictionary(isLocale(params.lang) ? params.lang : 'en');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(255,255,255,0.12), transparent 45%)',
          color: '#fafafa',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            padding: '8px 20px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#e4e4e7',
            fontSize: 28,
          }}
        >
          {dict.intro.role}
        </div>
        <div style={{ marginTop: 32, fontSize: 84, fontWeight: 700 }}>
          Ahmet Melih Temiz
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 32,
            lineHeight: 1.4,
            color: '#a1a1aa',
            maxWidth: 960,
          }}
        >
          {dict.intro.tagline}
        </div>
        <div style={{ marginTop: 'auto', fontSize: 26, color: '#71717a' }}>
          ahmetmelihtemiz.com
        </div>
      </div>
    ),
    size
  );
}
