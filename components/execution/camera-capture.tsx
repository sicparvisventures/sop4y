'use client';

import { useRef, useState, useCallback } from 'react';
import anime from 'animejs';
import { Camera, X, RotateCcw, Check, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ============================================
   Camera Capture — Native camera + file pick
   ============================================ */

interface CameraCaptureProps {
    onCapture: (photoUrl: string) => void;
    onCancel: () => void;
}

export default function CameraCapture({ onCapture, onCancel }: CameraCaptureProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Entry animation
    const animateIn = useCallback(() => {
        if (!containerRef.current) return;
        anime({
            targets: containerRef.current,
            opacity: [0, 1],
            scale: [0.95, 1],
            duration: 250,
            easing: 'easeOutQuad',
        });
    }, []);

    // Handle file selection (camera or gallery)
    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setPreview(url);
        e.target.value = '';
    };

    const handleConfirm = () => {
        if (preview) {
            onCapture(preview);
        }
    };

    const handleRetake = () => {
        if (preview) URL.revokeObjectURL(preview);
        setPreview(null);
    };

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[80] bg-charcoal flex flex-col"
        >
            {/* Hidden inputs */}
            <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFile}
            />
            <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 pt-safe">
                <button
                    onClick={onCancel}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Annuleren"
                >
                    <X className="w-5 h-5" />
                </button>
                <span className="text-sm font-medium text-white/80">
                    Foto vereist
                </span>
                <div className="w-10" /> {/* spacer */}
            </div>

            {/* Main area */}
            <div className="flex-1 flex items-center justify-center px-4">
                {preview ? (
                    /* ─── Preview ─────────────────── */
                    <div className="relative w-full max-w-sm aspect-[3/4] rounded-card overflow-hidden">
                        <img
                            src={preview}
                            alt="Foto preview"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ) : (
                    /* ─── Capture options ──────────── */
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="w-24 h-24 rounded-full bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center">
                            <Camera className="w-10 h-10 text-white/40" />
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-white mb-1">
                                Maak een foto
                            </p>
                            <p className="text-sm text-white/60">
                                Deze stap vereist een foto als bewijs
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer actions */}
            <div className="px-4 py-5 pb-safe">
                {preview ? (
                    /* ─── Preview actions ──────────── */
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleRetake}
                            className={cn(
                                'flex-1 flex items-center justify-center gap-2',
                                'py-3.5 rounded-card border border-white/20',
                                'text-sm font-medium text-white',
                                'hover:bg-white/10 transition-colors active-scale',
                            )}
                        >
                            <RotateCcw className="w-4 h-4" />
                            Opnieuw
                        </button>
                        <button
                            onClick={handleConfirm}
                            className={cn(
                                'flex-1 flex items-center justify-center gap-2',
                                'py-3.5 rounded-card bg-coral',
                                'text-sm font-semibold text-white',
                                'hover:bg-coral-600 transition-colors active-scale shadow-card',
                            )}
                        >
                            <Check className="w-4 h-4" />
                            Bevestigen
                        </button>
                    </div>
                ) : (
                    /* ─── Capture actions ──────────── */
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => galleryInputRef.current?.click()}
                            className={cn(
                                'flex-1 flex items-center justify-center gap-2',
                                'py-3.5 rounded-card border border-white/20',
                                'text-sm font-medium text-white',
                                'hover:bg-white/10 transition-colors active-scale',
                            )}
                        >
                            <ImageIcon className="w-4 h-4" />
                            Galerij
                        </button>
                        <button
                            onClick={() => cameraInputRef.current?.click()}
                            className={cn(
                                'flex-1 flex items-center justify-center gap-2',
                                'py-3.5 rounded-card bg-coral',
                                'text-sm font-semibold text-white',
                                'hover:bg-coral-600 transition-colors active-scale shadow-card',
                            )}
                        >
                            <Camera className="w-4 h-4" />
                            Maak foto
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
