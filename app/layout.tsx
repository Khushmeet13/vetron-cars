import type { Metadata } from 'next';
import './globals.css';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import MotionProvider from './components/MotionProvider';
import CursorProvider from './components/CursorProvider';

export const metadata: Metadata = {
  title: 'Vetron GTS R | The Ultimate Sports Car',
  description: 'Born from 700 hours of wind-tunnel development. 710hp Twin-Turbo V8. 0–100 in 3.0s. 99 units only.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>
          <SmoothScrollProvider>
            <div className="grain" />
            <div className="scanlines" />
            <CursorProvider />
            {children}
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
