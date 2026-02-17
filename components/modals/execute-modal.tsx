'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import anime from 'animejs';
import {
    X,
    ChevronLeft,
    ChevronRight,
    Check,
    Pause,
    Play,
    Camera,
    PenLine,
    PartyPopper,
    Clock,
    RotateCcw,
    Home,
} from 'lucide-react';
import { cn, generateId, formatDuration } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import { useSOPStore } from '@/hooks/use-sop';
import { useToast } from '@/hooks/use-toast';
import StepViewer from '@/components/sop/step-viewer';
import CameraCapture from '@/components/execution/camera-capture';
import type { SOP, CompletedStep } from '@/types';
import { currentUser } from '@/lib/mock-data';

/* ============================================
   Execute Modal — Immersive procedure runner
   ============================================ */

type Phase = 'running' | 'photo' | 'signature' | 'completing' | 'done';

export default function ExecuteModal() {
    const { activeModal, modalData, closeModal } = useModal();
    const { startExecution, completeStep, completeExecution, activeExecution, getSOPById } = useSOPStore();
    const { addToast } = useToast();

    // ─── State ────────────────────────────────
    const [phase, setPhase] = useState<Phase>('running');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [checkedItems, setCheckedItems] = useState<Record<number, string[]>>({});
    const [stepNotes, setStepNotes] = useState('');
    const [stepPhotos, setStepPhotos] = useState<string[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [showNotes, setShowNotes] = useState(false);

    const overlayRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const isOpen = activeModal === 'execute';
    const sopId = modalData?.sopId as string | undefined;
    const sop = sopId ? getSOPById(sopId) : undefined;

    const totalSteps = sop?.steps.length ?? 0;
    const currentStep = sop?.steps[currentIndex];
    const progress = totalSteps > 0 ? ((currentIndex) / totalSteps) * 100 : 0;
    const stepChecked = checkedItems[currentIndex] ?? [];

    // ─── Timer ────────────────────────────────
    useEffect(() => {
        if (!isOpen) return;

        if (!isPaused && phase === 'running') {
            timerRef.current = setInterval(() => {
                setElapsedSeconds((s) => s + 1);
            }, 1000);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isOpen, isPaused, phase]);

    const formatTimer = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    // ─── Open / close ─────────────────────────
    useEffect(() => {
        if (isOpen && sop) {
            setPhase('running');
            setCurrentIndex(0);
            setCheckedItems({});
            setStepNotes('');
            setStepPhotos([]);
            setIsPaused(false);
            setElapsedSeconds(0);
            setShowNotes(false);

            startExecution(sop.id);

            if (overlayRef.current && panelRef.current) {
                anime({
                    targets: overlayRef.current,
                    opacity: [0, 1],
                    duration: 200,
                    easing: 'easeOutQuad',
                });
                anime({
                    targets: panelRef.current,
                    translateY: ['100%', '0%'],
                    duration: 400,
                    easing: 'spring(1, 100, 12, 0)',
                });
            }
        }
    }, [isOpen, sop?.id]);

    const handleClose = useCallback(() => {
        if (overlayRef.current && panelRef.current) {
            anime({
                targets: panelRef.current,
                translateY: '100%',
                duration: 250,
                easing: 'easeInQuad',
            });
            anime({
                targets: overlayRef.current,
                opacity: 0,
                duration: 200,
                easing: 'easeInQuad',
                complete: () => closeModal(),
            });
        } else {
            closeModal();
        }
    }, [closeModal]);

    // ─── Step transition animation ────────────
    const animateStepTransition = (direction: 'left' | 'right') => {
        if (!contentRef.current) return;
        const xFrom = direction === 'left' ? 40 : -40;
        anime({
            targets: contentRef.current,
            translateX: [xFrom, 0],
            opacity: [0, 1],
            duration: 200,
            easing: 'easeOutQuad',
        });
    };

    // ─── Navigation ───────────────────────────
    const goToStep = (index: number) => {
        if (index < 0 || index >= totalSteps) return;
        const direction = index > currentIndex ? 'left' : 'right';
        setCurrentIndex(index);
        setStepNotes('');
        setStepPhotos([]);
        setShowNotes(false);
        requestAnimationFrame(() => animateStepTransition(direction));
    };

    // ─── Checklist ────────────────────────────
    const handleCheckItem = (item: string, checked: boolean) => {
        setCheckedItems((prev) => {
            const current = prev[currentIndex] ?? [];
            return {
                ...prev,
                [currentIndex]: checked
                    ? [...current, item]
                    : current.filter((i) => i !== item),
            };
        });
    };

    // ─── Complete step logic ──────────────────
    const canCompleteStep = () => {
        if (!currentStep) return false;
        // All checklist items must be checked
        if (currentStep.checklist && currentStep.checklist.length > 0) {
            if (stepChecked.length < currentStep.checklist.length) return false;
        }
        // Photo must be taken if required
        if (currentStep.requiresPhoto && stepPhotos.length === 0) return false;
        return true;
    };

    const handleCompleteStep = () => {
        if (!currentStep || !canCompleteStep()) return;

        // If photo is required and not taken yet
        if (currentStep.requiresPhoto && stepPhotos.length === 0) {
            setPhase('photo');
            return;
        }

        const completed: CompletedStep = {
            stepId: currentStep.id,
            completedAt: new Date().toISOString(),
            photos: stepPhotos.length > 0 ? stepPhotos : undefined,
            notes: stepNotes.trim() || undefined,
            verifiedBy: currentUser,
        };

        completeStep(currentStep.id, completed);

        // Is this the last step?
        if (currentIndex >= totalSteps - 1) {
            completeExecution();
            setPhase('done');
            // Confetti!
            requestAnimationFrame(fireConfetti);
        } else {
            goToStep(currentIndex + 1);
        }
    };

    // ─── Photo capture ───────────────────────
    const handlePhotoCapture = (url: string) => {
        setStepPhotos((prev) => [...prev, url]);
        setPhase('running');
    };

    // ─── Confetti animation ───────────────────
    const fireConfetti = () => {
        const container = document.getElementById('confetti-container');
        if (!container) return;

        const count = 60;
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA'];

        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'absolute w-2 h-2 rounded-sm pointer-events-none';
            el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            el.style.left = '50%';
            el.style.top = '40%';
            container.appendChild(el);

            anime({
                targets: el,
                translateX: () => anime.random(-200, 200),
                translateY: () => anime.random(-300, 100),
                rotate: () => anime.random(0, 720),
                scale: [{ value: 1, duration: 0 }, { value: 0, duration: 800 }],
                opacity: [{ value: 1, duration: 0 }, { value: 0, duration: 1200 }],
                duration: 1200 + anime.random(0, 500),
                easing: 'easeOutQuad',
                delay: anime.random(0, 200),
                complete: () => el.remove(),
            });
        }
    };

    // ─── Swipe handler for step navigation ────
    const touchStartX = useRef(0);
    const touchDelta = useRef(0);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        touchDelta.current = e.touches[0].clientX - touchStartX.current;
    };

    const handleTouchEnd = () => {
        if (touchDelta.current > 80 && currentIndex > 0) {
            goToStep(currentIndex - 1);
        } else if (touchDelta.current < -80 && currentIndex < totalSteps - 1) {
            goToStep(currentIndex + 1);
        }
        touchDelta.current = 0;
    };

    // ─── Render ───────────────────────────────
    if (!isOpen || !sop || !currentStep) return null;

    // Camera overlay
    if (phase === 'photo') {
        return (
            <CameraCapture
                onCapture={handlePhotoCapture}
                onCancel={() => setPhase('running')}
            />
        );
    }

    return (
        <div className="fixed inset-0 z-[70]">
            {/* Overlay */}
            <div ref={overlayRef} className="absolute inset-0 bg-charcoal/50" />

            {/* Panel */}
            <div
                ref={panelRef}
                className="relative w-full h-full bg-white flex flex-col will-change-transform"
                id="confetti-container"
            >
                {/* ═══ COMPLETION SCREEN ═════════════ */}
                {phase === 'done' ? (
                    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                        <div className="mb-6">
                            <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                                <PartyPopper className="w-10 h-10 text-green-500" />
                            </div>
                            <h2 className="text-2xl font-bold text-charcoal mb-2">
                                Procedure voltooid!
                            </h2>
                            <p className="text-warm-500">
                                {sop.title}
                            </p>
                        </div>

                        {/* Summary stats */}
                        <div className="flex items-center gap-6 mb-8">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-charcoal">{formatTimer(elapsedSeconds)}</p>
                                <p className="text-xs text-warm-500 mt-0.5">Totale tijd</p>
                            </div>
                            <div className="w-px h-10 bg-warm-100" />
                            <div className="text-center">
                                <p className="text-2xl font-bold text-charcoal">{totalSteps}</p>
                                <p className="text-xs text-warm-500 mt-0.5">Stappen</p>
                            </div>
                            <div className="w-px h-10 bg-warm-100" />
                            <div className="text-center">
                                <p className="text-2xl font-bold text-charcoal">{stepPhotos.length}</p>
                                <p className="text-xs text-warm-500 mt-0.5">Foto&apos;s</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 w-full max-w-xs">
                            <button
                                onClick={() => {
                                    setPhase('running');
                                    setCurrentIndex(0);
                                    setCheckedItems({});
                                    setElapsedSeconds(0);
                                    setStepPhotos([]);
                                    startExecution(sop.id);
                                }}
                                className={cn(
                                    'flex-1 flex items-center justify-center gap-2',
                                    'py-3 rounded-card border border-warm-200',
                                    'text-sm font-medium text-charcoal',
                                    'hover:bg-warm-50 transition-colors active-scale',
                                )}
                            >
                                <RotateCcw className="w-4 h-4" />
                                Nog een keer
                            </button>
                            <button
                                onClick={() => {
                                    addToast({
                                        type: 'success',
                                        title: 'Procedure afgerond',
                                        message: sop.title,
                                    });
                                    handleClose();
                                }}
                                className={cn(
                                    'flex-1 flex items-center justify-center gap-2',
                                    'py-3 rounded-card bg-coral text-white',
                                    'text-sm font-semibold',
                                    'hover:bg-coral-600 transition-colors active-scale shadow-card',
                                )}
                            >
                                <Home className="w-4 h-4" />
                                Overzicht
                            </button>
                        </div>
                    </div>
                ) : (
                    /* ═══ RUNNING SCREEN ═══════════════ */
                    <>
                        {/* ─── Header ──────────────────── */}
                        <div className="flex-shrink-0 pt-safe">
                            {/* Progress bar */}
                            <div className="h-1 bg-warm-100">
                                <div
                                    className="h-full bg-coral transition-all duration-500 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <div className="flex items-center justify-between px-4 py-3">
                                {/* Close / Pause */}
                                <button
                                    onClick={handleClose}
                                    className="w-9 h-9 rounded-full hover:bg-warm-50 flex items-center justify-center transition-colors active-scale"
                                    aria-label="Sluiten"
                                >
                                    <X className="w-5 h-5 text-charcoal" />
                                </button>

                                {/* Step indicator + Timer */}
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-charcoal">
                                        Stap {currentIndex + 1} van {totalSteps}
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-warm-500 tabular-nums">
                                        <Clock className="w-3.5 h-3.5" />
                                        {formatTimer(elapsedSeconds)}
                                    </span>
                                </div>

                                {/* Pause */}
                                <button
                                    onClick={() => setIsPaused(!isPaused)}
                                    className={cn(
                                        'w-9 h-9 rounded-full flex items-center justify-center transition-colors active-scale',
                                        isPaused ? 'bg-coral/10 text-coral' : 'hover:bg-warm-50 text-charcoal',
                                    )}
                                    aria-label={isPaused ? 'Hervat' : 'Pauzeer'}
                                >
                                    {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Paused banner */}
                        {isPaused && (
                            <div className="px-4 py-2 bg-coral/5 border-y border-coral/10 text-center">
                                <p className="text-sm font-medium text-coral">Gepauzeerd</p>
                            </div>
                        )}

                        {/* ─── Content (swipeable) ─────── */}
                        <div
                            className="flex-1 overflow-y-auto no-scrollbar"
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        >
                            <div ref={contentRef} className="px-5 py-6 max-w-2xl mx-auto will-change-transform">
                                <StepViewer
                                    step={currentStep}
                                    stepNumber={currentIndex + 1}
                                    totalSteps={totalSteps}
                                    checkedItems={stepChecked}
                                    onCheckItem={handleCheckItem}
                                />

                                {/* Notes (expandable) */}
                                <div className="mt-6">
                                    <button
                                        onClick={() => setShowNotes(!showNotes)}
                                        className="text-xs font-medium text-warm-500 uppercase tracking-wider hover:text-warm-600 transition-colors"
                                    >
                                        {showNotes ? '▾ Notities verbergen' : '▸ Notities toevoegen'}
                                    </button>
                                    {showNotes && (
                                        <textarea
                                            value={stepNotes}
                                            onChange={(e) => setStepNotes(e.target.value)}
                                            placeholder="Optionele notities bij deze stap…"
                                            rows={3}
                                            className={cn(
                                                'mt-2 w-full px-3 py-2.5 rounded-card border border-warm-200',
                                                'text-sm text-charcoal bg-warm-50/30 resize-none',
                                                'placeholder:text-warm-400',
                                                'focus:outline-none focus:ring-2 focus:ring-coral/30',
                                            )}
                                        />
                                    )}
                                </div>

                                {/* Photo preview (if taken) */}
                                {stepPhotos.length > 0 && (
                                    <div className="mt-4 flex items-center gap-2">
                                        {stepPhotos.map((url, i) => (
                                            <div key={i} className="w-16 h-16 rounded-card overflow-hidden border border-warm-100">
                                                <img
                                                    src={url}
                                                    alt={`Foto ${i + 1}`}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ─── Footer ──────────────────── */}
                        <div className="flex-shrink-0 px-4 py-4 pb-safe border-t border-warm-100 bg-white">
                            <div className="flex items-center gap-2.5">
                                {/* Previous */}
                                <button
                                    onClick={() => goToStep(currentIndex - 1)}
                                    disabled={currentIndex === 0}
                                    className={cn(
                                        'flex items-center gap-1 px-3 py-3 rounded-card',
                                        'text-sm font-medium transition-colors',
                                        currentIndex > 0
                                            ? 'text-charcoal hover:bg-warm-50 active-scale'
                                            : 'text-warm-300 cursor-not-allowed',
                                    )}
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Vorige
                                </button>

                                {/* Complete step / Next */}
                                <button
                                    onClick={handleCompleteStep}
                                    disabled={!canCompleteStep()}
                                    className={cn(
                                        'flex-1 flex items-center justify-center gap-2 py-3 rounded-card',
                                        'text-sm font-semibold transition-all duration-200',
                                        canCompleteStep()
                                            ? 'bg-coral text-white hover:bg-coral-600 active-scale shadow-card'
                                            : 'bg-warm-100 text-warm-400 cursor-not-allowed',
                                    )}
                                >
                                    {currentStep.requiresPhoto && stepPhotos.length === 0 ? (
                                        <>
                                            <Camera className="w-4 h-4" />
                                            Maak foto
                                        </>
                                    ) : currentIndex >= totalSteps - 1 ? (
                                        <>
                                            <Check className="w-4 h-4" />
                                            Afronden
                                        </>
                                    ) : (
                                        <>
                                            <Check className="w-4 h-4" />
                                            Stap afronden
                                        </>
                                    )}
                                </button>

                                {/* Skip to next (if not last) */}
                                {currentIndex < totalSteps - 1 && (
                                    <button
                                        onClick={() => goToStep(currentIndex + 1)}
                                        aria-label="Sla stap over"
                                        className={cn(
                                            'flex items-center gap-1 px-3 py-3 rounded-card',
                                            'text-sm font-medium text-warm-500',
                                            'hover:bg-warm-50 transition-colors active-scale',
                                        )}
                                    >
                                        Skip
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
