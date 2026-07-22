import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Ahmed Achtatar - Software, AI & Data',
  description: 'Ahmed Achtatar is a software, AI, and data professional building practical web and AI-enabled solutions.',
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
