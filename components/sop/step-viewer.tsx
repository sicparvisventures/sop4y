'use client';

import { useRef, useState } from 'react';
import anime from 'animejs';
import {
    AlertTriangle,
    Lightbulb,
    Clock,
    Camera,
    PenLine,
    ChevronLeft,
    ChevronRight,
    Image as ImageIcon,
} from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';
import type { SOPStep } from '@/types';

/* ============================================
   Step Viewer — Read-only step display
   ============================================ */

interface StepViewerProps {
    step: SOPStep;
    stepNumber: number;
    totalSteps: number;
    checkedItems?: string[];
    onCheckItem?: (item: string, checked: boolean) => void;
}

export default function StepViewer({
    step,
    stepNumber,
    totalSteps,
    checkedItems = [],
    onCheckItem,
}: StepViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mediaIndex, setMediaIndex] = useState(0);

    // Swipe state for media carousel
    const touchStartX = useRef(0);
    const touchDeltaX = useRef(0);

    const handleMediaTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleMediaTouchMove = (e: React.TouchEvent) => {
        touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    };

    const handleMediaTouchEnd = () => {
        if (touchDeltaX.current > 60 && mediaIndex > 0) {
            setMediaIndex((i) => i - 1);
        } else if (touchDeltaX.current < -60 && mediaIndex < step.media.length - 1) {
            setMediaIndex((i) => i + 1);
        }
        touchDeltaX.current = 0;
    };

    return (
        <div ref={containerRef} className="space-y-6">
            {/* ─── Step number watermark ────────── */}
            <div className="relative">
                <span className="absolute -top-2 -left-2 text-[120px] font-black text-warm-100/50 leading-none select-none pointer-events-none">
                    {stepNumber}
                </span>

                <div className="relative z-10 pt-8">
                    {/* Step counter */}
                    <p className="text-xs font-medium text-warm-400 uppercase tracking-wider mb-2">
                        Stap {stepNumber} van {totalSteps}
                    </p>

                    {/* Step title */}
                    <h2 className="text-[28px] leading-tight font-bold text-charcoal mb-3">
                        {step.title}
                    </h2>

                    {/* Duration + requirements */}
                    <div className="flex items-center gap-3 flex-wrap">
                        {step.duration && (
                            <span className="flex items-center gap-1 text-xs text-warm-500">
                                <Clock className="w-3.5 h-3.5" />
                                {formatDuration(step.duration)}
                            </span>
                        )}
                        {step.requiresPhoto && (
                            <span className="flex items-center gap-1 text-xs text-coral font-medium">
                                <Camera className="w-3.5 h-3.5" />
                                Foto vereist
                            </span>
                        )}
                        {step.requiresSignature && (
                            <span className="flex items-center gap-1 text-xs text-coral font-medium">
                                <PenLine className="w-3.5 h-3.5" />
                                Handtekening
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* ─── Media carousel ──────────────── */}
            {step.media.length > 0 && (
                <div className="space-y-2">
                    <div
                        className="relative aspect-video rounded-card overflow-hidden bg-warm-50"
                        onTouchStart={handleMediaTouchStart}
                        onTouchMove={handleMediaTouchMove}
                        onTouchEnd={handleMediaTouchEnd}
                    >
                        {/* Current media */}
                        {step.media[mediaIndex]?.type === 'image' ? (
                            <img
                                src={step.media[mediaIndex].url}
                                alt={step.media[mediaIndex].caption || `Media ${mediaIndex + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-300 will-change-transform"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-charcoal/5">
                                <ImageIcon className="w-12 h-12 text-warm-300" />
                            </div>
                        )}

                        {/* Nav arrows */}
                        {step.media.length > 1 && (
                            <>
                                {mediaIndex > 0 && (
                                    <button
                                        onClick={() => setMediaIndex((i) => i - 1)}
                                        aria-label="Vorige foto"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow-sm hover:bg-white transition-colors active-scale"
                                    >
                                        <ChevronLeft className="w-4 h-4 text-charcoal" />
                                    </button>
                                )}
                                {mediaIndex < step.media.length - 1 && (
                                    <button
                                        onClick={() => setMediaIndex((i) => i + 1)}
                                        aria-label="Volgende foto"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow-sm hover:bg-white transition-colors active-scale"
                                    >
                                        <ChevronRight className="w-4 h-4 text-charcoal" />
                                    </button>
                                )}
                            </>
                        )}

                        {/* Dots indicator */}
                        {step.media.length > 1 && (
                            <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1.5">
                                {step.media.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setMediaIndex(i)}
                                        className={cn(
                                            'w-1.5 h-1.5 rounded-full transition-all duration-200',
                                            i === mediaIndex ? 'w-4 bg-white' : 'bg-white/50',
                                        )}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Caption */}
                        {step.media[mediaIndex]?.caption && (
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/60 to-transparent px-3 pb-7 pt-8">
                                <p className="text-xs text-white">{step.media[mediaIndex].caption}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ─── Description ─────────────────── */}
            <p className="text-lg leading-relaxed text-warm-700">
                {step.description}
            </p>

            {/* ─── Checklist ───────────────────── */}
            {step.checklist && step.checklist.length > 0 && (
                <div className="space-y-2">
                    <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                        Checklist
                    </label>
                    <div className="space-y-1.5">
                        {step.checklist.map((item, i) => {
                            const isChecked = checkedItems.includes(item);
                            return (
                                <button
                                    key={i}
                                    onClick={() => onCheckItem?.(item, !isChecked)}
                                    className={cn(
                                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-card text-left',
                                        'border transition-all duration-150',
                                        isChecked
                                            ? 'bg-green-50/50 border-green-200'
                                            : 'bg-white border-warm-100 hover:border-warm-200',
                                    )}
                                >
                                    <div
                                        className={cn(
                                            'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center',
                                            'transition-all duration-200',
                                            isChecked
                                                ? 'bg-green-500 border-green-500'
                                                : 'border-warm-300',
                                        )}
                                    >
                                        {isChecked && (
                                            <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                                                <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </div>
                                    <span
                                        className={cn(
                                            'text-sm',
                                            isChecked
                                                ? 'text-green-700 line-through'
                                                : 'text-charcoal',
                                        )}
                                    >
                                        {item}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ─── Warning box ─────────────────── */}
            {step.warning && (
                <div className="flex items-start gap-3 px-4 py-3 rounded-card bg-red-50 border border-red-200">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-red-700 mb-0.5">Waarschuwing</p>
                        <p className="text-sm text-red-600 leading-relaxed">{step.warning}</p>
                    </div>
                </div>
            )}

            {/* ─── Tip box ─────────────────────── */}
            {step.tip && (
                <div className="flex items-start gap-3 px-4 py-3 rounded-card bg-coral/5 border border-coral/15">
                    <Lightbulb className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-coral mb-0.5">Pro tip</p>
                        <p className="text-sm text-warm-700 leading-relaxed">{step.tip}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
