'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Search, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';

/* ============================================
   Top Bar — XINORI Design
   ============================================ */

interface TopBarProps {
    title?: string;
    showBack?: boolean;
    onBack?: () => void;
    rightAction?: ReactNode;
}

export default function TopBar({
    title,
    showBack = false,
    onBack,
    rightAction,
}: TopBarProps) {
    const router = useRouter();
    const openModal = useModal((s) => s.openModal);

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            router.back();
        }
    };

    return (
        <header
            className={cn(
                'sticky top-0 z-40 w-full',
                'pt-safe',
            )}
        >
            {/* Background */}
            <div className="absolute inset-0 bg-cream/95 backdrop-blur-2xl" />

            {/* Content */}
            <div className="relative flex items-center justify-between h-16 px-4">
                {/* ─── Left ──────────────────────── */}
                <div className="flex items-center gap-3 min-w-[80px]">
                    {showBack ? (
                        <button
                            onClick={handleBack}
                            className={cn(
                                'flex items-center justify-center',
                                'w-9 h-9 rounded-full',
                                'hover:bg-warm-50 active:bg-warm-100',
                                'transition-colors duration-150',
                                'no-tap-highlight active-scale',
                            )}
                            aria-label="Terug"
                        >
                            <ArrowLeft className="w-5 h-5 text-charcoal" />
                        </button>
                    ) : (
                        <div className="flex items-center gap-2.5">
                            {/* Logo mark */}
                            <div
                                className={cn(
                                    'flex items-center justify-center',
                                    'w-8 h-8 rounded-full bg-coral',
                                )}
                            >
                                <span className="text-white text-xs font-bold tracking-tight">
                                    OPS
                                </span>
                            </div>
                            <span className="text-sm font-semibold text-charcoal tracking-tight">
                                R4Y OPS
                            </span>
                        </div>
                    )}
                </div>

                {/* ─── Center ────────────────────── */}
                {title && (
                    <h1 className="absolute left-1/2 -translate-x-1/2 text-base font-semibold text-charcoal truncate max-w-[50%]">
                        {title}
                    </h1>
                )}

                {/* ─── Right ─────────────────────── */}
                <div className="flex items-center gap-1 min-w-[80px] justify-end">
                    {rightAction ?? (
                        <>
                            {/* Search */}
                            <button
                                onClick={() => openModal('search')}
                                className={cn(
                                    'flex items-center justify-center',
                                    'w-9 h-9 rounded-full',
                                    'hover:bg-warm-50 active:bg-warm-100',
                                    'transition-colors duration-150',
                                    'no-tap-highlight active-scale',
                                )}
                                aria-label="Zoeken"
                            >
                                <Search className="w-5 h-5 text-charcoal" />
                            </button>

                            {/* Notifications */}
                            <button
                                className={cn(
                                    'relative flex items-center justify-center',
                                    'w-9 h-9 rounded-full',
                                    'hover:bg-warm-50 active:bg-warm-100',
                                    'transition-colors duration-150',
                                    'no-tap-highlight active-scale',
                                )}
                                aria-label="Notificaties"
                            >
                                <Bell className="w-5 h-5 text-charcoal" />
                                {/* Notification dot */}
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-coral ring-2 ring-cream animate-pulse-subtle" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
