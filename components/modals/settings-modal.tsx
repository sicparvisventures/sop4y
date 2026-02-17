'use client';

import { useState } from 'react';
import {
    Globe,
    Bell,
    Lock,
    Download,
    Trash2,
    ChevronRight,
    ToggleRight,
    ToggleLeft,
    Smartphone,
    Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import ModalContainer from './modal-container';

/* ============================================
   Settings Modal — App Configuration
   ============================================ */

export default function SettingsModal() {
    const { activeModal, closeModal } = useModal();
    const [lang, setLang] = useState('nl');
    const [notifications, setNotifications] = useState({ push: true, email: false, activity: true });

    const isOpen = activeModal === 'settings';

    const toggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={closeModal}
            title="Instellingen"
            variant="centered"
        >
            <div className="p-6 space-y-8">
                {/* Language Selection */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-warm-400" />
                        <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Taal & Regio</h3>
                    </div>
                    <div className="flex bg-warm-50 p-1 rounded-2xl">
                        {['nl', 'en', 'fr'].map((l) => (
                            <button
                                key={l}
                                onClick={() => setLang(l)}
                                className={cn(
                                    "flex-1 py-3 text-sm font-bold uppercase transition-all rounded-xl",
                                    lang === l ? "bg-white text-coral shadow-soft" : "text-warm-400 hover:text-warm-500"
                                )}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Notifications */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-warm-400" />
                        <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Notificaties</h3>
                    </div>
                    <div className="bg-white rounded-3xl border border-warm-100 divide-y divide-warm-50 overflow-hidden">
                        {[
                            { id: 'push', label: 'Push notificaties', desc: 'Directe alerts op je device' },
                            { id: 'email', label: 'Email updates', desc: 'Wekelijkse rapportages en nieuws' },
                            { id: 'activity', label: 'Team activiteit', desc: 'Wanneer leden procedures starten' },
                        ].map((item) => (
                            <div key={item.id} className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-charcoal">{item.label}</p>
                                    <p className="text-xs text-warm-400">{item.desc}</p>
                                </div>
                                <button onClick={() => toggle(item.id as any)} className="text-coral">
                                    {notifications[item.id as keyof typeof notifications] ? (
                                        <ToggleRight className="w-8 h-8" />
                                    ) : (
                                        <ToggleLeft className="w-8 h-8 text-warm-200" />
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Privacy & Safety */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-warm-400" />
                        <h3 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Account & Veiligheid</h3>
                    </div>
                    <div className="bg-white rounded-3xl border border-warm-100 divide-y divide-warm-50 overflow-hidden text-sm font-bold text-charcoal">
                        <button className="w-full p-4 flex items-center justify-between hover:bg-warm-50 transition-colors">
                            <span className="flex items-center gap-3"><Download className="w-4 h-4 text-warm-400" /> Exporteer Data</span>
                            <ChevronRight className="w-4 h-4 text-warm-300" />
                        </button>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-warm-50 transition-colors text-red-500">
                            <span className="flex items-center gap-3"><Trash2 className="w-4 h-4" /> Account Verwijderen</span>
                            <ChevronRight className="w-4 h-4 text-warm-200" />
                        </button>
                    </div>
                </div>

                {/* App Info */}
                <div className="pt-4 border-t border-warm-100/50 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-warm-300 uppercase tracking-[0.2em]">
                        <Info className="w-3 h-3" /> SOP4Y v1.2.4
                    </div>
                    <p className="text-[10px] text-warm-300">© 2024 SOP4Y</p>
                </div>
            </div>
        </ModalContainer>
    );
}
