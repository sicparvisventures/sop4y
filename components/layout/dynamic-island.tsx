'use client';

import { useEffect, useRef, useCallback } from 'react';
import anime from 'animejs';
import {
    CheckCircle2,
    AlertCircle,
    Info,
    AlertTriangle,
    Loader2,
    X,
    Pause,
    Play,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useSOPStore } from '@/hooks/use-sop';
import { useAIStore } from '@/hooks/use-ai';
import type { Toast } from '@/types';

/* ============================================
   Dynamic Island — Toast & Execution Display
   ============================================ */

// ─── Toast type config ──────────────────────

const TOAST_CONFIG: Record<
    Toast['type'],
    { icon: typeof CheckCircle2; color: string; bg: string }
> = {
    success: {
        icon: CheckCircle2,
        color: 'text-green-600',
        bg: 'bg-green-50 border-green-200',
    },
    error: {
        icon: AlertCircle,
        color: 'text-red-600',
        bg: 'bg-red-50 border-red-200',
    },
    info: {
        icon: Info,
        color: 'text-blue-600',
        bg: 'bg-blue-50 border-blue-200',
    },
    warning: {
        icon: AlertTriangle,
        color: 'text-orange-600',
        bg: 'bg-orange-50 border-orange-200',
    },
};

// ─── Toast Item Component ───────────────────

function ToastItem({
    toast,
    onDismiss,
}: {
    toast: Toast;
    onDismiss: (id: string) => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const startX = useRef(0);
    const currentX = useRef(0);
    const isDragging = useRef(false);

    const config = TOAST_CONFIG[toast.type];
    const Icon = config.icon;

    // Entry animation
    useEffect(() => {
        if (!ref.current) return;
        anime({
            targets: ref.current,
            translateY: [-50, 0],
            scale: [0.9, 1],
            opacity: [0, 1],
            duration: 400,
            easing: 'spring(1, 120, 14, 0)',
        });
    }, []);

    // Dismiss with exit animation
    const dismiss = useCallback(() => {
        if (!ref.current) return;
        anime({
            targets: ref.current,
            translateY: -30,
            opacity: 0,
            scale: 0.9,
            duration: 200,
            easing: 'easeOutQuad',
            complete: () => onDismiss(toast.id),
        });
    }, [onDismiss, toast.id]);

    // Swipe to dismiss
    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX;
        isDragging.current = true;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging.current || !ref.current) return;
        currentX.current = e.touches[0].clientX - startX.current;
        ref.current.style.transform = `translateX(${currentX.current}px)`;
        ref.current.style.opacity = `${1 - Math.abs(currentX.current) / 200}`;
    };

    const handleTouchEnd = () => {
        isDragging.current = false;
        if (Math.abs(currentX.current) > 80) {
            dismiss();
        } else if (ref.current) {
            anime({
                targets: ref.current,
                translateX: 0,
                opacity: 1,
                duration: 200,
                easing: 'easeOutQuad',
            });
        }
        currentX.current = 0;
    };

    return (
        <div
            ref={ref}
            className={cn(
                'flex items-center gap-2.5 px-3 py-2',
                'rounded-pill border shadow-soft',
                'bg-white/95 backdrop-blur-xl',
                config.bg,
                'cursor-pointer select-none',
                'will-change-transform',
                toast.type === 'error' && 'animate-shake',
                toast.type === 'success' && 'animate-bounce-subtle'
            )}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={dismiss}
            role="alert"
        >
            <Icon className={cn('w-4 h-4 flex-shrink-0', config.color)} />
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-charcoal truncate">{toast.title}</p>
            </div>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    dismiss();
                }}
                className="flex-shrink-0 p-0.5 rounded-full hover:bg-warm-100 transition-colors"
                aria-label="Sluiten"
            >
                <X className="w-3 h-3 text-warm-500" />
            </button>
        </div>
    );
}

// ─── AI Progress Toast ──────────────────────

function AIProgressToast() {
    const { isGenerating, generationProgress } = useAIStore();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        if (isGenerating) {
            anime({
                targets: ref.current,
                translateY: [-50, 0],
                scale: [0.9, 1],
                opacity: [0, 1],
                duration: 400,
                easing: 'spring(1, 120, 14, 0)',
            });
        }
    }, [isGenerating]);

    if (!isGenerating) return null;

    return (
        <div
            ref={ref}
            className={cn(
                'flex items-center gap-2.5 px-3 py-2',
                'rounded-pill border border-coral/20 shadow-soft',
                'bg-white/95 backdrop-blur-xl animate-pulse-subtle',
            )}
        >
            <Loader2 className="w-4 h-4 text-coral animate-spin flex-shrink-0" />
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-charcoal">Genereren…</p>
            </div>
            <span className="text-[10px] font-bold text-coral tabular-nums flex-shrink-0">
                {generationProgress}%
            </span>
        </div>
    );
}

// ─── Active Execution Bar ───────────────────

function ActiveExecutionBar() {
    const { activeExecution, completeExecution } = useSOPStore();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current || !activeExecution) return;
        anime({
            targets: ref.current,
            translateY: [-40, 0],
            opacity: [0, 1],
            duration: 400,
            easing: 'spring(1, 120, 14, 0)',
        });
    }, [activeExecution?.id]);

    if (!activeExecution || (activeExecution.status !== 'in-progress' && activeExecution.status !== 'paused')) return null;

    const sop = activeExecution.sop;
    const totalSteps = sop.steps.length;
    const completedCount = activeExecution.completedSteps.length;
    const currentStep = activeExecution.currentStepIndex + 1;
    const progress = totalSteps > 0 ? (completedCount / totalSteps) * 100 : 0;
    const isPaused = activeExecution.status === 'paused';

    return (
        <div
            ref={ref}
            className={cn(
                'flex items-center gap-2.5 px-3 py-2',
                'rounded-pill border border-coral/15 shadow-soft',
                'bg-white/95 backdrop-blur-xl',
                'cursor-pointer',
            )}
        >
            {/* Play/Pause */}
            <button
                className={cn(
                    'flex items-center justify-center',
                    'w-7 h-7 rounded-full bg-coral/10',
                    'hover:bg-coral/20 transition-colors',
                    'no-tap-highlight active-scale',
                    !isPaused && 'animate-heartbeat'
                )}
                aria-label={isPaused ? 'Hervat' : 'Pauzeer'}
            >
                {isPaused ? (
                    <Play className="w-3.5 h-3.5 text-coral fill-coral" />
                ) : (
                    <Pause className="w-3.5 h-3.5 text-coral fill-coral" />
                )}
            </button>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-charcoal truncate">{sop.title}</p>
                <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 rounded-full bg-warm-100 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-coral transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className="text-[10px] font-bold text-warm-500 tabular-nums whitespace-nowrap">
                        {completedCount}/{totalSteps}
                    </span>
                </div>
            </div>
        </div>
    );
}

// ─── Main Dynamic Island ────────────────────

export default function DynamicIsland({ className }: { className?: string }) {
    const { toasts, removeToast } = useToast();

    // Show max 2 toasts in header mode to keep it clean
    const visibleToasts = toasts.slice(-2);

    return (
        <div className={cn('w-full transition-all duration-500', className)}>
            <div className="flex flex-col gap-1.5 w-full max-w-lg mx-auto pointer-events-auto">
                {/* Active Execution */}
                <ActiveExecutionBar />

                {/* AI Progress */}
                <AIProgressToast />

                {/* Toast stack */}
                {visibleToasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
                ))}
            </div>
        </div>
    );
}
