'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Clock, ChevronRight, BookOpen } from 'lucide-react';
import { cn, truncate } from '@/lib/utils';
import { useSOPStore } from '@/hooks/use-sop';
import { useModal } from '@/hooks/use-modal';
import ModalContainer from './modal-container';
import type { SOP } from '@/types';

/* ============================================
   Search Modal — Full Screen Finder
   ============================================ */

export default function SearchModal() {
    const { activeModal, closeModal } = useModal();
    const { sops } = useSOPStore();
    const router = useRouter();

    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState<string[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const isOpen = activeModal === 'search';

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 150);
            const saved = localStorage.getItem('r4y_recent_searches');
            if (saved) setRecent(JSON.parse(saved));
        }
    }, [isOpen]);

    const filtered = query.trim() === '' ? [] : sops.filter(sop =>
        sop.title.toLowerCase().includes(query.toLowerCase()) ||
        sop.description.toLowerCase().includes(query.toLowerCase()) ||
        sop.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    );

    const handleSelect = (sop: SOP) => {
        // Save to recent
        const updated = [sop.title, ...recent.filter(r => r !== sop.title)].slice(0, 5);
        setRecent(updated);
        localStorage.setItem('r4y_recent_searches', JSON.stringify(updated));

        closeModal();
        router.push(`/sop/${sop.id}`);
    };

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={closeModal}
            title="Zoeken"
            variant="fullscreen"
        >
            <div className="flex flex-col h-full bg-cream">
                {/* Sticky Input */}
                <div className="px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-10">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-400" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Zoek procedures, tags of leden..."
                            className="w-full pl-10 pr-4 py-3 bg-warm-50 border border-warm-200 rounded-2xl text-charcoal placeholder-warm-400 focus:outline-none focus:ring-2 focus:ring-coral/20 transition-all font-medium"
                        />
                        {query && (
                            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-400">
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex-1 px-6 py-4 space-y-8">
                    {/* Recent Searches */}
                    {query === '' && recent.length > 0 && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Recent Gezocht</h3>
                                <button onClick={() => { setRecent([]); localStorage.removeItem('r4y_recent_searches'); }} className="text-xs font-semibold text-coral">Wissen</button>
                            </div>
                            <div className="space-y-2">
                                {recent.map((r, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setQuery(r)}
                                        className="flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-white border border-transparent hover:border-warm-100 transition-all group"
                                    >
                                        <Clock className="w-4 h-4 text-warm-300 group-hover:text-warm-400" />
                                        <span className="text-sm font-medium text-charcoal">{r}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Results */}
                    {query !== '' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">
                                    {filtered.length} Resultaten
                                </h3>
                            </div>
                            <div className="space-y-3">
                                {filtered.map(sop => (
                                    <button
                                        key={sop.id}
                                        onClick={() => handleSelect(sop)}
                                        className="flex items-center gap-4 w-full p-4 bg-white border border-warm-100 rounded-3xl shadow-soft hover:shadow-card transition-all text-left active:scale-[0.98]"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-coral/5 flex items-center justify-center flex-shrink-0">
                                            <BookOpen className="w-6 h-6 text-coral" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-charcoal truncate">{sop.title}</p>
                                            <p className="text-xs text-warm-500 mt-0.5">{sop.category.name} • {sop.steps.length} stappen</p>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-warm-300" />
                                    </button>
                                ))}
                                {filtered.length === 0 && (
                                    <div className="py-20 text-center space-y-4">
                                        <div className="w-20 h-20 bg-warm-50 rounded-full flex items-center justify-center mx-auto">
                                            <Search className="w-8 h-8 text-warm-300" />
                                        </div>
                                        <p className="text-warm-500 font-medium font-inter">Geen resultaten voor &quot;{query}&quot;</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ModalContainer>
    );
}
