import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import WaybarNav from '../src/components/WaybarNav';
import SiteFooter from '../src/components/SiteFooter';

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata = {
  title: 'DEVdots',
  description:
    'One repo for your whole Arch setup: dotfiles, installer, and the devdots CLI. Matugen M3 theming with SUPER+SHIFT+T theme selection.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrains.variable}>
      <body>
        <WaybarNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
