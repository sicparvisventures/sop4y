'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent,
    DragOverlay,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import anime from 'animejs';
import {
    GripVertical,
    Plus,
    Trash2,
    Eye,
    Save,
    Globe,
    Image as ImageIcon,
    AlertTriangle,
    Lightbulb,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { cn, generateId, reorderArray } from '@/lib/utils';
import StepEditor from '@/components/sop/step-editor';
import type { SOP, SOPStep } from '@/types';

/* ============================================
   Visual Builder — SOP Editor with Drag & Drop
   ============================================ */

interface VisualBuilderProps {
    sop: SOP;
    onSave: (sop: SOP) => void;
    readOnly?: boolean;
}

// ─── Sortable Step Thumbnail ────────────────

interface SortableStepThumbProps {
    step: SOPStep;
    index: number;
    isActive: boolean;
    onClick: () => void;
    readOnly: boolean;
}

function SortableStepThumb({
    step,
    index,
    isActive,
    onClick,
    readOnly,
}: SortableStepThumbProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: step.id, disabled: readOnly });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const hasMedia = step.media.length > 0;
    const hasWarning = !!step.warning;
    const hasTip = !!step.tip;

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                'group flex items-center gap-2 px-2 py-2 rounded-card cursor-pointer',
                'transition-all duration-150',
                isActive
                    ? 'bg-coral/10 border border-coral/20 shadow-soft'
                    : 'bg-white border border-warm-100 hover:border-warm-200 hover:shadow-soft',
                isDragging && 'opacity-50 scale-[1.02] shadow-card z-10',
            )}
            onClick={onClick}
            role="button"
            tabIndex={0}
            aria-label={`Stap ${index + 1}: ${step.title || 'Naamloos'}`}
            aria-current={isActive ? 'step' : undefined}
        >
            {/* Drag handle */}
            {!readOnly && (
                <button
                    className="flex-shrink-0 p-0.5 rounded cursor-grab active:cursor-grabbing text-warm-300 hover:text-warm-500 touch-none"
                    {...attributes}
                    {...listeners}
                    aria-label="Versleep stap"
                >
                    <GripVertical className="w-4 h-4" />
                </button>
            )}

            {/* Step number */}
            <span
                className={cn(
                    'flex-shrink-0 flex items-center justify-center',
                    'w-6 h-6 rounded-full text-2xs font-bold',
                    isActive ? 'bg-coral text-white' : 'bg-warm-100 text-warm-600',
                )}
            >
                {index + 1}
            </span>

            {/* Step info */}
            <div className="flex-1 min-w-0">
                <p
                    className={cn(
                        'text-xs font-medium truncate',
                        isActive ? 'text-coral' : 'text-charcoal',
                    )}
                >
                    {step.title || 'Naamloos'}
                </p>

                {/* Indicators */}
                <div className="flex items-center gap-1 mt-0.5">
                    {hasMedia && <ImageIcon className="w-3 h-3 text-warm-400" />}
                    {hasWarning && <AlertTriangle className="w-3 h-3 text-red-400" />}
                    {hasTip && <Lightbulb className="w-3 h-3 text-coral-400" />}
                    {step.checklist && step.checklist.length > 0 && (
                        <span className="text-2xs text-warm-400">
                            ✓{step.checklist.length}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

// ─── Step Overlay (during drag) ─────────────

function StepDragOverlay({ step, index }: { step: SOPStep; index: number }) {
    return (
        <div
            className={cn(
                'flex items-center gap-2 px-2 py-2 rounded-card',
                'bg-white border border-coral/30 shadow-card',
                'scale-[1.02] opacity-90',
            )}
        >
            <GripVertical className="w-4 h-4 text-warm-300 flex-shrink-0" />
            <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-coral text-white text-2xs font-bold">
                {index + 1}
            </span>
            <p className="text-xs font-medium text-charcoal truncate">
                {step.title || 'Naamloos'}
            </p>
        </div>
    );
}

// ─── Main Visual Builder ────────────────────

export default function VisualBuilder({
    sop: initialSOP,
    onSave,
    readOnly = false,
}: VisualBuilderProps) {
    const [sop, setSOP] = useState<SOP>(initialSOP);
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const [dragActiveId, setDragActiveId] = useState<string | null>(null);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const mainRef = useRef<HTMLDivElement>(null);

    const activeStep = sop.steps[activeStepIndex] ?? null;

    // dnd-kit sensors
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    // ─── SOP update helpers ───────────────────

    const updateSOP = useCallback(
        (updates: Partial<SOP>) => {
            setSOP((prev) => ({ ...prev, ...updates }));
            setHasChanges(true);
        },
        []
    );

    const updateStep = useCallback(
        (updatedStep: SOPStep) => {
            setSOP((prev) => ({
                ...prev,
                steps: prev.steps.map((s) => (s.id === updatedStep.id ? updatedStep : s)),
            }));
            setHasChanges(true);
        },
        []
    );

    // ─── Step management ──────────────────────

    const addStep = () => {
        const newStep: SOPStep = {
            id: generateId(),
            order: sop.steps.length + 1,
            title: '',
            description: '',
            media: [],
            requiresPhoto: false,
            requiresSignature: false,
        };

        const newSteps = [...sop.steps, newStep];
        updateSOP({ steps: newSteps });
        setActiveStepIndex(newSteps.length - 1);

        // Animate new step entry
        requestAnimationFrame(() => {
            const sidebar = document.querySelector('[data-sidebar]');
            const lastItem = sidebar?.lastElementChild;
            if (lastItem) {
                anime({
                    targets: lastItem,
                    scale: [0, 1],
                    translateY: [20, 0],
                    opacity: [0, 1],
                    duration: 300,
                    easing: 'spring(1, 120, 14, 0)',
                });
            }
        });
    };

    const deleteStep = (stepId: string) => {
        const el = document.getElementById(`step-thumb-${stepId}`);
        const deletion = () => {
            const newSteps = sop.steps
                .filter((s) => s.id !== stepId)
                .map((s, i) => ({ ...s, order: i + 1 }));

            updateSOP({ steps: newSteps });

            // Adjust active index
            if (activeStepIndex >= newSteps.length) {
                setActiveStepIndex(Math.max(0, newSteps.length - 1));
            }
        };

        if (el) {
            anime({
                targets: el,
                scale: [1, 0],
                opacity: [1, 0],
                duration: 200,
                easing: 'easeInQuad',
                complete: deletion,
            });
        } else {
            deletion();
        }
    };

    // ─── Drag & Drop ──────────────────────────

    const handleDragStart = (event: DragStartEvent) => {
        setDragActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setDragActiveId(null);
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const oldIndex = sop.steps.findIndex((s) => s.id === active.id);
        const newIndex = sop.steps.findIndex((s) => s.id === over.id);

        if (oldIndex === -1 || newIndex === -1) return;

        const reordered = reorderArray(sop.steps, oldIndex, newIndex).map(
            (s, i) => ({ ...s, order: i + 1 })
        );

        updateSOP({ steps: reordered });

        // Keep active step following the item
        if (activeStepIndex === oldIndex) {
            setActiveStepIndex(newIndex);
        } else if (activeStepIndex >= Math.min(oldIndex, newIndex) && activeStepIndex <= Math.max(oldIndex, newIndex)) {
            setActiveStepIndex(
                activeStepIndex + (oldIndex > newIndex ? 1 : -1)
            );
        }
    };

    // ─── Save ─────────────────────────────────

    const handleSave = () => {
        onSave({
            ...sop,
            updatedAt: new Date().toISOString(),
            version: sop.version + 1,
        });
        setHasChanges(false);
    };

    const handlePublish = () => {
        onSave({
            ...sop,
            isPublished: true,
            updatedAt: new Date().toISOString(),
            version: sop.version + 1,
        });
        setHasChanges(false);
    };

    // ─── Drag overlay step ────────────────────

    const draggedStep = dragActiveId
        ? sop.steps.find((s) => s.id === dragActiveId)
        : null;
    const draggedIndex = dragActiveId
        ? sop.steps.findIndex((s) => s.id === dragActiveId)
        : -1;

    // ─── Render ───────────────────────────────

    return (
        <div className="flex flex-col h-full min-h-0">
            {/* ─── Header ──────────────────────── */}
            <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-warm-100 bg-white">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                    {/* Editable title */}
                    <input
                        type="text"
                        value={sop.title}
                        onChange={(e) => updateSOP({ title: e.target.value })}
                        readOnly={readOnly}
                        placeholder="SOP titel…"
                        className={cn(
                            'text-lg font-bold text-charcoal bg-transparent border-none outline-none flex-1 min-w-0',
                            'placeholder:text-warm-300',
                            readOnly && 'cursor-default',
                        )}
                    />

                    {/* Category badge */}
                    <span
                        className="flex-shrink-0 px-2.5 py-1 rounded-pill text-2xs font-semibold text-white"
                        style={{ backgroundColor: sop.category.color }}
                    >
                        {sop.category.name}
                    </span>
                </div>

                {/* Actions */}
                {!readOnly && (
                    <div className="flex items-center gap-2 ml-3">
                        <button
                            onClick={handleSave}
                            disabled={!hasChanges}
                            className={cn(
                                'flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-sm font-medium',
                                'transition-all duration-150',
                                hasChanges
                                    ? 'bg-charcoal text-white hover:bg-charcoal-800 active-scale'
                                    : 'bg-warm-100 text-warm-400 cursor-not-allowed',
                            )}
                        >
                            <Save className="w-3.5 h-3.5" />
                            Opslaan
                        </button>
                        <button
                            onClick={handlePublish}
                            className={cn(
                                'flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-sm font-medium',
                                'bg-coral text-white hover:bg-coral-600',
                                'transition-colors duration-150 active-scale',
                            )}
                        >
                            <Globe className="w-3.5 h-3.5" />
                            Publiceren
                        </button>
                    </div>
                )}
            </div>

            {/* ─── Body (sidebar + editor) ─────── */}
            <div className="flex flex-1 min-h-0">
                {/* ── Sidebar: Step list ─────────── */}
                <div
                    className={cn(
                        'flex-shrink-0 border-r border-warm-100 bg-cream/50 overflow-y-auto no-scrollbar',
                        'transition-all duration-200',
                        sidebarCollapsed ? 'w-12' : 'w-64',
                    )}
                >
                    {/* Collapse toggle */}
                    <button
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className="w-full flex items-center justify-center py-2 text-warm-400 hover:text-warm-600 transition-colors"
                        aria-label={sidebarCollapsed ? 'Zijbalk openen' : 'Zijbalk sluiten'}
                    >
                        {sidebarCollapsed ? (
                            <ChevronRight className="w-4 h-4" />
                        ) : (
                            <ChevronLeft className="w-4 h-4" />
                        )}
                    </button>

                    {!sidebarCollapsed && (
                        <div className="px-2 pb-4 space-y-1.5" data-sidebar>
                            <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragStart={handleDragStart}
                                onDragEnd={handleDragEnd}
                            >
                                <SortableContext
                                    items={sop.steps.map((s) => s.id)}
                                    strategy={verticalListSortingStrategy}
                                >
                                    {sop.steps.map((step, index) => (
                                        <div key={step.id} id={`step-thumb-${step.id}`}>
                                            <SortableStepThumb
                                                step={step}
                                                index={index}
                                                isActive={activeStepIndex === index}
                                                onClick={() => setActiveStepIndex(index)}
                                                readOnly={readOnly}
                                            />
                                        </div>
                                    ))}
                                </SortableContext>

                                <DragOverlay>
                                    {draggedStep ? (
                                        <StepDragOverlay step={draggedStep} index={draggedIndex} />
                                    ) : null}
                                </DragOverlay>
                            </DndContext>

                            {/* Add step button */}
                            {!readOnly && (
                                <button
                                    onClick={addStep}
                                    className={cn(
                                        'w-full flex items-center justify-center gap-1.5',
                                        'px-2 py-2.5 rounded-card border-2 border-dashed border-warm-200',
                                        'text-sm font-medium text-warm-400',
                                        'hover:border-coral hover:text-coral hover:bg-coral/5',
                                        'transition-all duration-150 active-scale',
                                    )}
                                >
                                    <Plus className="w-4 h-4" />
                                    Stap toevoegen
                                </button>
                            )}
                        </div>
                    )}

                    {/* Collapsed: step numbers only */}
                    {sidebarCollapsed && (
                        <div className="flex flex-col items-center gap-1 px-1 pb-4">
                            {sop.steps.map((step, index) => (
                                <button
                                    key={step.id}
                                    onClick={() => setActiveStepIndex(index)}
                                    className={cn(
                                        'w-8 h-8 rounded-full flex items-center justify-center',
                                        'text-2xs font-bold transition-all duration-150',
                                        activeStepIndex === index
                                            ? 'bg-coral text-white'
                                            : 'bg-warm-100 text-warm-500 hover:bg-warm-200',
                                    )}
                                >
                                    {index + 1}
                                </button>
                            ))}
                            {!readOnly && (
                                <button
                                    onClick={addStep}
                                    className="w-8 h-8 rounded-full flex items-center justify-center bg-warm-50 text-warm-400 hover:text-coral hover:bg-coral/10 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* ── Main: Step editor ──────────── */}
                <div ref={mainRef} className="flex-1 overflow-y-auto no-scrollbar">
                    {activeStep ? (
                        <div className="max-w-2xl mx-auto px-6 py-6">
                            {/* Step toolbar */}
                            {!readOnly && (
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-xs font-medium text-warm-400 uppercase tracking-wider">
                                        Stap {activeStepIndex + 1} van {sop.steps.length}
                                    </span>
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => deleteStep(activeStep.id)}
                                            disabled={sop.steps.length <= 1}
                                            className={cn(
                                                'flex items-center gap-1 px-2.5 py-1 rounded-pill text-xs font-medium',
                                                'transition-colors duration-150',
                                                sop.steps.length > 1
                                                    ? 'text-red-500 hover:bg-red-50 active-scale'
                                                    : 'text-warm-300 cursor-not-allowed',
                                            )}
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                            Verwijder
                                        </button>
                                    </div>
                                </div>
                            )}

                            <StepEditor
                                key={activeStep.id}
                                step={activeStep}
                                stepNumber={activeStepIndex + 1}
                                onChange={updateStep}
                                readOnly={readOnly}
                            />

                            {/* Step navigation */}
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-warm-100">
                                <button
                                    onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                                    disabled={activeStepIndex === 0}
                                    className={cn(
                                        'flex items-center gap-1.5 px-3 py-2 rounded-card text-sm font-medium',
                                        'transition-colors duration-150',
                                        activeStepIndex > 0
                                            ? 'text-charcoal hover:bg-warm-50 active-scale'
                                            : 'text-warm-300 cursor-not-allowed',
                                    )}
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Vorige
                                </button>

                                <span className="text-xs text-warm-400 tabular-nums">
                                    {activeStepIndex + 1} / {sop.steps.length}
                                </span>

                                <button
                                    onClick={() =>
                                        setActiveStepIndex((i) =>
                                            Math.min(sop.steps.length - 1, i + 1)
                                        )
                                    }
                                    disabled={activeStepIndex >= sop.steps.length - 1}
                                    className={cn(
                                        'flex items-center gap-1.5 px-3 py-2 rounded-card text-sm font-medium',
                                        'transition-colors duration-150',
                                        activeStepIndex < sop.steps.length - 1
                                            ? 'text-charcoal hover:bg-warm-50 active-scale'
                                            : 'text-warm-300 cursor-not-allowed',
                                    )}
                                >
                                    Volgende
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* Empty state */
                        <div className="flex flex-col items-center justify-center h-full text-center px-6">
                            <div className="w-16 h-16 rounded-full bg-warm-50 flex items-center justify-center mb-4">
                                <Plus className="w-8 h-8 text-warm-300" />
                            </div>
                            <h3 className="text-lg font-semibold text-charcoal mb-1">
                                Geen stappen
                            </h3>
                            <p className="text-sm text-warm-500 mb-4">
                                Voeg je eerste stap toe om te beginnen
                            </p>
                            {!readOnly && (
                                <button
                                    onClick={addStep}
                                    className={cn(
                                        'flex items-center gap-2 px-4 py-2.5 rounded-pill',
                                        'bg-coral text-white text-sm font-medium',
                                        'hover:bg-coral-600 transition-colors active-scale',
                                    )}
                                >
                                    <Plus className="w-4 h-4" />
                                    Eerste stap toevoegen
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
