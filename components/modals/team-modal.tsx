'use client';

import { useState } from 'react';
import { Shield, ShieldAlert, ShieldCheck, Mail, History, Trash2, ChevronRight, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';
import ModalContainer from './modal-container';
import { currentUser } from '@/lib/mock-data';

/* ============================================
   Team Modal — User Profile & Permissions
   ============================================ */

const PERMISSIONS = [
    { id: 'create', label: 'Procedures aanmaken', desc: 'Kan nieuwe SOPs schrijven en publiceren.' },
    { id: 'manage', label: 'Team beheren', desc: 'Kan nieuwe leden uitnodigen en rollen aanpassen.' },
    { id: 'view_analytics', label: 'Analytics inzien', desc: 'Toegang tot prestatierapporten en dashboard.' },
    { id: 'delete', label: 'Data verwijderen', desc: 'Kan voltooide uitvoeringen en SOPs permanent verwijderen.' },
];

export default function TeamModal() {
    const { activeModal, modalData, closeModal } = useModal();
    const [activeTab, setActiveTab] = useState<'profile' | 'permissions' | 'activity'>('profile');
    const [perms, setPerms] = useState<string[]>(['create', 'view_analytics']);

    const isOpen = activeModal === 'team';
    const role = modalData?.role as string || 'staff';

    const togglePerm = (id: string) => {
        setPerms(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
    };

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={closeModal}
            title="Teamlid Beheer"
            variant="fullscreen"
        >
            <div className="flex flex-col h-full bg-cream">
                {/* Header Profile */}
                <div className="px-6 py-8 flex flex-col items-center text-center bg-white border-b border-warm-100/50">
                    <div className="w-20 h-20 rounded-full bg-coral/10 flex items-center justify-center text-coral text-2xl font-bold mb-4 shadow-soft">
                        SV
                    </div>
                    <h3 className="text-xl font-bold text-charcoal">Sophie V.</h3>
                    <p className="text-sm text-warm-500 font-medium">sophie@r4y.nl</p>
                    <div className={cn(
                        "mt-3 px-3 py-1 rounded-pill text-[10px] font-bold uppercase tracking-widest",
                        role === 'owner' ? "bg-red-50 text-red-600" : "bg-coral/10 text-coral"
                    )}>
                        {role}
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex border-b border-warm-100/50 bg-white sticky top-0 z-10">
                    {[
                        { id: 'profile', icon: User, label: 'Profiel' },
                        { id: 'permissions', icon: Shield, label: 'Rechten' },
                        { id: 'activity', icon: History, label: 'Historie' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "flex-1 py-4 flex flex-col items-center gap-1 transition-all relative",
                                activeTab === tab.id ? "text-coral" : "text-warm-400"
                            )}
                        >
                            <tab.icon className="w-5 h-5" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
                            {activeTab === tab.id && <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-coral rounded-t-full" />}
                        </button>
                    ))}
                </div>

                <div className="flex-1 px-6 py-8">
                    {activeTab === 'profile' && (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Algemeen</h4>
                                <div className="bg-white rounded-3xl border border-warm-100 overflow-hidden divide-y divide-warm-50">
                                    <div className="p-4 flex justify-between items-center">
                                        <span className="text-sm font-medium text-warm-500">Lid sinds</span>
                                        <span className="text-sm font-bold text-charcoal">12 Jan 2024</span>
                                    </div>
                                    <div className="p-4 flex justify-between items-center">
                                        <span className="text-sm font-medium text-warm-500">Laatste activiteit</span>
                                        <span className="text-sm font-bold text-charcoal">Vandaag, 10:24</span>
                                    </div>
                                    <div className="p-4 flex justify-between items-center">
                                        <span className="text-sm font-medium text-warm-500">Voltooide SOPs</span>
                                        <span className="text-sm font-bold text-charcoal">142</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border border-red-100 text-red-500 font-bold text-sm bg-red-50/30 hover:bg-red-50 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                    Verwijder uit team
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'permissions' && (
                        <div className="space-y-6">
                            <div className="p-4 bg-coral/5 rounded-2xl border border-coral/10 flex gap-3">
                                <ShieldAlert className="w-5 h-5 text-coral flex-shrink-0" />
                                <p className="text-xs text-warm-600 font-medium leading-relaxed">
                                    Pas de rechten van dit teamlid aan. Let op: wijzigingen zijn direct van kracht voor de gebruiker.
                                </p>
                            </div>
                            <div className="space-y-3">
                                {PERMISSIONS.map((perm) => (
                                    <button
                                        key={perm.id}
                                        onClick={() => togglePerm(perm.id)}
                                        className={cn(
                                            "w-full p-4 rounded-2xl border flex items-center gap-4 text-left transition-all",
                                            perms.includes(perm.id) ? "bg-white border-coral shadow-card" : "bg-white/50 border-warm-100"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                                            perms.includes(perm.id) ? "bg-coral text-white" : "bg-warm-100 text-warm-400"
                                        )}>
                                            <ShieldCheck className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-charcoal">{perm.label}</p>
                                            <p className="text-xs text-warm-400 mt-0.5">{perm.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'activity' && (
                        <div className="space-y-6">
                            <h4 className="text-xs font-bold text-warm-400 uppercase tracking-widest">Recente Historie</h4>
                            <div className="space-y-4 relative">
                                <div className="absolute left-4 top-2 bottom-2 w-px bg-warm-100" />
                                {[
                                    { action: 'Voltooide "Opening Bar"', time: '2 uur geleden', color: 'bg-green-500' },
                                    { action: 'Bewerkt "Sluiting Keuken"', time: '1 dag geleden', color: 'bg-coral' },
                                    { action: 'Foto geüpload voor "HACCP"', time: '2 dagen geleden', color: 'bg-blue-500' },
                                    { action: 'Ingelogd op systeem', time: '3 dagen geleden', color: 'bg-warm-400' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 relative pl-8">
                                        <div className={cn("absolute left-[13px] top-1.5 w-2 h-2 rounded-full border-2 border-white ring-4 ring-cream", item.color)} />
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-charcoal">{item.action}</p>
                                            <p className="text-xs text-warm-400 mt-1">{item.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ModalContainer>
    );
}
