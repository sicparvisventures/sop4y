'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
    Users,
    UserPlus,
    Shield,
    Settings2,
    MoreVertical,
    Mail,
    CheckCircle2,
    Clock,
    ShieldAlert,
    ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModal } from '@/hooks/use-modal';

/* ============================================
   Team Page — Team Management
   ============================================ */

const TEAM_MEMBERS = [
    { id: '1', name: 'Dietmar K.', email: 'dietmar@r4y.nl', role: 'owner', avatar: 'DK', status: 'online', activity: 'Bewerkt "Opening Restaurant"' },
    { id: '2', name: 'Sophie V.', email: 'sophie@r4y.nl', role: 'manager', avatar: 'SV', status: 'away', activity: 'Laatst actief: 12 min geleden' },
    { id: '3', name: 'Thomas D.', email: 'thomas@r4y.nl', role: 'staff', avatar: 'TD', status: 'offline', activity: 'Voltooide "Sluiting Bar"' },
    { id: '4', name: 'Lin M.', email: 'lin@r4y.nl', role: 'staff', avatar: 'LM', status: 'online', activity: 'Bezig met "HACCP Controle"' },
];

const ROLES = [
    {
        id: 'owner',
        name: 'Owner',
        icon: ShieldAlert,
        color: 'text-red-500',
        bg: 'bg-red-50',
        permissions: ['Alle rechten', 'Facturering', 'Team beheer']
    },
    {
        id: 'manager',
        name: 'Manager',
        icon: ShieldCheck,
        color: 'text-coral',
        bg: 'bg-coral/5',
        permissions: ['SOPs maken', 'Analytics inzien', 'Users uitnodigen']
    },
    {
        id: 'staff',
        name: 'Staff',
        icon: Shield,
        color: 'text-blue-500',
        bg: 'bg-blue-50',
        permissions: ['SOPs uitvoeren', 'Feedback geven', 'Profiel bewerken']
    },
];

export default function TeamPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const openModal = useModal((s) => s.openModal);

    useEffect(() => {
        if (containerRef.current) {
            anime({
                targets: containerRef.current.children,
                translateY: [20, 0],
                opacity: [0, 1],
                delay: anime.stagger(100),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }
    }, []);

    return (
        <div className="min-h-screen bg-cream pb-24">
            {/* ─── Header ────────────────────── */}
            <div className="px-4 pt-4 flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-charcoal mb-1">Team</h1>
                    <p className="text-sm text-warm-500">{TEAM_MEMBERS.length} leden in je team</p>
                </div>
                <button
                    onClick={() => openModal('team')}
                    aria-label="Teamlid toevoegen"
                    className="w-10 h-10 rounded-full bg-coral text-white flex items-center justify-center shadow-card active-scale"
                >
                    <UserPlus className="w-5 h-5" />
                </button>
            </div>

            <div ref={containerRef} className="space-y-8">
                {/* ─── Role Quick Overview ─────────── */}
                <div className="px-4">
                    <h3 className="text-xs font-semibold text-warm-400 uppercase tracking-wider mb-4">Rollen & Rechten</h3>
                    <div className="grid grid-cols-1 gap-3">
                        {ROLES.map((role) => (
                            <div
                                key={role.id}
                                className="p-4 rounded-card bg-white border border-warm-100 shadow-soft flex items-start gap-4"
                            >
                                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", role.bg)}>
                                    <role.icon className={cn("w-5 h-5", role.color)} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-charcoal mb-1">{role.name}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {role.permissions.map((p, i) => (
                                            <span key={i} className="text-3xs font-medium text-warm-500 bg-warm-50 px-1.5 py-0.5 rounded">
                                                {p}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <Settings2 className="w-4 h-4 text-warm-300" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* ─── User List ────────────────────── */}
                <div className="px-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-semibold text-warm-400 uppercase tracking-wider">Leden</h3>
                        <button className="text-xs text-coral font-medium">Beheer alle</button>
                    </div>
                    <div className="space-y-3">
                        {TEAM_MEMBERS.map((member) => (
                            <div
                                key={member.id}
                                className="p-4 rounded-card bg-white border border-warm-100 shadow-soft flex items-center gap-4"
                            >
                                {/* Avatar with status */}
                                <div className="relative">
                                    <div className="w-11 h-11 rounded-full bg-warm-50 border-2 border-white flex items-center justify-center text-charcoal font-bold shadow-soft">
                                        {member.avatar}
                                    </div>
                                    <div className={cn(
                                        "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white",
                                        member.status === 'online' ? "bg-green-500" : member.status === 'away' ? "bg-orange-400" : "bg-warm-300"
                                    )} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-bold text-charcoal truncate">{member.name}</p>
                                        <span className={cn(
                                            "text-3xs font-bold px-1.5 py-0.5 rounded-pill uppercase tracking-tighter",
                                            member.role === 'owner' ? "bg-red-50 text-red-600" :
                                                member.role === 'manager' ? "bg-coral/10 text-coral" :
                                                    "bg-blue-50 text-blue-600"
                                        )}>
                                            {member.role}
                                        </span>
                                    </div>
                                    <p className="text-xs text-warm-400 mt-0.5 truncate">{member.activity}</p>
                                </div>

                                <button
                                    aria-label="Opties voor teamlid"
                                    className="w-8 h-8 rounded-full hover:bg-warm-50 flex items-center justify-center text-warm-400 transition-colors active-scale"
                                >
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ─── Pending Invites ───────────────── */}
                <div className="px-4">
                    <div className="p-4 rounded-card bg-coral/5 border border-dashed border-coral/30 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-coral shadow-soft">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-charcoal">Nieuw teamlid?</p>
                            <p className="text-xs text-warm-500">Nodig ze uit via e-mail om mee te werken aan je procedures.</p>
                        </div>
                        <button
                            onClick={() => openModal('team')}
                            className="text-xs font-bold text-coral bg-white px-3 py-1.5 rounded-pill shadow-soft active-scale"
                        >
                            Nodig uit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
