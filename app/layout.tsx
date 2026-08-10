import type { Metadata } from 'next';
import { Orbitron, Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import LoadingScreen from '@/components/LoadingScreen';
import PageTransition from '@/components/PageTransition';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '600', '700', '800', '900'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'NANDANA PRABHAKARAN — Creative Developer & AI/ML Engineer',
  description: 'Portfolio of Nandana Prabhakaran, B.Tech Computer Science student specializing in AI, Machine Learning, Computer Vision, and full-stack web engineering.',
  keywords: [
    'Nandana Prabhakaran',
    'AI Engineer',
    'Machine Learning',
    'Full Stack Developer',
    'Computer Vision',
    'OpenCV',
    'React',
    'Next.js',
    'BEML Mysore',
    'SQRock IT Solutions',
    'Maharaja Institute of Technology Mysore'
  ],
  authors: [{ name: 'Nandana Prabhakaran' }],
  openGraph: {
    title: 'NANDANA PRABHAKARAN — Creative Developer & AI/ML Engineer',
    description: '3D Cyberpunk Rave Interactive Portfolio Website',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-cyber-bg text-cyber-text antialiased selection:bg-cyber-pink selection:text-white relative">
        <LoadingScreen />
        <CustomCursor />
        <Header />
        <PageTransition>
          <main className="min-h-screen">
            {children}
          </main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
