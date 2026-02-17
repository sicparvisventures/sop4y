'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import anime from 'animejs';
import {
    ArrowLeft,
    Clock,
    Play,
    PenLine,
    BookOpen,
    MapPin,
    Repeat,
    Award,
    Wrench,
    ChevronRight,
    Users,
    X,
} from 'lucide-react';
import { cn, formatDuration, difficultyLabels, difficultyColors, frequencyLabels } from '@/lib/utils';
import { useSOPStore } from '@/hooks/use-sop';
import { useModal } from '@/hooks/use-modal';
import { currentUser } from '@/lib/mock-data';
import type { SOP } from '@/types';

/* ============================================
   SOP Detail Page
   ============================================ */

interface SOPDetailPageProps {
    params: { id: string };
}

// ─── Difficulty dots ────────────────────────

function DifficultyDots({ level }: { level: string }) {
    const count = level === 'beginner' ? 1 : level === 'intermediate' ? 2 : 3;
    return (
        <div className="flex items-center gap-1" title={difficultyLabels[level] ?? level}>
            {[1, 2, 3].map((i) => (
                <div
                    key={i}
                    className={cn(
                        'w-2 h-2 rounded-full',
                        i <= count ? 'bg-coral' : 'bg-warm-200',
                    )}
                />
            ))}
            <span className="text-xs text-warm-600 ml-1">{difficultyLabels[level]}</span>
        </div>
    );
}

export default function SOPDetailPage({ params }: SOPDetailPageProps) {
    const router = useRouter();
    const { getSOPById } = useSOPStore();
    const openModal = useModal((s) => s.openModal);
    const heroRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const sop = getSOPById(params.id);

    // Entry animation
    useEffect(() => {
        if (heroRef.current) {
            anime({
                targets: heroRef.current,
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutQuad',
            });
        }
        if (contentRef.current) {
            const children = contentRef.current.children;
            anime({
                targets: children,
                translateY: [20, 0],
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutQuad',
                delay: anime.stagger(60, { start: 150 }),
            });
        }
    }, [sop?.id]);

    // ─── Not found ────────────────────────────
    if (!sop) {
        return (
            <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 text-center">
                <div className="w-16 h-16 rounded-full bg-warm-50 flex items-center justify-center mb-4">
                    <BookOpen className="w-8 h-8 text-warm-300" />
                </div>
                <h2 className="text-lg font-semibold text-charcoal mb-1">
                    Procedure niet gevonden
                </h2>
                <p className="text-sm text-warm-500 mb-4">
                    Deze procedure bestaat niet of is verwijderd
                </p>
                <button
                    onClick={() => router.push('/learn')}
                    className="text-sm font-medium text-coral hover:text-coral-600 transition-colors"
                >
                    ← Terug naar bibliotheek
                </button>
            </div>
        );
    }

    const firstImage = sop.steps.flatMap((s) => s.media).find((m) => m.type === 'image');
    const isOwner = sop.createdBy.id === currentUser.id;
    const previewSteps = sop.steps.slice(0, 3);
    const remainingSteps = sop.steps.length - 3;

    return (
        <div className="min-h-screen bg-cream">
            {/* ─── Hero ────────────────────────── */}
            <div ref={heroRef} className="relative">
                {/* Close Button */}
                <button
                    onClick={() => router.push('/learn')}
                    className="absolute top-6 left-6 z-50 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-white/30 transition-all active:scale-90"
                    aria-label="Sluiten"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Content Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

                {/* Hero image */}
                <div className="aspect-[16/9] overflow-hidden">
                    {firstImage ? (
                        <img
                            src={firstImage.url}
                            alt={sop.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div
                            className="w-full h-full flex items-center justify-center"
                            style={{
                                background: `linear-gradient(135deg, ${sop.category.color}33 0%, ${sop.category.color}66 100%)`,
                            }}
                        >
                            <BookOpen className="w-16 h-16" style={{ color: sop.category.color, opacity: 0.3 }} />
                        </div>
                    )}
                </div>
            </div>

            {/* ─── Content ─────────────────────── */}
            <div ref={contentRef} className="px-4 -mt-10 relative z-10 pb-28 max-w-2xl mx-auto">
                {/* Title card */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl p-6 mb-6 border border-warm-100/50">
                    {/* Category + Difficulty */}
                    <div className="flex items-center gap-2 mb-2">
                        <span
                            className="px-2.5 py-0.5 rounded-pill text-2xs font-semibold text-white"
                            style={{ backgroundColor: sop.category.color }}
                        >
                            {sop.category.name}
                        </span>
                        <DifficultyDots level={sop.difficulty} />
                    </div>

                    {/* Title & Edit */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                        <h1 className="text-xl font-bold text-charcoal leading-snug">
                            {sop.title}
                        </h1>
                        {isOwner && (
                            <button
                                onClick={() => router.push(`/create?edit=${sop.id}`)}
                                className="flex-shrink-0 p-2 rounded-full bg-warm-50 text-warm-500 hover:bg-warm-100 transition-colors"
                                aria-label="Bewerken"
                            >
                                <PenLine className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Meta row */}
                    <div className="flex items-center gap-4 text-xs text-warm-500">
                        <span className="flex items-center gap-1 text-warm-700 font-medium">
                            <Clock className="w-3.5 h-3.5 text-warm-400" />
                            {formatDuration(sop.estimatedDuration)}
                        </span>
                        {sop.chapters && sop.chapters.length > 0 ? (
                            <span>{sop.chapters.length} hoofdstukken</span>
                        ) : (
                            <span>{sop.steps.length} stappen</span>
                        )}
                        <span>v{sop.version}</span>
                    </div>
                </div>

                {/* Roles (Enterprise) */}
                {sop.roles && sop.roles.length > 0 && (
                    <div className="bg-white rounded-[2rem] shadow-soft p-6 mb-4 border border-warm-100/30">
                        <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-widest mb-4">
                            Verantwoordelijke Rollen
                        </h3>
                        <div className="flex flex-wrap gap-2 text-charcoal">
                            {sop.roles.map(role => (
                                <div key={role} className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-coral/5 border border-coral/10">
                                    <Users className="w-3.5 h-3.5 text-coral" />
                                    <span className="text-xs font-bold">{role}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Description */}
                <div className="bg-white rounded-[2rem] shadow-soft p-6 mb-4 border border-warm-100/30">
                    <h3 className="text-xs font-medium text-warm-500 uppercase tracking-wider mb-2">
                        Beschrijving
                    </h3>
                    <p className="text-sm text-warm-700 leading-relaxed">
                        {sop.description}
                    </p>
                </div>

                {/* Metadata */}
                <div className="bg-white rounded-[2rem] shadow-soft p-6 mb-4 border border-warm-100/30">
                    <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-widest mb-4">
                        Kenmerken
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {sop.metadata.location && (
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-warm-400" />
                                <span className="text-sm text-charcoal">{sop.metadata.location}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2">
                            <Repeat className="w-4 h-4 text-warm-400" />
                            <span className="text-sm text-charcoal">
                                {frequencyLabels[sop.metadata.frequency] ?? sop.metadata.frequency}
                            </span>
                        </div>
                        {sop.metadata.certifications && sop.metadata.certifications.length > 0 && (
                            <div className="flex items-center gap-2 col-span-2">
                                <Award className="w-4 h-4 text-warm-400" />
                                <span className="text-sm text-charcoal">
                                    {sop.metadata.certifications.join(', ')}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Equipment tags */}
                {sop.metadata.equipment.length > 0 && (
                    <div className="bg-white rounded-[2rem] shadow-soft p-6 mb-4 border border-warm-100/30">
                        <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                            <Wrench className="w-3.5 h-3.5" />
                            Benodigdheden
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                            {sop.metadata.equipment.map((eq) => (
                                <span
                                    key={eq}
                                    className="px-2.5 py-1 rounded-pill bg-warm-50 border border-warm-100 text-xs text-warm-600"
                                >
                                    {eq}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Steps / Chapters Preview */}
                <div className="bg-white rounded-[2rem] shadow-soft p-6 mb-4 border border-warm-100/30">
                    <h3 className="text-[10px] font-bold text-warm-400 uppercase tracking-widest mb-4">
                        {sop.chapters && sop.chapters.length > 0 ? 'Inhoud' : 'Stappen'}
                    </h3>

                    <div className="space-y-3">
                        {sop.chapters && sop.chapters.length > 0 ? (
                            sop.chapters.map((chapter) => (
                                <div key={chapter.id} className="group">
                                    <div className="flex items-center gap-4 p-4 rounded-3xl bg-warm-50/50 border border-warm-100 transition-all hover:bg-white hover:border-coral/20">
                                        <div className="w-1.5 h-10 bg-coral rounded-full" />
                                        <div className="flex-1">
                                            <p className="font-bold text-charcoal text-sm font-display tracking-tight">{chapter.title}</p>
                                            <p className="text-[10px] text-warm-500 mt-0.5 font-medium">
                                                {chapter.steps.length} stappen {chapter.description ? `• ${chapter.description}` : ''}
                                            </p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-warm-300 group-hover:text-coral transition-colors" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="space-y-2">
                                {previewSteps.map((step, i) => (
                                    <div
                                        key={step.id}
                                        className="flex items-start gap-3 px-3 py-2.5 rounded-card bg-warm-50/50 border border-warm-100"
                                    >
                                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-coral/10 text-coral text-2xs font-bold flex items-center justify-center mt-0.5">
                                            {i + 1}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium text-charcoal">{step.title}</p>
                                            <p className="text-xs text-warm-500 mt-0.5 line-clamp-1">
                                                {step.description}
                                            </p>
                                        </div>
                                        {step.duration && (
                                            <span className="text-2xs text-warm-400 flex-shrink-0 tabular-nums">
                                                {step.duration}m
                                            </span>
                                        )}
                                    </div>
                                ))}

                                {remainingSteps > 0 && (
                                    <button
                                        onClick={() => handleStart()}
                                        className="w-full flex items-center justify-center gap-1 py-2 text-xs font-medium text-coral hover:text-coral-600 transition-colors"
                                    >
                                        Bekijk alle {sop.steps.length} stappen
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Tags */}
                {sop.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {sop.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-0.5 rounded-pill bg-warm-100 text-2xs text-warm-600"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* ─── Fixed bottom CTA ────────────── */}
            <div className="fixed bottom-0 left-0 right-0 z-30 px-6 py-4 pb-safe bg-white/80 backdrop-blur-xl border-t border-warm-100/50">
                <button
                    onClick={() => handleStart()}
                    className={cn(
                        'w-full flex items-center justify-center gap-2.5 py-4.5 rounded-[2rem]',
                        'bg-coral text-white text-base font-bold',
                        'hover:bg-coral-600 transition-all active-scale shadow-xl shadow-coral/20',
                    )}
                >
                    <Play className="w-5 h-5" />
                    Start Procedure
                </button>
            </div>
        </div>
    );

    function handleStart() {
        openModal('execute', { sopId: sop!.id });
    }
}
