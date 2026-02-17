'use client';

import { useRef, useEffect } from 'react';
import anime from 'animejs';
import {
    AlertTriangle,
    Lightbulb,
    Clock,
    Camera,
    PenLine,
    Plus,
    X,
    GripVertical,
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';
import MediaUpload from '@/components/sop/media-upload';
import type { SOPStep, StepMedia } from '@/types';

/* ============================================
   Step Editor — Individual step editing form
   ============================================ */

interface StepEditorProps {
    step: SOPStep;
    stepNumber: number;
    onChange: (step: SOPStep) => void;
    readOnly?: boolean;
}

export default function StepEditor({
    step,
    stepNumber,
    onChange,
    readOnly = false,
}: StepEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Animate entry
    useEffect(() => {
        if (!containerRef.current) return;
        anime({
            targets: containerRef.current,
            opacity: [0, 1],
            translateX: [30, 0],
            duration: 200,
            easing: 'easeOutQuad',
        });
    }, [step.id]);

    // ─── Field updaters ───────────────────────

    const update = (fields: Partial<SOPStep>) => {
        onChange({ ...step, ...fields });
    };

    const updateMedia = (media: StepMedia[]) => {
        update({ media });
    };

    // ─── Checklist management ─────────────────

    const addChecklistItem = () => {
        const items = step.checklist ? [...step.checklist, ''] : [''];
        update({ checklist: items });
    };

    const updateChecklistItem = (index: number, value: string) => {
        if (!step.checklist) return;
        const items = [...step.checklist];
        items[index] = value;
        update({ checklist: items });
    };

    const removeChecklistItem = (index: number) => {
        if (!step.checklist) return;
        const items = step.checklist.filter((_, i) => i !== index);
        update({ checklist: items.length > 0 ? items : undefined });
    };

    // ─── Render ───────────────────────────────

    return (
        <div ref={containerRef} className="space-y-5">
            {/* Step number badge */}
            <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-coral/10 text-coral text-sm font-bold">
                    {stepNumber}
                </span>
                <div className="flex-1 h-px bg-warm-100" />
            </div>

            {/* ─── Title ─────────────────────────── */}
            <div>
                <input
                    type="text"
                    value={step.title}
                    onChange={(e) => update({ title: e.target.value })}
                    placeholder="Stap titel…"
                    readOnly={readOnly}
                    className={cn(
                        'w-full text-xl font-bold text-charcoal',
                        'bg-transparent border-none outline-none',
                        'placeholder:text-warm-300',
                        readOnly && 'cursor-default',
                    )}
                />
            </div>

            {/* ─── Description ───────────────────── */}
            <div>
                <textarea
                    value={step.description}
                    onChange={(e) => update({ description: e.target.value })}
                    placeholder="Beschrijf deze stap in detail…"
                    readOnly={readOnly}
                    rows={3}
                    className={cn(
                        'w-full text-[15px] leading-relaxed text-charcoal-700',
                        'bg-transparent border-none outline-none resize-none',
                        'placeholder:text-warm-300',
                        readOnly && 'cursor-default',
                    )}
                />
            </div>

            {/* ─── Media gallery ─────────────────── */}
            <MediaUpload
                media={step.media}
                onChange={updateMedia}
                readOnly={readOnly}
            />

            {/* ─── Checklist builder ─────────────── */}
            <div className="space-y-2">
                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider flex items-center gap-1.5">
                    <GripVertical className="w-3.5 h-3.5" />
                    Checklist
                </label>

                {step.checklist?.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-warm-300 flex-shrink-0" />
                        <input
                            type="text"
                            value={item}
                            onChange={(e) => updateChecklistItem(index, e.target.value)}
                            placeholder={`Checkpunt ${index + 1}…`}
                            readOnly={readOnly}
                            className={cn(
                                'flex-1 text-sm text-charcoal bg-transparent border-none outline-none',
                                'placeholder:text-warm-300',
                                readOnly && 'cursor-default',
                            )}
                        />
                        {!readOnly && (
                            <button
                                onClick={() => removeChecklistItem(index)}
                                className="p-1 rounded-full hover:bg-warm-100 text-warm-400 hover:text-warm-600 transition-colors"
                                aria-label="Checkpunt verwijderen"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                ))}

                {!readOnly && (
                    <button
                        onClick={addChecklistItem}
                        className="flex items-center gap-1.5 text-sm text-coral hover:text-coral-600 font-medium transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Checkpunt toevoegen
                    </button>
                )}
            </div>

            {/* ─── Warning ───────────────────────── */}
            <div className="space-y-1.5">
                <label className="text-xs font-medium text-red-500 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Waarschuwing
                </label>
                <div
                    className={cn(
                        'rounded-card border px-3 py-2.5',
                        step.warning
                            ? 'border-red-200 bg-red-50/50'
                            : 'border-warm-100 bg-warm-50/30',
                    )}
                >
                    <textarea
                        value={step.warning || ''}
                        onChange={(e) => update({ warning: e.target.value || undefined })}
                        placeholder="Optionele veiligheidswaarschuwing…"
                        readOnly={readOnly}
                        rows={2}
                        className={cn(
                            'w-full text-sm bg-transparent border-none outline-none resize-none',
                            step.warning ? 'text-red-700' : 'text-warm-400',
                            'placeholder:text-warm-300',
                            readOnly && 'cursor-default',
                        )}
                    />
                </div>
            </div>

            {/* ─── Tip ───────────────────────────── */}
            <div className="space-y-1.5">
                <label className="text-xs font-medium text-coral uppercase tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Pro tip
                </label>
                <div
                    className={cn(
                        'rounded-card border px-3 py-2.5',
                        step.tip
                            ? 'border-coral/20 bg-coral/5'
                            : 'border-warm-100 bg-warm-50/30',
                    )}
                >
                    <textarea
                        value={step.tip || ''}
                        onChange={(e) => update({ tip: e.target.value || undefined })}
                        placeholder="Optionele tip voor ervaren medewerkers…"
                        readOnly={readOnly}
                        rows={2}
                        className={cn(
                            'w-full text-sm bg-transparent border-none outline-none resize-none',
                            step.tip ? 'text-coral-700' : 'text-warm-400',
                            'placeholder:text-warm-300',
                            readOnly && 'cursor-default',
                        )}
                    />
                </div>
            </div>

            {/* ─── Duration slider ───────────────── */}
            <div className="space-y-2">
                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Geschatte duur
                    {step.duration && (
                        <span className="text-charcoal font-semibold normal-case tracking-normal">
                            — {step.duration} min
                        </span>
                    )}
                </label>
                {!readOnly ? (
                    <input
                        type="range"
                        min={1}
                        max={60}
                        value={step.duration || 5}
                        onChange={(e) => update({ duration: parseInt(e.target.value) })}
                        className={cn(
                            'w-full h-1.5 rounded-full appearance-none cursor-pointer',
                            'bg-warm-100',
                            '[&::-webkit-slider-thumb]:appearance-none',
                            '[&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4',
                            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-coral',
                            '[&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer',
                        )}
                    />
                ) : (
                    step.duration && (
                        <p className="text-sm text-charcoal">{step.duration} minuten</p>
                    )
                )}
            </div>

            {/* ─── Toggles ───────────────────────── */}
            <div className="flex items-center gap-6">
                {/* Requires Photo */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <div className="relative">
                        <input
                            type="checkbox"
                            checked={step.requiresPhoto}
                            onChange={(e) => update({ requiresPhoto: e.target.checked })}
                            disabled={readOnly}
                            className="sr-only peer"
                        />
                        <div
                            className={cn(
                                'w-9 h-5 rounded-full transition-colors duration-200',
                                'peer-checked:bg-coral bg-warm-200',
                                readOnly && 'opacity-60',
                            )}
                        />
                        <div
                            className={cn(
                                'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm',
                                'transition-transform duration-200',
                                'peer-checked:translate-x-4',
                            )}
                        />
                    </div>
                    <Camera className="w-4 h-4 text-warm-500" />
                    <span className="text-sm text-charcoal">Foto vereist</span>
                </label>

                {/* Requires Signature */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <div className="relative">
                        <input
                            type="checkbox"
                            checked={step.requiresSignature}
                            onChange={(e) => update({ requiresSignature: e.target.checked })}
                            disabled={readOnly}
                            className="sr-only peer"
                        />
                        <div
                            className={cn(
                                'w-9 h-5 rounded-full transition-colors duration-200',
                                'peer-checked:bg-coral bg-warm-200',
                                readOnly && 'opacity-60',
                            )}
                        />
                        <div
                            className={cn(
                                'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm',
                                'transition-transform duration-200',
                                'peer-checked:translate-x-4',
                            )}
                        />
                    </div>
                    <PenLine className="w-4 h-4 text-warm-500" />
                    <span className="text-sm text-charcoal">Handtekening</span>
                </label>
            </div>
        </div>
    );
}
