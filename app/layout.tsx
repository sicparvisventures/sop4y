import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import DynamicIsland from '@/components/layout/dynamic-island';
import ModalManager from '@/components/modals/modal-manager';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'SOP4Y - Procedure Management',
    description:
        'Beheer, maak en volg standaard operationele procedures voor je horecateam.',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: 'SOP4Y',
    },
    other: {
        'mobile-web-app-capable': 'yes'
    }
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
    themeColor: '#FF5A5F', // Coral
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="nl" className={inter.variable}>
            <body className="min-h-screen bg-cream antialiased font-sans">
                <ModalManager />
                {children}
            </body>
        </html>
    );
}
