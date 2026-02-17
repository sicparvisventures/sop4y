'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Search, ArrowLeft, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import DynamicIsland from './dynamic-island';

/* ============================================
   Unified Header — XINORI Design
   Integrated Logo, Breadcrumbs & Dynamic Island
   ============================================ */

export default function UnifiedHeader() {
    const pathname = usePathname();
    const router = useRouter();
    const openModal = useModal((s) => s.openModal);

    // ─── Breadcrumb Logic ─────────────────────
    const getBreadcrumb = () => {
        if (pathname === '/run') return 'Nu Bezig';
        if (pathname === '/learn') return 'Bibliotheek';
        if (pathname === '/create') return 'Nieuwe Procedure';
        if (pathname === '/analytics') return 'Analyses';
        if (pathname === '/team') return 'Team';
        if (pathname.startsWith('/sop/')) return 'Procedure';
        return 'Dashboard';
    };

    const isSubPage = pathname.includes('/sop/') || (pathname.includes('/create') && pathname.includes('edit'));

    return (
        <header className="sticky top-0 z-50 w-full pt-safe transition-all duration-300">
            {/* Glass Background Integration */}
            <div className="absolute inset-0 bg-cream/80 backdrop-blur-xl border-b border-warm-100/50" />

            <div className="relative flex items-center h-14 px-4 gap-3">
                {/* ─── Left: Logo/Back ────────────────── */}
                <div className="flex items-center min-w-[40px]">
                    {isSubPage ? (
                        <button
                            onClick={() => router.back()}
                            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-warm-100 transition-colors active-scale"
                        >
                            <X className="w-5 h-5 text-charcoal" />
                        </button>
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center shadow-sm">
                            <span className="text-white text-[10px] font-bold">S4Y</span>
                        </div>
                    )}
                </div>

                {/* ─── Center: Dynamic Island ─────────── */}
                <div className="flex-1 flex justify-center min-w-0">
                    <div className="w-full max-w-[320px]">
                        <DynamicIsland />
                    </div>
                </div>

                {/* ─── Right: Search ──────────────────── */}
                <div className="flex items-center justify-end min-w-[40px]">
                    <button
                        onClick={() => openModal('search')}
                        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-warm-100 transition-colors active-scale"
                    >
                        <Search className="w-5 h-5 text-charcoal" />
                    </button>
                </div>
            </div>
        </header>
    );
}
