import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Ahmed Achtatar — Software, AI & Data',
  description: 'Ahmed Achtatar builds useful software, AI-enabled products, and data-driven systems.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
