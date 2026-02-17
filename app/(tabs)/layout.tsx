import BottomNav from '@/components/layout/bottom-nav';
import UnifiedHeader from '@/components/layout/unified-header';

export default function TabsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen flex flex-col">
            <UnifiedHeader />
            <main className="flex-1 pb-20 pt-safe animate-fade-in will-change-transform">
                {children}
            </main>
            <BottomNav />
        </div>
    );
}
