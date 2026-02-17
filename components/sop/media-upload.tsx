'use client';

import { useCallback, useRef, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import anime from 'animejs';
import {
    Upload,
    Camera,
    Image as ImageIcon,
    X,
    Film,
    Plus,
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';
import type { StepMedia } from '@/types';

/* ============================================
   Media Upload — Dropzone + Camera + Gallery
   ============================================ */

interface MediaUploadProps {
    media: StepMedia[];
    onChange: (media: StepMedia[]) => void;
    maxItems?: number;
    readOnly?: boolean;
}

export default function MediaUpload({
    media,
    onChange,
    maxItems = 4,
    readOnly = false,
}: MediaUploadProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);

    // ─── Dropzone ─────────────────────────────

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const remaining = maxItems - media.length;
            const filesToProcess = acceptedFiles.slice(0, remaining);

            const newMedia: StepMedia[] = filesToProcess.map((file) => ({
                id: generateId(),
                type: file.type.startsWith('video/') ? 'video' : 'image',
                url: URL.createObjectURL(file),
                caption: '',
            }));

            onChange([...media, ...newMedia]);
        },
        [media, onChange, maxItems]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
            'video/*': ['.mp4', '.mov', '.webm'],
        },
        disabled: readOnly || media.length >= maxItems,
        noClick: true,
        noKeyboard: true,
    });

    // ─── Handlers ─────────────────────────────

    const handleAddFromFile = () => {
        fileInputRef.current?.click();
    };

    const handleCameraCapture = () => {
        cameraInputRef.current?.click();
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;
        onDrop(Array.from(e.target.files));
        e.target.value = '';
    };

    const handleRemove = (id: string) => {
        const el = document.getElementById(`media-${id}`);
        if (el) {
            anime({
                targets: el,
                scale: [1, 0],
                opacity: [1, 0],
                duration: 200,
                easing: 'easeInQuad',
                complete: () => {
                    onChange(media.filter((m) => m.id !== id));
                },
            });
        } else {
            onChange(media.filter((m) => m.id !== id));
        }
    };

    const handleCaptionChange = (id: string, caption: string) => {
        onChange(media.map((m) => (m.id === id ? { ...m, caption } : m)));
    };

    // ─── Animate new items ────────────────────

    useEffect(() => {
        if (!gridRef.current) return;
        const items = gridRef.current.querySelectorAll('[data-new="true"]');
        if (items.length > 0) {
            anime({
                targets: items,
                scale: [0, 1],
                opacity: [0, 1],
                duration: 300,
                easing: 'spring(1, 120, 14, 0)',
                delay: anime.stagger(50),
            });
            items.forEach((el) => el.removeAttribute('data-new'));
        }
    }, [media.length]);

    // ─── Render ───────────────────────────────

    const canAdd = !readOnly && media.length < maxItems;

    return (
        <div className="space-y-3">
            <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                Media ({media.length}/{maxItems})
            </label>

            {/* Drop zone wrapper */}
            <div
                {...getRootProps()}
                className={cn(
                    'relative rounded-card transition-all duration-200',
                    isDragActive && 'ring-2 ring-coral ring-offset-2 ring-offset-cream',
                )}
            >
                <input {...getInputProps()} />

                {/* Hidden file inputs */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    onChange={handleFileInput}
                />
                <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={handleFileInput}
                />

                {/* Media grid */}
                <div ref={gridRef} className="grid grid-cols-2 gap-2">
                    {/* Existing media items */}
                    {media.map((item) => (
                        <div
                            key={item.id}
                            id={`media-${item.id}`}
                            className={cn(
                                'relative group aspect-[4/3] rounded-card overflow-hidden',
                                'bg-warm-50 border border-warm-100',
                            )}
                        >
                            {/* Thumbnail / preview */}
                            {item.type === 'image' ? (
                                <img
                                    src={item.url}
                                    alt={item.caption || 'Media'}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-charcoal/5">
                                    <Film className="w-8 h-8 text-warm-400" />
                                </div>
                            )}

                            {/* Video badge */}
                            {item.type === 'video' && (
                                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-pill bg-charcoal/70 text-white text-2xs font-medium">
                                    Video
                                </span>
                            )}

                            {/* Hover overlay */}
                            {!readOnly && (
                                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-150 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemove(item.id);
                                        }}
                                        className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                                        aria-label="Verwijderen"
                                    >
                                        <X className="w-4 h-4 text-charcoal" />
                                    </button>
                                </div>
                            )}

                            {/* Caption input */}
                            {!readOnly && (
                                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/60 to-transparent p-2 pt-6">
                                    <input
                                        type="text"
                                        value={item.caption || ''}
                                        onChange={(e) => handleCaptionChange(item.id, e.target.value)}
                                        placeholder="Bijschrift…"
                                        className="w-full text-2xs text-white placeholder:text-white/60 bg-transparent border-none outline-none"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                </div>
                            )}

                            {/* Read-only caption */}
                            {readOnly && item.caption && (
                                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/60 to-transparent p-2 pt-6">
                                    <p className="text-2xs text-white">{item.caption}</p>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Add placeholder cards */}
                    {canAdd && (
                        <div
                            className={cn(
                                'aspect-[4/3] rounded-card border-2 border-dashed',
                                'flex flex-col items-center justify-center gap-2',
                                'transition-colors duration-150',
                                isDragActive
                                    ? 'border-coral bg-coral/5'
                                    : 'border-warm-200 bg-warm-50/50 hover:border-warm-300 hover:bg-warm-50',
                            )}
                        >
                            {isDragActive ? (
                                <>
                                    <Upload className="w-6 h-6 text-coral" />
                                    <span className="text-xs text-coral font-medium">Loslaten</span>
                                </>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={handleAddFromFile}
                                        className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/80 transition-colors"
                                        aria-label="Bestand kiezen"
                                    >
                                        <ImageIcon className="w-5 h-5 text-warm-400" />
                                        <span className="text-2xs text-warm-500">Bestand</span>
                                    </button>

                                    <div className="w-px h-8 bg-warm-200" />

                                    <button
                                        onClick={handleCameraCapture}
                                        className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/80 transition-colors"
                                        aria-label="Camera"
                                    >
                                        <Camera className="w-5 h-5 text-warm-400" />
                                        <span className="text-2xs text-warm-500">Camera</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
