import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://web-audio-step-sequencer.vercel.app'),
  title: 'Web Audio Step Sequencer & Soundboard',
  description: 'Hardware synthesizer style step-sequencer and soundboard',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '256x256' },
    ],
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Web Audio Step Sequencer',
    title: 'Web Audio Step Sequencer & Soundboard',
    description: 'Hardware synthesizer style step-sequencer and soundboard',
    locale: 'en',
  },
  twitter: {
    card: 'summary',
    title: 'Web Audio Step Sequencer & Soundboard',
    description: 'Hardware synthesizer style step-sequencer and soundboard',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] antialiased selection:bg-cyan-500/20">
        {children}
      </body>
    </html>
  );
}
