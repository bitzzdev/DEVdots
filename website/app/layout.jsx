import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import WaybarNav from '../src/components/WaybarNav';
import SiteFooter from '../src/components/SiteFooter';
import ThemeProvider from '../src/lib/theme-context';
import { IS_PUBLIC } from '../src/lib/site';

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata = {
  title: 'DEVdots',
  description:
    'One repo for your whole Arch setup: dotfiles, installer, and the devdots CLI. Matugen M3 theming with SUPER+SHIFT+T theme selection.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrains.variable}>
      <body>
        <ThemeProvider>
          <WaybarNav />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
