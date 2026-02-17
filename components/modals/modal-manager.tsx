'use client';

import { useModal } from '@/hooks/use-modal';
import AIGenerateModal from './ai-generate-modal';
import ExecuteModal from './execute-modal';
import SearchModal from './search-modal';
import TeamModal from './team-modal';
import SettingsModal from './settings-modal';

/* ============================================
   Modal Manager — Global Controller
   ============================================ */

export default function ModalManager() {
    const { activeModal } = useModal();

    if (!activeModal) return null;

    return (
        <>
            <AIGenerateModal />
            <ExecuteModal />
            <SearchModal />
            <TeamModal />
            <SettingsModal />
        </>
    );
}
