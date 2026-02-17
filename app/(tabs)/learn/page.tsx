'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import anime from 'animejs';
import {
    Search,
    X,
    Clock,
    ChevronRight,
    Play,
    BookOpen,
    Sparkles,
    Trash2,
} from 'lucide-react';
import { cn, formatDuration, truncate, difficultyLabels, difficultyColors } from '@/lib/utils';
import { useSOPStore } from '@/hooks/use-sop';
import { useModal } from '@/hooks/use-modal';
import { categories, currentUser } from '@/lib/mock-data';
import type { SOP, SOPCategory } from '@/types';

/* ============================================
   Learn Page — SOP Bibliotheek
   ============================================ */

// ─── Highlight matching text ────────────────

function HighlightText({ text, query }: { text: string; query: string }) {
    if (!query.trim()) return <>{text}</>;

    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));

    return (
        <>
            {parts.map((part, i) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <mark key={i} className="bg-coral/20 text-coral rounded-sm px-0.5">
                        {part}
                    </mark>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </>
    );
}

// ─── Difficulty dots ────────────────────────

function DifficultyDots({ level }: { level: string }) {
    const count = level === 'beginner' ? 1 : level === 'intermediate' ? 2 : 3;
    return (
        <div className="flex items-center gap-0.5" title={difficultyLabels[level] ?? level}>
            {[1, 2, 3].map((i) => (
                <div
                    key={i}
                    className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        i <= count ? 'bg-coral' : 'bg-warm-200',
                    )}
                />
            ))}
        </div>
    );
}

// ─── SOP Card ───────────────────────────────

function SOPCard({
    sop,
    query,
    onTap,
    onStart,
    onDelete,
}: {
    sop: SOP;
    query: string;
    onTap: () => void;
    onStart: () => void;
    onDelete?: () => void;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const { role } = currentUser;
    const isOwner = role === 'owner';
    const hasMedia = sop.steps.some((s) => s.media.length > 0);
    const firstImage = sop.steps.flatMap((s) => s.media).find((m) => m.type === 'image');

    return (
        <div
            ref={cardRef}
            onClick={onTap}
            className={cn(
                'group flex flex-col rounded-card overflow-hidden',
                'bg-white border border-warm-100',
                'shadow-soft hover:shadow-card',
                'transition-all duration-200 cursor-pointer',
                'active:scale-[0.98]',
            )}
            role="button"
            tabIndex={0}
        >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden">
                {firstImage ? (
                    <img
                        src={firstImage.url}
                        alt={sop.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 will-change-transform"
                    />
                ) : (
                    <div
                        className="w-full h-full"
                        style={{
                            background: `linear-gradient(135deg, ${sop.category.color}22 0%, ${sop.category.color}44 100%)`,
                        }}
                    >
                        <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="w-8 h-8" style={{ color: sop.category.color, opacity: 0.4 }} />
                        </div>
                    </div>
                )}

                {/* Category badge */}
                <span
                    className="absolute top-2 left-2 px-2 py-0.5 rounded-pill text-2xs font-semibold text-white shadow-sm"
                    style={{ backgroundColor: sop.category.color }}
                >
                    {sop.category.name}
                </span>

                {isOwner && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete?.();
                        }}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-500 shadow-sm hover:bg-white hover:scale-110 transition-all active-scale"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-3 gap-2">
                {/* Title */}
                <h3 className="text-sm font-semibold text-charcoal leading-snug line-clamp-2">
                    <HighlightText text={sop.title} query={query} />
                </h3>

                {/* Meta row */}
                <div className="flex items-center gap-2 mt-auto">
                    <DifficultyDots level={sop.difficulty} />
                    <span className="flex items-center gap-0.5 text-2xs text-warm-500">
                        <Clock className="w-3 h-3" />
                        {formatDuration(sop.estimatedDuration)}
                    </span>
                    <span className="text-2xs font-bold text-warm-400 tabular-nums">
                        {sop.steps.length} stappen
                    </span>
                </div>

                {/* Start button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onStart();
                    }}
                    className={cn(
                        'flex items-center justify-center gap-1.5',
                        'w-full py-2 rounded-card',
                        'bg-coral text-white text-xs font-semibold',
                        'hover:bg-coral-600 transition-colors active-scale',
                    )}
                >
                    <Play className="w-3.5 h-3.5" />
                    Start
                </button>
            </div>
        </div>
    );
}

// ─── Main Page ──────────────────────────────

export default function LearnPage() {
    const router = useRouter();
    const { sops, searchQuery, setSearchQuery, filterCategory, setFilterCategory, filteredSOPs, deleteSOP } = useSOPStore();
    const openModal = useModal((s) => s.openModal);

    const [searchOpen, setSearchOpen] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const searchBarRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const filtered = filteredSOPs();

    // Animate search bar
    useEffect(() => {
        if (searchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
            if (searchBarRef.current) {
                anime({
                    targets: searchBarRef.current,
                    height: [0, 56],
                    opacity: [0, 1],
                    duration: 200,
                    easing: 'easeOutQuad',
                });
            }
        }
    }, [searchOpen]);

    // Animate cards on mount
    useEffect(() => {
        if (!gridRef.current) return;
        const cards = gridRef.current.children;
        anime({
            targets: cards,
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad',
            delay: anime.stagger(50),
        });
    }, [filtered.length, filterCategory]);

    const handleSearchToggle = () => {
        openModal('search');
    };

    const handleStart = (sopId: string) => {
        openModal('execute', { sopId });
    };

    const handleDelete = (sopId: string) => {
        if (window.confirm('Weet je zeker dat je deze procedure wilt verwijderen?')) {
            deleteSOP(sopId);
        }
    };

    return (
        <div className="min-h-screen bg-cream">
            {/* Expandable search bar */}
            {searchOpen && (
                <div className="px-4 mb-3">
                    <div ref={searchBarRef} className="overflow-hidden">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
                            <input
                                ref={searchInputRef}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Zoek op titel, beschrijving, tags…"
                                aria-label="Zoek in procedures"
                                className={cn(
                                    'w-full pl-10 pr-4 py-3 rounded-card border border-warm-200',
                                    'text-sm text-charcoal bg-white',
                                    'placeholder:text-warm-400',
                                    'focus:outline-none focus:ring-2 focus:ring-coral/30 focus:border-coral/50',
                                    'will-change-transform'
                                )}
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-400 hover:text-warm-600"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Category filter scroll ──────── */}
            <div className="px-4 mb-4">
                <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
                    {/* "Alles" pill */}
                    <button
                        onClick={() => setFilterCategory(null)}
                        className={cn(
                            'flex-shrink-0 px-3.5 py-2 rounded-pill text-xs font-semibold',
                            'transition-all duration-150 snap-start',
                            'whitespace-nowrap',
                            !filterCategory
                                ? 'bg-charcoal text-white'
                                : 'bg-white text-warm-600 border border-warm-200 hover:border-warm-300',
                        )}
                    >
                        Alles
                    </button>

                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilterCategory(filterCategory === cat.id ? null : cat.id)}
                            className={cn(
                                'flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-pill text-xs font-semibold',
                                'transition-all duration-150 snap-start',
                                'whitespace-nowrap',
                                filterCategory === cat.id
                                    ? 'text-white shadow-sm'
                                    : 'bg-white text-warm-600 border border-warm-200 hover:border-warm-300',
                            )}
                            style={filterCategory === cat.id ? { backgroundColor: cat.color } : undefined}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* ─── SOP Grid ────────────────────── */}
            {filtered.length > 0 ? (
                <div ref={gridRef} className="grid grid-cols-2 gap-3 px-4 pb-8">
                    {filtered.map((sop) => (
                        <SOPCard
                            key={sop.id}
                            sop={sop}
                            query={searchQuery}
                            onTap={() => router.push(`/sop/${sop.id}`)}
                            onStart={() => handleStart(sop.id)}
                            onDelete={() => handleDelete(sop.id)}
                        />
                    ))}
                </div>
            ) : (
                /* ─── Empty state ────────────────── */
                <div className="flex flex-col items-center justify-center px-8 py-20 text-center">
                    {searchQuery || filterCategory ? (
                        /* Search empty */
                        <>
                            <div className="w-16 h-16 rounded-full bg-warm-50 flex items-center justify-center mb-4">
                                <Search className="w-8 h-8 text-warm-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-charcoal mb-1">
                                Geen procedures gevonden
                            </h3>
                            <p className="text-sm text-warm-500 mb-4">
                                Probeer een andere zoekterm of categorie
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilterCategory(null);
                                }}
                                className="text-sm font-medium text-coral hover:text-coral-600 transition-colors"
                            >
                                Filters wissen
                            </button>
                        </>
                    ) : (
                        /* No SOPs at all */
                        <>
                            {/* Line art illustration */}
                            <div className="relative w-32 h-32 mb-6">
                                <svg viewBox="0 0 128 128" fill="none" className="w-full h-full">
                                    <rect x="24" y="16" width="80" height="96" rx="8" stroke="#FF6B6B" strokeWidth="2" strokeDasharray="4 4" />
                                    <line x1="40" y1="40" x2="88" y2="40" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" />
                                    <line x1="40" y1="52" x2="78" y2="52" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                                    <line x1="40" y1="64" x2="84" y2="64" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                                    <circle cx="40" cy="80" r="4" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.5" />
                                    <line x1="50" y1="80" x2="72" y2="80" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                                    <circle cx="40" cy="96" r="4" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.5" />
                                    <line x1="50" y1="96" x2="68" y2="96" stroke="#FF6B6B" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-charcoal mb-1">
                                Nog geen procedures
                            </h3>
                            <p className="text-sm text-warm-500 mb-5">
                                Maak je eerste procedure aan met AI of handmatig
                            </p>
                            <button
                                onClick={() => openModal('ai-generate')}
                                className={cn(
                                    'flex items-center gap-2 px-5 py-2.5 rounded-pill',
                                    'bg-coral text-white text-sm font-semibold',
                                    'hover:bg-coral-600 transition-colors active-scale shadow-card',
                                )}
                            >
                                <Sparkles className="w-4 h-4" />
                                Maak je eerste
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
