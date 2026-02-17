'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import anime from 'animejs';
import {
    X,
    Sparkles,
    Loader2,
    RefreshCw,
    Save,
    Eye,
    PenLine,
    ChevronDown,
    AlertCircle,
} from 'lucide-react';
import { cn, generateId, slugify } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import { useAIStore } from '@/hooks/use-ai';
import { useSOPStore } from '@/hooks/use-sop';
import { useToast } from '@/hooks/use-toast';
import { PROMPT_SUGGESTIONS } from '@/lib/ai-prompts';
import { categories } from '@/lib/mock-data';
import type { AIGenerationRequest, AIGenerationResult, SOP } from '@/types';
import { currentUser } from '@/lib/mock-data';

/* ============================================
   AI Generate Modal — 3-Step Progressive Flow
   ============================================ */

type ModalStep = 'input' | 'generating' | 'result' | 'error';

const DIFFICULTY_OPTIONS = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Gemiddeld' },
    { value: 'advanced', label: 'Gevorderd' },
] as const;

const LANGUAGE_OPTIONS = [
    { value: 'nl', label: 'NL' },
    { value: 'fr', label: 'FR' },
    { value: 'en', label: 'EN' },
] as const;

const TIPS = [
    'Goede SOPs verhogen efficiëntie met 40%',
    'Gebruik checklists om fouten te voorkomen',
    'Voeg fotos toe voor duidelijkere instructies',
    'Nieuwe medewerkers leren 3x sneller met SOPs',
    'Standaard procedures verminderen klachten met 60%',
];

export default function AIGenerateModal() {
    const { activeModal, closeModal } = useModal();
    const { isGenerating, generationProgress, generateSOP, reset } = useAIStore();
    const { addSOP } = useSOPStore();
    const { addToast } = useToast();

    // ─── State ────────────────────────────────
    const [step, setStep] = useState<ModalStep>('input');
    const [prompt, setPrompt] = useState('');
    const [categoryId, setCategoryId] = useState(categories[0].id);
    const [difficulty, setDifficulty] = useState<string>('beginner');
    const [language, setLanguage] = useState<string>('nl');
    const [result, setResult] = useState<AIGenerationResult | null>(null);
    const [editedTitle, setEditedTitle] = useState('');
    const [tipIndex, setTipIndex] = useState(0);

    const overlayRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const isOpen = activeModal === 'ai-generate';

    // ─── Tips carousel ────────────────────────
    useEffect(() => {
        if (step !== 'generating') return;
        const interval = setInterval(() => {
            setTipIndex((i) => (i + 1) % TIPS.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [step]);

    // ─── Open / close animations ──────────────
    useEffect(() => {
        if (isOpen) {
            setStep('input');
            setPrompt('');
            setResult(null);
            reset();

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
    }, [isOpen, reset]);

    const handleClose = useCallback(() => {
        if (isGenerating) return; // Don't close while generating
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
    }, [closeModal, isGenerating]);

    // ─── Generate ─────────────────────────────
    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        setStep('generating');

        const request: AIGenerationRequest = {
            prompt: prompt.trim(),
            category: categoryId,
            difficulty,
            includePhotos: true,
            language,
        };

        try {
            const genResult = await generateSOP(request);
            setResult(genResult);
            setEditedTitle(genResult.title);
            setStep('result');
        } catch {
            setStep('error');
        }
    };

    // ─── Save as draft ────────────────────────
    const handleSave = () => {
        if (!result) return;

        const selectedCategory = categories.find((c) => c.id === categoryId) ?? categories[0];

        const newSOP: SOP = {
            id: generateId(),
            slug: slugify(editedTitle || result.title),
            title: editedTitle || result.title,
            description: result.description,
            category: selectedCategory,
            tags: result.suggestedTags,
            steps: result.steps.map((s, i) => ({
                ...s,
                id: generateId(),
                order: i + 1,
                media: [],
            })),
            metadata: {
                equipment: result.suggestedEquipment,
                location: '',
                frequency: 'daily',
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: currentUser,
            version: 1,
            isPublished: false,
            language: language as 'nl' | 'fr' | 'en',
            estimatedDuration: result.steps.reduce((t, s) => t + (s.duration || 5), 0),
            difficulty: difficulty as 'beginner' | 'intermediate' | 'advanced',
        };

        addSOP(newSOP);
        addToast({ type: 'success', title: 'SOP opgeslagen als concept', message: newSOP.title });
        handleClose();
    };

    // ─── Retry / regenerate ───────────────────
    const handleRetry = () => {
        setStep('input');
        setResult(null);
        reset();
    };

    // ─── Render ───────────────────────────────
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm will-change-opacity"
                onClick={handleClose}
            />

            {/* Panel */}
            <div
                ref={panelRef}
                className={cn(
                    'relative w-full sm:max-w-lg max-h-[92vh] overflow-hidden',
                    'bg-white rounded-t-modal sm:rounded-modal shadow-modal',
                    'flex flex-col will-change-transform',
                )}
            >
                {/* ─── Header ────────────────────── */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-warm-100">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-coral/10 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-coral" />
                        </div>
                        <h2 className="text-lg font-bold text-charcoal">
                            Nieuwe Procedure Genereren
                        </h2>
                    </div>
                    <button
                        onClick={handleClose}
                        disabled={isGenerating}
                        className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center',
                            'hover:bg-warm-50 active:bg-warm-100 transition-colors',
                            isGenerating && 'opacity-40 cursor-not-allowed',
                        )}
                        aria-label="Sluiten"
                    >
                        <X className="w-5 h-5 text-warm-500" />
                    </button>
                </div>

                {/* ─── Content ───────────────────── */}
                <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-5">
                    {/* ═══ STEP 1: INPUT ═══════════════ */}
                    {step === 'input' && (
                        <div className="space-y-5">
                            {/* Prompt textarea */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-charcoal">
                                    Beschrijf wat je nodig hebt
                                </label>
                                <div className="relative">
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
                                        placeholder="Bijv: Opening procedure voor Italiaans restaurant, 40 zitplaatsen, focus op koffie en wijn service"
                                        rows={4}
                                        className={cn(
                                            'w-full px-4 py-3 rounded-card border border-warm-200',
                                            'text-sm text-charcoal placeholder:text-warm-400',
                                            'bg-warm-50/30 resize-none',
                                            'focus:outline-none focus:ring-2 focus:ring-coral/30 focus:border-coral/50',
                                            'transition-all duration-150',
                                        )}
                                        autoFocus
                                    />
                                    <span className="absolute bottom-2 right-3 text-2xs text-warm-400 tabular-nums">
                                        {prompt.length}/500
                                    </span>
                                </div>
                            </div>

                            {/* Suggestion chips */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                    Suggesties
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {PROMPT_SUGGESTIONS.map((suggestion) => (
                                        <button
                                            key={suggestion}
                                            onClick={() => setPrompt(suggestion)}
                                            className={cn(
                                                'px-3 py-1.5 rounded-pill text-xs font-medium',
                                                'border border-warm-200 bg-white',
                                                'hover:border-coral hover:text-coral hover:bg-coral/5',
                                                'transition-all duration-150 active-scale',
                                                prompt === suggestion && 'border-coral text-coral bg-coral/5',
                                            )}
                                        >
                                            {suggestion}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Options row */}
                            <div className="grid grid-cols-3 gap-3">
                                {/* Category */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                        Categorie
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={categoryId}
                                            onChange={(e) => setCategoryId(e.target.value)}
                                            className={cn(
                                                'w-full px-3 py-2 rounded-card border border-warm-200',
                                                'text-sm text-charcoal bg-white appearance-none',
                                                'focus:outline-none focus:ring-2 focus:ring-coral/30',
                                                'cursor-pointer',
                                            )}
                                        >
                                            {categories.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400 pointer-events-none" />
                                    </div>
                                </div>

                                {/* Difficulty */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                        Niveau
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={difficulty}
                                            onChange={(e) => setDifficulty(e.target.value)}
                                            className={cn(
                                                'w-full px-3 py-2 rounded-card border border-warm-200',
                                                'text-sm text-charcoal bg-white appearance-none',
                                                'focus:outline-none focus:ring-2 focus:ring-coral/30',
                                                'cursor-pointer',
                                            )}
                                        >
                                            {DIFFICULTY_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400 pointer-events-none" />
                                    </div>
                                </div>

                                {/* Language toggle */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                        Taal
                                    </label>
                                    <div className="flex rounded-card border border-warm-200 overflow-hidden">
                                        {LANGUAGE_OPTIONS.map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() => setLanguage(opt.value)}
                                                className={cn(
                                                    'flex-1 py-2 text-xs font-semibold transition-all duration-150',
                                                    language === opt.value
                                                        ? 'bg-coral text-white'
                                                        : 'bg-white text-warm-500 hover:bg-warm-50',
                                                )}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ═══ STEP 2: GENERATING ══════════ */}
                    {step === 'generating' && (
                        <div className="flex flex-col items-center justify-center py-12 space-y-6">
                            {/* Spinner */}
                            <div className="relative w-16 h-16">
                                <Loader2 className="w-16 h-16 text-coral animate-spin" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-coral" />
                                </div>
                            </div>

                            <div className="text-center space-y-2">
                                <p className="text-base font-semibold text-charcoal">
                                    AI is je procedure aan het samenstellen…
                                </p>
                                <p className="text-sm text-warm-500">
                                    Dit duurt enkele seconden
                                </p>
                            </div>

                            {/* Progress bar */}
                            <div className="w-full max-w-xs space-y-2">
                                <div className="h-2 rounded-full bg-warm-100 overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-coral to-coral-400 transition-all duration-300 ease-out"
                                        style={{ width: `${generationProgress}%` }}
                                    />
                                </div>
                                <p className="text-center text-xs text-warm-400 tabular-nums">
                                    {generationProgress}%
                                </p>
                            </div>

                            {/* Tips carousel */}
                            <div className="w-full max-w-xs text-center px-4 py-3 rounded-card bg-coral/5 border border-coral/10">
                                <p className="text-xs text-warm-500 mb-1">💡 Wist je dat?</p>
                                <p className="text-sm text-charcoal font-medium">{TIPS[tipIndex]}</p>
                            </div>
                        </div>
                    )}

                    {/* ═══ STEP 3: RESULT ══════════════ */}
                    {step === 'result' && result && (
                        <div className="space-y-5">
                            {/* Generated title (editable) */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                    Titel
                                </label>
                                <input
                                    type="text"
                                    value={editedTitle}
                                    onChange={(e) => setEditedTitle(e.target.value)}
                                    className={cn(
                                        'w-full px-4 py-2.5 rounded-card border border-warm-200',
                                        'text-lg font-bold text-charcoal bg-warm-50/30',
                                        'focus:outline-none focus:ring-2 focus:ring-coral/30 focus:border-coral/50',
                                    )}
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                    Beschrijving
                                </label>
                                <p className="text-sm text-warm-600 leading-relaxed px-1">
                                    {result.description}
                                </p>
                            </div>

                            {/* Stats row */}
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 rounded-pill bg-coral/10 text-coral text-xs font-semibold">
                                    {result.steps.length} stappen
                                </span>
                                <span className="px-3 py-1 rounded-pill bg-warm-100 text-warm-600 text-xs font-medium">
                                    {result.suggestedTags.join(', ')}
                                </span>
                            </div>

                            {/* Steps preview */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                    Gegenereerde stappen
                                </label>
                                <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                                    {result.steps.map((s, i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-2.5 px-3 py-2 rounded-card bg-warm-50/50 border border-warm-100"
                                        >
                                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-coral/10 text-coral text-2xs font-bold flex items-center justify-center mt-0.5">
                                                {i + 1}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-charcoal">
                                                    {s.title}
                                                </p>
                                                <p className="text-xs text-warm-500 mt-0.5 line-clamp-2">
                                                    {s.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Equipment */}
                            {result.suggestedEquipment.length > 0 && (
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-warm-500 uppercase tracking-wider">
                                        Benodigdheden
                                    </label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.suggestedEquipment.map((eq) => (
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
                        </div>
                    )}

                    {/* ═══ ERROR STATE ══════════════════ */}
                    {step === 'error' && (
                        <div className="flex flex-col items-center justify-center py-12 space-y-5">
                            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
                                <AlertCircle className="w-7 h-7 text-red-500" />
                            </div>
                            <div className="text-center space-y-1">
                                <p className="text-base font-semibold text-charcoal">
                                    Er ging iets mis
                                </p>
                                <p className="text-sm text-warm-500">
                                    De procedure kon niet worden gegenereerd. Probeer het opnieuw.
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleRetry}
                                    className={cn(
                                        'flex items-center gap-2 px-4 py-2.5 rounded-pill',
                                        'bg-coral text-white text-sm font-medium',
                                        'hover:bg-coral-600 transition-colors active-scale',
                                    )}
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Opnieuw proberen
                                </button>
                                <button
                                    onClick={handleClose}
                                    className={cn(
                                        'px-4 py-2.5 rounded-pill text-sm font-medium',
                                        'text-warm-600 hover:bg-warm-50 transition-colors',
                                    )}
                                >
                                    Handmatig maken
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* ─── Footer actions ────────────── */}
                {step === 'input' && (
                    <div className="flex-shrink-0 px-5 py-4 border-t border-warm-100 bg-cream/30">
                        <button
                            onClick={handleGenerate}
                            disabled={!prompt.trim()}
                            className={cn(
                                'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-card',
                                'text-base font-semibold transition-all duration-200',
                                prompt.trim()
                                    ? 'bg-coral text-white hover:bg-coral-600 shadow-card active-scale'
                                    : 'bg-warm-100 text-warm-400 cursor-not-allowed',
                            )}
                        >
                            <Sparkles className="w-5 h-5" />
                            Genereer Procedure
                        </button>
                    </div>
                )}

                {step === 'result' && (
                    <div className="flex-shrink-0 px-5 py-4 border-t border-warm-100 bg-cream/30">
                        <div className="flex items-center gap-2.5">
                            <button
                                onClick={handleRetry}
                                className={cn(
                                    'flex items-center gap-1.5 px-3 py-2.5 rounded-card',
                                    'text-sm font-medium text-warm-600',
                                    'border border-warm-200 hover:bg-warm-50',
                                    'transition-colors active-scale',
                                )}
                            >
                                <RefreshCw className="w-4 h-4" />
                                Opnieuw
                            </button>
                            <button
                                onClick={handleSave}
                                className={cn(
                                    'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-card',
                                    'bg-coral text-white text-sm font-semibold',
                                    'hover:bg-coral-600 transition-colors active-scale shadow-card',
                                )}
                            >
                                <Save className="w-4 h-4" />
                                Opslaan als concept
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
