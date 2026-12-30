import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Merriweather } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

const merriweather = Merriweather({
  variable: '--font-serif',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BrilliantCV — Modern Resume Builder | PDF, DOCX, DOC & JPG Export',
  description:
    'Create an ATS-friendly resume in minutes. Preview 10+ Free and Pro templates live, check your ATS score, and export in PDF, DOCX, DOC, or JPG starting at ₹0.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} ${merriweather.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
