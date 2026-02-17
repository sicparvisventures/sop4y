'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import anime from 'animejs';
import {
    Play,
    History,
    Heart,
    Plus,
    Clock,
    ChevronRight,
    Activity,
    User as UserIcon
} from 'lucide-react';
import { cn, formatRelativeDate } from '@/lib/utils';
import { useSOPStore } from '@/hooks/use-sop';
import { useModal } from '@/hooks/use-modal';
import { activeExecutions } from '@/lib/mock-data';

/* ============================================
   Run Page — Execution Center
   ============================================ */

export default function RunPage() {
    const router = useRouter();
    const { sops } = useSOPStore();
    const openModal = useModal((s) => s.openModal);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            anime({
                targets: containerRef.current.children,
                translateY: [20, 0],
                opacity: [0, 1],
                delay: anime.stagger(100),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }
    }, []);

    const favorites = sops.slice(0, 3); // Mocking favorites for now

    return (
        <div className="min-h-screen bg-cream pb-24">
            {/* ─── Header ────────────────────── */}
            <div className="px-4 pt-4 mb-6">
                <h1 className="text-2xl font-bold text-charcoal mb-1">Uitvoeren</h1>
                <p className="text-sm text-warm-500">Kies een procedure om te starten</p>
            </div>

            <div ref={containerRef} className="space-y-8">
                {/* ─── Active Executions ──────────── */}
                <div className="px-4">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">
                            Lopende Procedures
                        </h3>
                        {activeExecutions.length > 0 && (
                            <span className="w-5 h-5 rounded-full bg-coral text-white text-[10px] font-bold flex items-center justify-center">
                                {activeExecutions.length}
                            </span>
                        )}
                    </div>

                    <div className="space-y-3">
                        {activeExecutions.map((exec) => (
                            <button
                                key={exec.id}
                                onClick={() => openModal('execute', { sopId: exec.sop.id })}
                                aria-label={`Hervat ${exec.sop.title}`}
                                className="w-full p-4 rounded-3xl bg-white border border-warm-100 shadow-soft flex items-center gap-4 text-left active-scale will-change-transform"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-coral/5 flex items-center justify-center relative flex-shrink-0">
                                    <div className="w-3 h-3 rounded-full bg-coral animate-pulse" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-charcoal truncate">{exec.sop.title}</p>
                                    <div className="flex items-center gap-3 mt-1.5">
                                        <div className="flex-1 h-1.5 bg-warm-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-coral transition-all duration-500"
                                                style={{ width: `${(2 / exec.sop.steps.length) * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-[10px] font-bold text-warm-400 tabular-nums">
                                            2/{exec.sop.steps.length}
                                        </span>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-warm-300" />
                            </button>
                        ))}

                        {activeExecutions.length === 0 && (
                            <div className="py-4 text-center border-2 border-dashed border-warm-100 rounded-3xl">
                                <p className="text-xs font-medium text-warm-400">Geen lopende procedures</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ─── Favorites / Quick Actions ────── */}
                <div className="px-4">
                    <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest mb-4 px-2">
                        Favorieten
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                        {favorites.map((sop) => (
                            <button
                                key={sop.id}
                                onClick={() => openModal('execute', { sopId: sop.id })}
                                aria-label={`Start favoriet: ${sop.title}`}
                                className="p-4 rounded-3xl bg-white border border-warm-100 shadow-soft flex items-center gap-4 text-left active-scale will-change-transform"
                            >
                                <div className="w-10 h-10 rounded-2xl bg-warm-50 flex items-center justify-center text-warm-400 text-xs font-bold flex-shrink-0">
                                    {sop.title.substring(0, 1)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-charcoal truncate">{sop.title}</p>
                                    <p className="text-[10px] font-bold text-warm-400 uppercase tracking-tighter opacity-60">
                                        {sop.category.name} • {sop.estimatedDuration}m
                                    </p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-warm-300" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* ─── Start New Button Area ────────── */}
                <div className="px-4 pt-4">
                    <button
                        onClick={() => router.push('/learn')}
                        className="w-full flex items-center justify-center gap-3 p-5 rounded-3xl bg-coral text-white font-bold shadow-card active-scale transition-all hover:bg-coral-600"
                    >
                        <Plus className="w-6 h-6" />
                        Start Nieuwe Procedure
                    </button>
                </div>

                {/* ─── Recent History ─────────────── */}
                <div className="px-4">
                    <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest mb-4 px-2">
                        Laatst Uitgevoerd
                    </h3>
                    <div className="space-y-2">
                        {[1, 2].map((i) => (
                            <div
                                key={i}
                                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white transition-colors group cursor-default"
                            >
                                <div className="w-8 h-8 rounded-full bg-warm-50 flex items-center justify-center text-warm-300">
                                    <UserIcon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-charcoal truncate">Sophie V. voltooide &quot;Dagelijkse Sluiting&quot;</p>
                                    <p className="text-xs text-warm-400">Gisteren om 22:45 • Duur: 14m</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
