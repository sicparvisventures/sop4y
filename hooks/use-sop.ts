'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SOP, Execution, CompletedStep } from '@/types';
import { sops as initialSOPs, activeExecutions, currentUser } from '@/lib/mock-data';
import { generateId } from '@/lib/utils';

/* ============================================
   SOP Store — Zustand with localStorage
   ============================================ */

interface SOPState {
    sops: SOP[];
    currentSOP: SOP | null;
    activeExecution: Execution | null;
    searchQuery: string;
    filterCategory: string | null;

    // Actions
    setSOPs: (sops: SOP[]) => void;
    addSOP: (sop: SOP) => void;
    updateSOP: (id: string, updates: Partial<SOP>) => void;
    deleteSOP: (id: string) => void;
    setCurrentSOP: (sop: SOP | null) => void;
    startExecution: (sopId: string) => void;
    completeStep: (stepId: string, data: CompletedStep) => void;
    completeExecution: () => void;
    setSearchQuery: (query: string) => void;
    setFilterCategory: (category: string | null) => void;

    // Getters
    filteredSOPs: () => SOP[];
    getSOPById: (id: string) => SOP | undefined;
    getSOPsByCategory: (categoryId: string) => SOP[];
}

export const useSOPStore = create<SOPState>()(
    persist(
        (set, get) => ({
            // ─── State ──────────────────────────────
            sops: initialSOPs,
            currentSOP: null,
            activeExecution: activeExecutions.find((e) => e.status === 'in-progress') ?? null,
            searchQuery: '',
            filterCategory: null,

            // ─── Setters ────────────────────────────
            setSOPs: (sops) => set({ sops }),

            addSOP: (sop) =>
                set((state) => ({
                    sops: [sop, ...state.sops],
                })),

            updateSOP: (id, updates) =>
                set((state) => ({
                    sops: state.sops.map((sop) =>
                        sop.id === id
                            ? { ...sop, ...updates, updatedAt: new Date().toISOString() }
                            : sop
                    ),
                    // Also update currentSOP if it's the one being edited
                    currentSOP:
                        state.currentSOP?.id === id
                            ? { ...state.currentSOP, ...updates, updatedAt: new Date().toISOString() }
                            : state.currentSOP,
                })),

            deleteSOP: (id) =>
                set((state) => ({
                    sops: state.sops.filter((sop) => sop.id !== id),
                    currentSOP: state.currentSOP?.id === id ? null : state.currentSOP,
                    // Abandon execution if deleting the active SOP
                    activeExecution:
                        state.activeExecution?.sopId === id ? null : state.activeExecution,
                })),

            setCurrentSOP: (sop) => set({ currentSOP: sop }),

            // ─── Execution ──────────────────────────
            startExecution: (sopId) => {
                const sop = get().getSOPById(sopId);
                if (!sop) return;

                const execution: Execution = {
                    id: generateId(),
                    sopId,
                    sop,
                    startedAt: new Date().toISOString(),
                    status: 'in-progress',
                    currentStepIndex: 0,
                    completedSteps: [],
                    assignedTo: currentUser,
                };

                set({ activeExecution: execution });
            },

            completeStep: (stepId, data) =>
                set((state) => {
                    if (!state.activeExecution) return state;

                    const updatedSteps = [...state.activeExecution.completedSteps, data];
                    const nextIndex = state.activeExecution.currentStepIndex + 1;
                    const totalSteps = state.activeExecution.sop.steps.length;

                    return {
                        activeExecution: {
                            ...state.activeExecution,
                            completedSteps: updatedSteps,
                            currentStepIndex: Math.min(nextIndex, totalSteps - 1),
                        },
                    };
                }),

            completeExecution: () =>
                set((state) => {
                    if (!state.activeExecution) return state;

                    return {
                        activeExecution: {
                            ...state.activeExecution,
                            status: 'completed',
                            completedAt: new Date().toISOString(),
                        },
                    };
                }),

            setSearchQuery: (query) => set({ searchQuery: query }),

            setFilterCategory: (category) => set({ filterCategory: category }),

            // ─── Getters ────────────────────────────
            filteredSOPs: () => {
                const { sops, searchQuery, filterCategory } = get();
                let result = sops;

                // Filter by category
                if (filterCategory) {
                    result = result.filter((sop) => sop.category.id === filterCategory);
                }

                // Search across title, description, tags, and step titles
                if (searchQuery.trim()) {
                    const q = searchQuery.toLowerCase().trim();
                    result = result.filter(
                        (sop) =>
                            sop.title.toLowerCase().includes(q) ||
                            sop.description.toLowerCase().includes(q) ||
                            sop.tags.some((tag) => tag.toLowerCase().includes(q)) ||
                            sop.steps.some((step) =>
                                step.title.toLowerCase().includes(q) ||
                                step.description.toLowerCase().includes(q)
                            )
                    );
                }

                return result;
            },

            getSOPById: (id) => get().sops.find((sop) => sop.id === id),

            getSOPsByCategory: (categoryId) =>
                get().sops.filter((sop) => sop.category.id === categoryId),
        }),
        {
            name: 'r4y-ops-sop-store',
            // Only persist sops, not transient UI state
            partialize: (state) => ({
                sops: state.sops,
            }),
        }
    )
);
