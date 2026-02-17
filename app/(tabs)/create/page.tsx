'use client';

import { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import {
    Sparkles,
    PenLine,
    Layout,
    FileText,
    ArrowRight,
    Plus,
    ChevronRight,
    Check,
    X,
    BookOpen,
    Users,
    Layers,
    ListChecks
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useSOPStore } from '@/hooks/use-sop';
import { generateId } from '@/lib/utils';
import { currentUser, categories } from '@/lib/mock-data';

/* ============================================
   Enterprise SOP Wizard — Airbnb-Style
   Step-by-step procedure creation
   ============================================ */

const STEPS = [
    { id: 'start', title: 'Start', icon: Sparkles },
    { id: 'roles', title: 'Rollen', icon: Users },
    { id: 'structure', title: 'Structuur', icon: Layers },
    { id: 'content', title: 'Inhoud', icon: ListChecks },
];

export default function CreatePage() {
    const [step, setStep] = useState(0);
    const [isWizardActive, setIsWizardActive] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const { addSOP } = useSOPStore();

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        roles: [] as string[],
        chapters: [] as { id: string; title: string; steps: any[] }[],
    });

    const updateFormData = (updates: Partial<typeof formData>) => {
        setFormData(prev => ({ ...prev, ...updates }));
    };

    // Entry animation for non-wizard state
    useEffect(() => {
        if (!isWizardActive && containerRef.current) {
            anime({
                targets: containerRef.current.children,
                translateY: [20, 0],
                opacity: [0, 1],
                delay: anime.stagger(100),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }
    }, [isWizardActive]);

    const handleStartWizard = () => {
        setIsWizardActive(true);
        setStep(0);
    };

    const handleFinish = () => {
        const newSop: any = {
            id: generateId(),
            slug: formData.title.toLowerCase().replace(/\s+/g, '-'),
            title: formData.title,
            description: formData.description,
            category: categories[0], // fallback
            tags: ['nieuw', 'wizard'],
            steps: formData.chapters.flatMap(c => c.steps),
            metadata: {
                location: 'Hoofdkantoor',
                frequency: 'daily',
                equipment: [],
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: currentUser,
            version: 1,
            isPublished: true,
            language: 'nl',
            estimatedDuration: 15,
            difficulty: 'beginner',
            roles: formData.roles,
            chapters: formData.chapters,
        };

        addSOP(newSop);
        setIsWizardActive(false);
        router.push(`/sop/${newSop.id}`);
    };

    if (isWizardActive) {
        return (
            <div className="fixed inset-0 z-[100] bg-cream flex flex-col pt-safe">
                {/* Wizard Header */}
                <div className="px-4 py-4 flex items-center justify-between border-b border-warm-100 bg-white/50 backdrop-blur-sm">
                    <button onClick={() => setIsWizardActive(false)} className="p-2 -ml-2 text-warm-500">
                        <X className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2">
                        {STEPS.map((s, i) => (
                            <div key={s.id} className="flex items-center gap-1.5">
                                <div className={cn(
                                    "w-2 h-2 rounded-full transition-all duration-300",
                                    i <= step ? "bg-coral shadow-[0_0_8px_rgba(255,90,95,0.4)]" : "bg-warm-200"
                                )} />
                            </div>
                        ))}
                    </div>
                    <div className="w-9" /> {/* Spacer */}
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto px-6 py-8">
                    {step === 0 && (
                        <StepStart
                            data={formData}
                            onChange={(title, description) => updateFormData({ title, description })}
                            onNext={() => setStep(1)}
                        />
                    )}
                    {step === 1 && (
                        <StepRoles
                            selectedRoles={formData.roles}
                            onChange={(roles) => updateFormData({ roles })}
                            onNext={() => setStep(2)}
                            onBack={() => setStep(0)}
                        />
                    )}
                    {step === 2 && (
                        <StepStructure
                            chapters={formData.chapters}
                            onChange={(chapters) => updateFormData({ chapters })}
                            onNext={() => setStep(3)}
                            onBack={() => setStep(1)}
                        />
                    )}
                    {step === 3 && (
                        <StepContent
                            data={formData}
                            onFinish={handleFinish}
                            onBack={() => setStep(2)}
                        />
                    )}
                </div>

                {/* Progress Bar (Bottom) */}
                <div className="px-6 py-4 pb-safe bg-white border-t border-warm-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-warm-400 uppercase tracking-widest">
                        Stap {step + 1} van {STEPS.length}: {STEPS[step].title}
                    </span>
                    <div className="flex-1 max-w-[120px] h-1.5 bg-warm-100 rounded-full ml-4 overflow-hidden">
                        <div
                            className="h-full bg-coral transition-all duration-500"
                            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream pb-24">
            <div className="px-4 pt-4 mb-8">
                <h1 className="text-2xl font-bold text-charcoal mb-1 tracking-tight">Creeër</h1>
                <p className="text-sm text-warm-500">Bouw enterprise-grade procedures</p>
            </div>

            <div ref={containerRef} className="space-y-6 px-4">
                {/* AI / Blank Hero */}
                <button
                    onClick={handleStartWizard}
                    className="w-full relative overflow-hidden p-8 rounded-[40px] bg-charcoal text-white text-left shadow-2xl active-scale group"
                >
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-coral rounded-full blur-[80px] opacity-20 transition-all group-hover:opacity-40" />
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                            <Plus className="w-6 h-6 text-coral" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">Nieuwe Procedure</h2>
                            <p className="text-white/50 text-xs mt-1 font-medium leading-relaxed">
                                Start de enterprise wizard voor gestructureerde SOPs en handboeken.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-coral font-bold text-sm pt-2">
                            Start Wizard <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>
                </button>

                {/* Categories / Templates */}
                <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 rounded-3xl bg-white border border-warm-100 shadow-soft text-left active-scale">
                        <div className="w-10 h-10 rounded-2xl bg-coral/5 flex items-center justify-center mb-3">
                            <Layout className="w-5 h-5 text-coral" />
                        </div>
                        <p className="font-bold text-charcoal text-sm">Templates</p>
                        <p className="text-[10px] text-warm-400 mt-1">Snelstart gidsen</p>
                    </button>
                    <button className="p-4 rounded-3xl bg-white border border-warm-100 shadow-soft text-left active-scale">
                        <div className="w-10 h-10 rounded-2xl bg-coral/5 flex items-center justify-center mb-3">
                            <PenLine className="w-5 h-5 text-coral" />
                        </div>
                        <p className="font-bold text-charcoal text-sm">Drafts</p>
                        <p className="text-[10px] text-warm-400 mt-1">Recent bewerkt</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Wizard Steps ───────────────────────────

function StepStart({
    data,
    onChange,
    onNext
}: {
    data: { title: string; description: string };
    onChange: (title: string, description: string) => void;
    onNext: () => void;
}) {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-charcoal tracking-tight leading-tight">
                    Wat gaan we vandaag <span className="text-coral">vastleggen?</span>
                </h2>
                <p className="text-base text-warm-500 leading-relaxed">
                    Begin met een duidelijke titel en beschrijving. Dit helpt de AI om de juiste context te begrijpen voor je bedrijf.
                </p>
            </div>

            <div className="space-y-6">
                <div className="group">
                    <label className="text-[10px] font-bold text-warm-400 uppercase tracking-widest ml-1 mb-2 block">Titel van Procedure</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => onChange(e.target.value, data.description)}
                        placeholder="Bijv. Kitchen Bible 2024 of Dagelijkse Sluiting"
                        className="w-full bg-white border border-warm-200 rounded-3xl px-6 py-5 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-coral/20 focus:border-coral transition-all"
                    />
                </div>
                <div className="group">
                    <label className="text-[10px] font-bold text-warm-400 uppercase tracking-widest ml-1 mb-2 block">Korte Beschrijving</label>
                    <textarea
                        rows={3}
                        value={data.description}
                        onChange={(e) => onChange(data.title, e.target.value)}
                        placeholder="Waar is deze procedure voor bedoeld?"
                        className="w-full bg-white border border-warm-200 rounded-3xl px-6 py-5 text-base focus:outline-none focus:ring-2 focus:ring-coral/20 focus:border-coral transition-all resize-none"
                    />
                </div>
            </div>

            <button
                onClick={onNext}
                disabled={!data.title.trim()}
                className={cn(
                    "w-full py-5 rounded-3xl font-bold text-lg shadow-xl transition-all active-scale",
                    data.title.trim() ? "bg-charcoal text-white hover:scale-[1.02]" : "bg-warm-100 text-warm-300 pointer-events-none"
                )}
            >
                Volgende Stap
            </button>
        </div>
    );
}

function StepRoles({
    selectedRoles,
    onChange,
    onNext,
    onBack
}: {
    selectedRoles: string[];
    onChange: (roles: string[]) => void;
    onNext: () => void;
    onBack: () => void;
}) {
    const roles = ['Bediening', 'Keuken', 'Bar', 'Schoonmaak', 'Management'];

    const toggleRole = (role: string) => {
        if (selectedRoles.includes(role)) {
            onChange(selectedRoles.filter(r => r !== role));
        } else {
            onChange([...selectedRoles, role]);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-charcoal tracking-tight leading-tight">
                    Wie voeren deze <br /><span className="text-coral">taken</span> uit?
                </h2>
                <p className="text-base text-warm-500 leading-relaxed">
                    Selecteer de rollen die verantwoordelijk zijn voor deze procedure. Dit creëert een gericht overzicht voor je team.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
                {roles.map(role => {
                    const isActive = selectedRoles.includes(role);
                    return (
                        <button
                            key={role}
                            onClick={() => toggleRole(role)}
                            className={cn(
                                "flex items-center justify-between p-5 rounded-3xl transition-all active-scale group border",
                                isActive ? "bg-coral/5 border-coral/20 shadow-sm" : "bg-white border-warm-100 shadow-soft"
                            )}
                        >
                            <span className={cn("font-bold", isActive ? "text-coral" : "text-charcoal")}>{role}</span>
                            <div className={cn(
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                isActive ? "bg-coral border-coral" : "border-warm-200"
                            )}>
                                <Check className={cn("w-4 h-4 text-white transition-opacity", isActive ? "opacity-100" : "opacity-0")} />
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="flex gap-4 pt-4">
                <button onClick={onBack} className="flex-1 py-5 rounded-3xl bg-warm-100 text-warm-600 font-bold text-lg active-scale">
                    Terug
                </button>
                <button
                    onClick={onNext}
                    disabled={selectedRoles.length === 0}
                    className={cn(
                        "flex-[2] py-5 rounded-3xl font-bold text-lg shadow-xl active-scale",
                        selectedRoles.length > 0 ? "bg-charcoal text-white" : "bg-warm-100 text-warm-300 pointer-events-none"
                    )}
                >
                    Volgende Step
                </button>
            </div>
        </div>
    );
}

function StepStructure({
    chapters,
    onChange,
    onNext,
    onBack
}: {
    chapters: any[];
    onChange: (chapters: any[]) => void;
    onNext: () => void;
    onBack: () => void;
}) {
    const [editingStep, setEditingStep] = useState<{ chapterId: string, stepId: string } | null>(null);

    const addChapter = () => {
        const titles = ['Voorbereiding', 'Service Flow', 'Schoonmaak & Hygiëne', 'Veiligheid', 'Kwaliteitscontrole'];
        const title = titles[chapters.length % titles.length];
        const newChapter = {
            id: generateId(),
            title,
            description: `Belangrijke stappen voor ${title.toLowerCase()}`,
            steps: [
                {
                    id: generateId(),
                    order: 1,
                    title: 'Nieuwe Stap',
                    description: 'Voer de actie uit.',
                    media: [],
                    requiresPhoto: false,
                    requiresSignature: false,
                }
            ]
        };
        onChange([...chapters, newChapter]);
    };

    const addStepToChapter = (chapterId: string) => {
        onChange(chapters.map(c => {
            if (c.id === chapterId) {
                return {
                    ...c,
                    steps: [
                        ...c.steps,
                        {
                            id: generateId(),
                            order: c.steps.length + 1,
                            title: 'Extra Stap',
                            description: 'Nieuwe actie toevoegen.',
                            media: [],
                            requiresPhoto: false,
                            requiresSignature: false,
                        }
                    ]
                };
            }
            return c;
        }));
    };

    const updateStep = (chapterId: string, stepId: string, updates: any) => {
        onChange(chapters.map(c => {
            if (c.id === chapterId) {
                return {
                    ...c,
                    steps: c.steps.map((s: any) => s.id === stepId ? { ...s, ...updates } : s)
                };
            }
            return c;
        }));
    };

    const removeStep = (chapterId: string, stepId: string) => {
        onChange(chapters.map(c => {
            if (c.id === chapterId) {
                return {
                    ...c,
                    steps: c.steps.filter((s: any) => s.id !== stepId)
                };
            }
            return c;
        }));
    };

    const removeChapter = (id: string) => {
        onChange(chapters.filter(c => c.id !== id));
    };

    if (editingStep) {
        const chapter = chapters.find(c => c.id === editingStep.chapterId);
        const stepMatch = chapter?.steps.find((s: any) => s.id === editingStep.stepId);
        if (!stepMatch) return null;

        return (
            <div className="space-y-8 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => setEditingStep(null)} className="w-10 h-10 rounded-full bg-warm-100 flex items-center justify-center">
                        <X className="w-5 h-5 text-warm-600" />
                    </button>
                    <div>
                        <h3 className="font-bold text-charcoal">Stap Bewerken</h3>
                        <p className="text-xs text-warm-500">{chapter?.title}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="text-[10px] font-bold text-warm-400 uppercase tracking-widest block mb-1">Titel</label>
                        <input
                            value={stepMatch.title}
                            onChange={(e) => updateStep(editingStep.chapterId, editingStep.stepId, { title: e.target.value })}
                            className="w-full p-4 rounded-2xl border border-warm-200 focus:border-coral focus:ring-1 focus:ring-coral/20 outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-warm-400 uppercase tracking-widest block mb-1">Instructie</label>
                        <textarea
                            value={stepMatch.description}
                            onChange={(e) => updateStep(editingStep.chapterId, editingStep.stepId, { description: e.target.value })}
                            className="w-full p-4 rounded-2xl border border-warm-200 focus:border-coral focus:ring-1 focus:ring-coral/20 min-h-[100px] outline-none transition-all resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => updateStep(editingStep.chapterId, editingStep.stepId, { requiresPhoto: !stepMatch.requiresPhoto })}
                            className={cn(
                                "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all active-scale",
                                stepMatch.requiresPhoto ? "border-coral bg-coral/5 text-coral font-bold shadow-sm" : "border-warm-100 bg-white text-warm-400"
                            )}
                        >
                            <Sparkles className="w-5 h-5" />
                            <span className="text-xs">Foto Nodig</span>
                        </button>
                        <button
                            onClick={() => updateStep(editingStep.chapterId, editingStep.stepId, { requiresSignature: !stepMatch.requiresSignature })}
                            className={cn(
                                "p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all active-scale",
                                stepMatch.requiresSignature ? "border-coral bg-coral/5 text-coral font-bold shadow-sm" : "border-warm-100 bg-white text-warm-400"
                            )}
                        >
                            <PenLine className="w-5 h-5" />
                            <span className="text-xs">Handtekening</span>
                        </button>
                    </div>
                </div>

                <button onClick={() => setEditingStep(null)} className="w-full py-5 rounded-3xl bg-charcoal text-white font-bold text-lg shadow-card active-scale mt-4">
                    Opslaan
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-charcoal tracking-tight leading-tight">
                    De <span className="text-coral">Map</span> van je SOP
                </h2>
                <p className="text-base text-warm-500 leading-relaxed">
                    Verdeel je Kitchen Bible in hoofdstukken en bepaal per stap de vereisten.
                </p>
            </div>

            <div className="space-y-8">
                {chapters.map((chapter) => (
                    <div key={chapter.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-charcoal flex items-center gap-2 capitalize">
                                <Layers className="w-4 h-4 text-warm-400" />
                                {chapter.title}
                            </h3>
                            <button onClick={() => removeChapter(chapter.id)} className="text-red-400 p-1 hover:bg-red-50 rounded-full transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-2">
                            {chapter.steps.map((s: any) => (
                                <div key={s.id} className="flex items-center gap-2">
                                    <button
                                        onClick={() => setEditingStep({ chapterId: chapter.id, stepId: s.id })}
                                        className="flex-1 p-4 rounded-2xl bg-white border border-warm-100 shadow-soft flex items-center justify-between group active-scale"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-coral/10 text-coral text-[10px] font-bold flex items-center justify-center">
                                                {s.order}
                                            </div>
                                            <span className="text-sm font-medium text-charcoal truncate max-w-[150px]">{s.title}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-1.5 opacity-40">
                                                {s.requiresPhoto && <Sparkles className="w-3.5 h-3.5" />}
                                                {s.requiresSignature && <PenLine className="w-3.5 h-3.5" />}
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-warm-300" />
                                        </div>
                                    </button>
                                    <button onClick={() => removeStep(chapter.id, s.id)} className="p-2 text-warm-300 hover:text-red-400 transition-colors">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={() => addStepToChapter(chapter.id)}
                                className="w-full p-3 rounded-2xl border border-dashed border-warm-200 text-[10px] font-bold text-warm-400 flex items-center justify-center gap-2 hover:border-coral/50 hover:text-coral transition-all"
                            >
                                <Plus className="w-3.5 h-3.5" /> STAP TOEVOEGEN
                            </button>
                        </div>
                    </div>
                ))}

                <button
                    onClick={addChapter}
                    className="w-full p-8 rounded-[2.5rem] border-2 border-dashed border-warm-200 flex flex-col items-center gap-3 text-center bg-white/50 active:bg-warm-50 transition-all hover:border-coral/40"
                >
                    <div className="w-14 h-14 rounded-full bg-coral text-white flex items-center justify-center shadow-lg mb-2">
                        <Plus className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="font-bold text-charcoal">Nieuw Hoofdstuk</p>
                        <p className="text-xs text-warm-400 mt-1 uppercase tracking-widest font-bold">Bijv: Voorbereiding</p>
                    </div>
                </button>
            </div>

            <div className="flex gap-4 pt-4 border-t border-warm-100/50">
                <button onClick={onBack} className="flex-1 py-5 rounded-3xl bg-warm-100 text-warm-600 font-bold text-lg active-scale">
                    Terug
                </button>
                <button
                    onClick={onNext}
                    disabled={chapters.length === 0}
                    className={cn(
                        "flex-[2] py-5 rounded-3xl font-bold text-lg shadow-xl active-scale",
                        chapters.length > 0 ? "bg-charcoal text-white" : "bg-warm-100 text-warm-300 pointer-events-none"
                    )}
                >
                    Volgende Stap
                </button>
            </div>
        </div>
    );
}

function StepContent({
    data,
    onFinish,
    onBack
}: {
    data: any;
    onFinish: () => void;
    onBack: () => void;
}) {
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate AI generation delay
        setTimeout(() => {
            onFinish();
        }, 3000);
    };

    if (isGenerating) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-fade-in">
                <div className="relative">
                    <div className="w-32 h-32 rounded-[3rem] bg-coral/10 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-coral/20 animate-pulse" />
                        <Sparkles className="w-16 h-16 text-coral animate-bounce" />
                    </div>
                </div>
                <div className="text-center space-y-2">
                    <h3 className="text-2xl font-bold text-charcoal">SOP4Y AI bouwt...</h3>
                    <p className="text-sm text-warm-500 max-w-[240px]">
                        We vullen de hoofdstukken met best-practice stappen voor {data.roles.join(' & ')}.
                    </p>
                </div>
                {/* Progress mock */}
                <div className="w-full max-w-[200px] h-2 bg-warm-100 rounded-full overflow-hidden">
                    <div className="h-full bg-coral animate-[progress_3s_ease-in-out_infinite]" style={{ width: '40%' }} />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-charcoal tracking-tight leading-tight">
                    Klaar om te <br /><span className="text-coral">genereren!</span>
                </h2>
                <p className="text-base text-warm-500 leading-relaxed">
                    Bekijk de samenvatting van je nieuwe procedure voordat we de inhoud genereren.
                </p>
            </div>

            <div className="bg-white rounded-[2rem] border border-warm-100 p-6 space-y-4 shadow-soft">
                <div>
                    <p className="text-[10px] font-bold text-warm-400 uppercase tracking-widest mb-1">Procedure</p>
                    <p className="text-lg font-bold text-charcoal">{data.title}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-charcoal shadow-soft rounded-[2rem] p-6 bg-white border border-warm-100/30">
                    {data.roles.map((role: string) => (
                        <div key={role} className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-coral/5 text-coral text-xs font-bold">
                            <Users className="w-3 h-3" />
                            {role}
                        </div>
                    ))}
                </div>
                <div className="pt-2 border-t border-warm-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-charcoal">{data.chapters.length} Hoofdstukken</span>
                    <span className="text-xs text-warm-400 italic">Target: Kitchen Bible style</span>
                </div>
            </div>

            <div className="flex flex-col gap-3 pt-6">
                <button onClick={handleGenerate} className="w-full py-5 rounded-3xl bg-coral text-white font-bold text-lg shadow-card active-scale">
                    Start Generatie
                </button>
                <button onClick={onBack} className="w-full py-5 rounded-3xl bg-warm-100 text-warm-600 font-bold text-lg active-scale">
                    Instellingen aanpassen
                </button>
            </div>
        </div>
    );
}
