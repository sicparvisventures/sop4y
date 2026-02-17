'use client';

import { useEffect, useRef, useCallback } from 'react';
import anime from 'animejs';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';

/* ============================================
   Modal Container — Universal Wrapper
   ============================================ */

interface ModalContainerProps {
    children: React.ReactNode;
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    variant?: 'centered' | 'fullscreen';
}

export default function ModalContainer({
    children,
    isOpen,
    onClose,
    title,
    variant = 'centered',
}: ModalContainerProps) {
    const overlayRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const touchStart = useRef<number | null>(null);

    // ─── Animations ─────────────────────────────

    const animateIn = useCallback(() => {
        if (!overlayRef.current || !contentRef.current) return;

        anime({
            targets: overlayRef.current,
            opacity: [0, 1],
            duration: 350,
            easing: 'easeOutQuad',
        });

        if (variant === 'fullscreen') {
            anime({
                targets: contentRef.current,
                translateY: ['100%', '0%'],
                duration: 450,
                easing: 'spring(1, 95, 14, 0)',
            });
        } else {
            anime({
                targets: contentRef.current,
                opacity: [0, 1],
                scale: [0.94, 1],
                duration: 400,
                easing: 'spring(1, 100, 15, 0)',
            });
        }
    }, [variant]);

    const animateOut = useCallback(() => {
        if (!overlayRef.current || !contentRef.current) return;

        const overlayAnim = anime({
            targets: overlayRef.current,
            opacity: 0,
            duration: 250,
            easing: 'easeInQuad',
        });

        const contentAnim = variant === 'fullscreen'
            ? anime({
                targets: contentRef.current,
                translateY: '100%',
                duration: 350,
                easing: 'easeInQuad',
            })
            : anime({
                targets: contentRef.current,
                opacity: 0,
                scale: 0.95,
                duration: 250,
                easing: 'easeInQuad',
            });

        Promise.all([overlayAnim.finished, contentAnim.finished]).then(onClose);
    }, [variant, onClose]);

    // ─── Event Listeners ────────────────────────

    useEffect(() => {
        if (isOpen) {
            animateIn();
            document.body.style.overflow = 'hidden';

            // Accessibility: Focus the container
            contentRef.current?.focus();

            const handleEsc = (e: KeyboardEvent) => {
                if (e.key === 'Escape') animateOut();
            };
            window.addEventListener('keydown', handleEsc);
            return () => {
                window.removeEventListener('keydown', handleEsc);
                document.body.style.overflow = '';
            };
        }
    }, [isOpen, animateIn, animateOut]);

    // ─── Swipe to close ─────────────────────────

    const handleTouchStart = (e: React.TouchEvent) => {
        if (variant !== 'fullscreen') return;
        touchStart.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (touchStart.current === null || variant !== 'fullscreen') return;
        const delta = e.touches[0].clientY - touchStart.current;
        if (delta > 0 && contentRef.current) {
            contentRef.current.style.transform = `translateY(${delta}px)`;
        }
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStart.current === null || variant !== 'fullscreen') return;
        const delta = e.changedTouches[0].clientY - touchStart.current;
        if (delta > 150) {
            animateOut();
        } else if (contentRef.current) {
            anime({
                targets: contentRef.current,
                translateY: 0,
                duration: 200,
                easing: 'easeOutQuad',
            });
        }
        touchStart.current = null;
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm will-change-opacity"
                onClick={animateOut}
            />

            {/* Content Container */}
            <div
                ref={contentRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                tabIndex={-1}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className={cn(
                    'relative bg-cream shadow-2xl flex flex-col overflow-hidden will-change-transform outline-none',
                    variant === 'fullscreen'
                        ? 'w-full h-full sm:w-[500px] sm:h-[90vh] sm:rounded-3xl'
                        : 'w-[92%] max-w-lg max-h-[85vh] rounded-3xl'
                )}
            >
                {/* Header (Optional) */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-warm-100/50">
                    <h2 id="modal-title" className="text-lg font-bold text-charcoal">{title}</h2>
                    <button
                        onClick={animateOut}
                        aria-label="Sluiten"
                        className="w-10 h-10 rounded-full hover:bg-warm-100/50 flex items-center justify-center transition-colors active-scale"
                    >
                        <X className="w-5 h-5 text-warm-500" />
                    </button>
                </div>

                {/* Inner Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
}
