import ThemeProvider from '@/components/theme_provider';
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
      <html lang="tr" suppressHydrationWarning>
         <body className={googleSans.variable}>
            <ThemeProvider
               attribute="class"
               defaultTheme="system"
               enableSystem
               disableTransitionOnChange>
               <Theme scaling="100%">{children}</Theme>
            </ThemeProvider>
         </body>
      </html>
   );
}
