import { create } from 'zustand';
import type { ModalType } from '@/types';

interface ModalState {
    activeModal: ModalType | null;
    modalData: Record<string, unknown> | undefined;
    openModal: (type: ModalType, data?: Record<string, unknown>) => void;
    closeModal: () => void;
}

export const useModal = create<ModalState>((set) => ({
    activeModal: null,
    modalData: undefined,
    openModal: (type, data) => set({ activeModal: type, modalData: data }),
    closeModal: () => set({ activeModal: null, modalData: undefined }),
}));
