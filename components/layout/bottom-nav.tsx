'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import anime from 'animejs';
import {
    Play,
    BookOpen,
    Plus,
    BarChart3,
    Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import { useSOPStore } from '@/hooks/use-sop';

/* ============================================
   Bottom Navigation — XINORI Design
   ============================================ */

interface NavTab {
    key: string;
    label: string;
    href: string;
    icon: typeof Play;
    isCenter?: boolean;
}

const tabs: NavTab[] = [
    { key: 'run', label: 'Run', href: '/run', icon: Play },
    { key: 'learn', label: 'Learn', href: '/learn', icon: BookOpen },
    { key: 'create', label: 'Create', href: '/create', icon: Plus, isCenter: true },
    { key: 'track', label: 'Track', href: '/track', icon: BarChart3 },
    { key: 'team', label: 'Team', href: '/team', icon: Users },
];

export default function BottomNav() {
    const pathname = usePathname();
    const router = useRouter();
    const openModal = useModal((s) => s.openModal);
    const activeExecution = useSOPStore((s) => s.activeExecution);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const indicatorRef = useRef<HTMLDivElement>(null);
    const prevTabRef = useRef<string>('');

    // Count active executions for badge
    const hasActiveExecution = activeExecution?.status === 'in-progress';

    const activeTab = tabs.find((t) => pathname?.startsWith(t.href))?.key ?? 'run';

    // Animate on tab change
    useEffect(() => {
        if (prevTabRef.current === activeTab) return;
        prevTabRef.current = activeTab;

        const activeIndex = tabs.findIndex((t) => t.key === activeTab);
        const el = tabRefs.current[activeIndex];

        if (el) {
            anime({
                targets: el,
                scale: [0.9, 1.05, 1],
                duration: 200,
                easing: 'spring(1, 120, 14, 0)',
            });
        }
    }, [activeTab]);

    const handleTabPress = (tab: NavTab) => {
        if (tab.isCenter) {
            router.push('/create');
            return;
        }
        router.push(tab.href);
    };

    return (
        <nav
            className="fixed bottom-0 left-0 right-0 z-50"
            role="navigation"
            aria-label="Hoofdnavigatie"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-cream/95 backdrop-blur-2xl border-t border-warm-100" />

            {/* Tabs */}
            <div className="relative flex items-end justify-around px-2 h-16 pb-safe">
                {tabs.map((tab, index) => {
                    const isActive = activeTab === tab.key;
                    const Icon = tab.icon;

                    // ─── Center "Create" button ─────────
                    if (tab.isCenter) {
                        return (
                            <button
                                key={tab.key}
                                ref={(el) => { tabRefs.current[index] = el; }}
                                onClick={() => handleTabPress(tab)}
                                className={cn(
                                    'relative -mt-4 flex items-center justify-center',
                                    'w-14 h-14 rounded-full',
                                    'bg-coral text-white',
                                    'shadow-xl active-scale',
                                    'transition-shadow duration-200',
                                    'hover:shadow-2xl'
                                )}
                                aria-label="Nieuwe SOP maken met AI"
                            >
                                <Plus className="w-7 h-7" strokeWidth={2.5} />
                            </button>
                        );
                    }

                    // ─── Regular tab ────────────────────
                    return (
                        <button
                            key={tab.key}
                            ref={(el) => { tabRefs.current[index] = el; }}
                            onClick={() => handleTabPress(tab)}
                            className={cn(
                                'relative flex flex-col items-center justify-center',
                                'w-16 h-full pt-2 gap-0.5',
                                'transition-colors duration-150',
                                'no-tap-highlight active-scale',
                            )}
                            aria-label={tab.label}
                            aria-current={isActive ? 'page' : undefined}
                        >
                            {/* Active pill background */}
                            {isActive && (
                                <div
                                    ref={indicatorRef}
                                    className="absolute top-1.5 inset-x-2 h-8 rounded-pill bg-coral/10"
                                />
                            )}

                            {/* Icon */}
                            <div className="relative z-10">
                                <Icon
                                    className={cn(
                                        'w-5 h-5 transition-colors duration-150',
                                        isActive ? 'text-coral' : 'text-warm-500'
                                    )}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />

                                {/* Badge on Run tab */}
                                {tab.key === 'run' && hasActiveExecution && (
                                    <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-coral ring-2 ring-cream" />
                                )}
                            </div>

                            {/* Label */}
                            <span
                                className={cn(
                                    'text-2xs font-medium transition-colors duration-150 relative z-10',
                                    isActive ? 'text-coral' : 'text-warm-500'
                                )}
                            >
                                {tab.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
