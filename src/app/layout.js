import './globals.css';
import { SessionProvider } from 'next-auth/react';
import Header from '@/components/layout/Header';

export const metadata = {
  title: 'DesignAI — AI-Powered Interior Design Platform',
  description: 'Upload your floor plan and let AI generate stunning interior designs. Customize styles, visualize in 3D, and export for VR headsets.',
  keywords: 'interior design, AI, floor plan, 3D visualization, VR, home design',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <Header />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
