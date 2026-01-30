import './globals.css';
import { dir } from 'i18next';
import Providers from '@/components/Providers';

export default async function RootLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {

console.log('lang:', lang);
  console.log('i18next dir(lang):', dir(lang));

  const computedDir = ['fa', 'ar'].includes(lang) ? 'rtl' : 'ltr';
  
  console.log('computed dir:', computedDir);  return (
    <html >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
