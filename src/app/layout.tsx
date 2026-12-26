import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Geist, JetBrains_Mono, Newsreader } from 'next/font/google';
import './globals.css';
import Script from 'next/script';
import { ViewTransitions } from 'next-view-transitions';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  style: ['normal', 'italic'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Saqib Hussain',
  description:
    'Cloud & systems engineer in Bengaluru building developer tools, local AI apps, and offline-first products.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${geist.variable} ${newsreader.variable} ${jetbrainsMono.variable} bg-white dark:bg-zinc-950 antialiased`}
      >
        <body className="font-sans text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-950 selection:bg-zinc-200 dark:selection:bg-zinc-800">
          <main className="min-h-screen max-w-2xl mx-auto px-5 py-10 md:px-6 md:py-14">
            {children}
            <SpeedInsights />
            <Analytics />
          </main>
          <Script id="clarity-script" strategy="afterInteractive">
            {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "nczs4rjeot");
            `}
          </Script>
          <Script
            id="ahrefs"
            src="https://analytics.ahrefs.com/analytics.js"
            data-key="KrVNPks4a/m70wrtIgrG/g"
            async
          ></Script>
        </body>
      </html>
    </ViewTransitions>
  );
}
