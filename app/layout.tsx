import '@/styles/globals.css';
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import { Google_Sans } from 'next/font/google';
import { ReactNode } from 'react';

const googleSans = Google_Sans({
   subsets: ['latin'],
   variable: '--font-google-sans',
});

export default function RootLayout({ children }: { children: ReactNode }) {
   return (
      <html lang="tr">
         <body className={googleSans.variable}>
            <Theme scaling="100%" appearance="dark">
               {children}
            </Theme>
         </body>
      </html>
   );
}
