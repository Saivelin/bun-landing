import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './styles/globals.scss';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin', 'cyrillic'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Потом. — трекер, который отменяет «потом»',
  description:
    'Desktop-трекер времени, который превращает твоё «сделаю потом» в «уже сделал». Без уведомлений-клише и геймификации ради галочки.',
  openGraph: {
    title: 'Потом. — трекер, который отменяет «потом»',
    description:
      'Desktop-трекер времени, который превращает твоё «сделаю потом» в «уже сделал».',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
