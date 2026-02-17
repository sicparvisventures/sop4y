'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
    BarChart3,
    TrendingUp,
    Clock,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    User as UserIcon
} from 'lucide-react';
import { cn, formatDuration, formatRelativeDate } from '@/lib/utils';
import { useSOPStore } from '@/hooks/use-sop';
import { activeExecutions } from '@/lib/mock-data';

/* ============================================
   Track Page — Analytics Dashboard
   ============================================ */

const STATS = [
    { label: 'Procedures Vandaag', value: '12', change: '+20%', icon: CheckCircle2, color: 'text-coral', bg: 'bg-coral/5' },
    { label: 'Gemiddelde Duur', value: '18m', change: '-2m', icon: Clock, color: 'text-coral', bg: 'bg-coral/5' },
    { label: 'Compliance Score', value: '98%', change: '+1.5%', icon: TrendingUp, color: 'text-coral', bg: 'bg-coral/5' },
    { label: 'Open Taken', value: '5', change: '80% voltooid', icon: AlertCircle, color: 'text-coral', bg: 'bg-coral/5' },
];

const WEEKLY_DATA = [4, 7, 5, 12, 8, 10, 6];
const CATEGORY_DATA = [
    { label: 'Bar', value: 15, color: '#FF5A5F' },
    { label: 'Keuken', value: 25, color: '#FF8A8E' },
    { label: 'Schoonmaak', value: 10, color: '#FFB2B5' },
    { label: 'Service', value: 20, color: '#FFDADC' },
];

const LEADERBOARD = [
    { name: 'Sophie V.', score: 48, avatar: 'SV', sub: 'Meeste procedures' },
    { name: 'Thomas D.', score: 14, avatar: 'TD', sub: 'Snelste uitvoering' },
    { name: 'Lin M.', score: 100, avatar: 'LM', sub: 'Beste compliance' },
];

export default function TrackPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { sops } = useSOPStore();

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
            <div className="px-4 pt-4">
                <h1 className="text-2xl font-bold text-charcoal mb-1">Analytics</h1>
                <p className="text-sm text-warm-500 mb-6">Overzicht van uitvoering en performance</p>
            </div>

            <div ref={containerRef} className="space-y-8">
                {/* ─── Stats Cards (Horizontal Scroll) ───── */}
                <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory flex px-4 gap-4">
                    {STATS.map((stat, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 w-40 p-4 rounded-card bg-white border border-warm-100 shadow-soft snap-start will-change-transform"
                        >
                            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-3", stat.bg)}>
                                <stat.icon className={cn("w-5 h-5", stat.color)} />
                            </div>
                            <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                            <p className="text-2xs text-warm-400 mt-0.5">{stat.label}</p>
                            <p className={cn("text-2xs font-medium mt-2", stat.color)}>{stat.change}</p>
                        </div>
                    ))}
                </div>

                {/* ─── Performance Charts ────────────────── */}
                <div className="px-4 space-y-4">
                    <div className="p-5 rounded-card bg-white border border-warm-100 shadow-soft">
                        <h3 className="text-sm font-semibold text-charcoal mb-6">Procedures per dag</h3>
                        <div className="flex items-end justify-between h-32 gap-2">
                            {WEEKLY_DATA.map((val, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                        className="w-full bg-coral/20 rounded-t-sm relative group will-change-transform"
                                        style={{ height: `${(val / 12) * 100}%` }}
                                    >
                                        <div className="absolute inset-0 bg-coral opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
                                    </div>
                                    <span className="text-3xs text-warm-400 uppercase">
                                        {['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'][i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 rounded-card bg-white border border-warm-100 shadow-soft">
                        <h3 className="text-sm font-semibold text-charcoal mb-4">Focus gebieden</h3>
                        <div className="space-y-4">
                            {CATEGORY_DATA.map((data, i) => (
                                <div key={i} className="space-y-1.5">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-warm-500">{data.label}</span>
                                        <span className="font-semibold text-charcoal">{data.value}%</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-warm-50 overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-1000"
                                            style={{ width: `${data.value}%`, backgroundColor: data.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ─── Recent Activity ──────────────────── */}
                <div className="px-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-charcoal">Recente Activiteit</h3>
                        <button className="text-xs text-coral font-medium flex items-center gap-1">
                            Bekijk alles <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>
                    <div className="space-y-3">
                        {activeExecutions.map((exec) => (
                            <div
                                key={exec.id}
                                className="p-4 rounded-card bg-white border border-warm-100 shadow-soft flex items-center gap-4"
                            >
                                <div className="w-10 h-10 rounded-full bg-warm-50 flex items-center justify-center text-warm-400">
                                    <UserIcon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-charcoal truncate">{exec.sop.title}</p>
                                    <p className="text-xs text-warm-400 mt-0.5">
                                        {exec.assignedTo?.name} • {formatRelativeDate(exec.startedAt)}
                                    </p>
                                </div>
                                <div className={cn(
                                    "px-2 py-1 rounded-pill text-3xs font-bold uppercase tracking-wider",
                                    exec.status === 'completed' ? "bg-charcoal text-white" : "bg-coral/10 text-coral"
                                )}>
                                    {exec.status === 'completed' ? 'Klaar' : 'Bezig'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ─── Team Leaderboard ─────────────────── */}
                <div className="px-4">
                    <h3 className="text-sm font-semibold text-charcoal mb-4">Leaderboard</h3>
                    <div className="bg-white rounded-card border border-warm-100 shadow-soft overflow-hidden">
                        {LEADERBOARD.map((user, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "flex items-center gap-4 p-4",
                                    i !== LEADERBOARD.length - 1 && "border-b border-warm-50"
                                )}
                            >
                                <div className="w-8 h-8 rounded-full bg-coral/10 flex items-center justify-center text-coral text-xs font-bold">
                                    {user.avatar}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-charcoal">{user.name}</p>
                                    <p className="text-2xs text-warm-400">{user.sub}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-charcoal">{user.score}{user.score === 100 ? '%' : ''}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
