'use client';

import { create } from 'zustand';
import type { AIGenerationRequest, AIGenerationResult, SOPStep } from '@/types';
import { generateId } from '@/lib/utils';

/* ============================================
   AI Generation Store — Zustand
   ============================================ */

interface AIState {
    isGenerating: boolean;
    generationProgress: number; // 0-100
    lastResult: AIGenerationResult | null;
    history: AIGenerationRequest[];

    generateSOP: (request: AIGenerationRequest) => Promise<AIGenerationResult>;
    clearHistory: () => void;
    reset: () => void;
}

// ─── Keyword → mock step mapping ────────────

const KEYWORD_STEPS: Record<string, Omit<SOPStep, 'id' | 'media'>[]> = {
    opening: [
        { order: 1, title: 'Alarm uitschakelen en lichten aan', description: 'Schakel het alarmsysteem uit met de dagcode. Zet de hoofdverlichting en noodverlichting aan.', requiresPhoto: false, requiresSignature: false },
        { order: 2, title: 'Klimaat en muziek instellen', description: 'Zet de airconditioning/verwarming op de juiste temperatuur. Start de achtergrondmuziek met een gepaste afspeellijst.', requiresPhoto: false, requiresSignature: false },
        { order: 3, title: 'Kassa opstarten en wisselgeld tellen', description: 'Start het kassasysteem op en tel het wisselgeld. Noteer het startbedrag.', checklist: ['Kassasysteem opgestart', 'Wisselgeld geteld', 'Pinautomaat getest'], requiresPhoto: false, requiresSignature: true, duration: 5 },
        { order: 4, title: 'Tafels en stoelen klaarzetten', description: 'Plaats tafels en stoelen volgens de plattegrond. Controleer of alles schoon en stabiel is.', requiresPhoto: true, requiresSignature: false, duration: 10 },
        { order: 5, title: 'Servicestation vullen', description: 'Vul alle servicestations bij met servetten, bestek, glazen en condimenten.', checklist: ['Servetten gevouwen', 'Bestek gepoetst', 'Glazen gecontroleerd', 'Sausflesjes bijgevuld'], requiresPhoto: false, requiresSignature: false, duration: 10 },
        { order: 6, title: 'Keuken en bar gereedmaken', description: 'Controleer of keuken en bar gereed zijn. Bespreek het dagmenu en specials met het team.', requiresPhoto: false, requiresSignature: false, duration: 5 },
        { order: 7, title: 'Eindcontrole en deur openen', description: 'Loop door de zaak voor een laatste check. Zet het OPEN-bord aan en ontgrendel de deur.', checklist: ['Toiletten schoon', 'Vloer schoon', 'OPEN-bord aan', 'Deur open'], requiresPhoto: false, requiresSignature: true },
    ],
    sluiting: [
        { order: 1, title: 'Laatste gasten uitserveren', description: 'Breng de laatste bestellingen naar de tafel en begin geen nieuwe bestellingen meer op te nemen.', requiresPhoto: false, requiresSignature: false },
        { order: 2, title: 'Kassa afsluiten', description: 'Maak de dagafsluiting en tel de kas. Vergelijk met het kassasysteem en noteer eventuele verschillen.', requiresPhoto: false, requiresSignature: true, duration: 10 },
        { order: 3, title: 'Schoonmaken zaal', description: 'Veeg en dweil de vloer. Reinig alle tafels en stoelen. Leeg de prullenbakken.', checklist: ['Tafels gereinigd', 'Vloer gedweild', 'Prullenbakken geleegd'], requiresPhoto: false, requiresSignature: false, duration: 15 },
        { order: 4, title: 'Koeling controleren', description: 'Controleer dat alle koelkasten en vrieskasten goed dicht zijn en op de juiste temperatuur staan.', warning: 'Koeling moet onder 7°C zijn. Bij afwijking direct melden.', requiresPhoto: true, requiresSignature: true, duration: 5 },
        { order: 5, title: 'Alarm inschakelen en afsluiten', description: 'Controleer of alle ramen en deuren dicht zijn. Schakel het alarm in en sluit af.', checklist: ['Ramen dicht', 'Achterdeur op slot', 'Alarm ingeschakeld', 'Lichten uit'], requiresPhoto: false, requiresSignature: true },
    ],
    keuken: [
        { order: 1, title: 'Werkplek voorbereiden', description: 'Maak je werkplek schoon en verzamel alle benodigde ingrediënten en gereedschappen.', requiresPhoto: false, requiresSignature: false, duration: 5 },
        { order: 2, title: 'Ingrediënten controleren', description: 'Controleer de kwaliteit en houdbaarheidsdatum van alle ingrediënten.', warning: 'Verlopen producten NOOIT gebruiken. Gooi ze direct weg.', requiresPhoto: false, requiresSignature: false },
        { order: 3, title: 'Bereiding starten', description: 'Volg het recept nauwkeurig. Let op temperaturen en bereidingstijden.', tip: 'Gebruik altijd een timer om overbereiding te voorkomen.', requiresPhoto: false, requiresSignature: false, duration: 15 },
        { order: 4, title: 'Kwaliteitscontrole', description: 'Proef en controleer het eindresulaat op smaak, textuur en presentatie.', requiresPhoto: true, requiresSignature: false },
        { order: 5, title: 'Werkplek opruimen', description: 'Ruim je werkplek op. Was alle gebruikte gereedschappen af en desinfecteer het werkblad.', checklist: ['Werkblad schoon', 'Gereedschap afgewassen', 'Afval opgeruimd'], requiresPhoto: false, requiresSignature: false, duration: 5 },
    ],
    schoonmaak: [
        { order: 1, title: 'Schoonmaakmiddelen klaarzetten', description: 'Verzamel alle benodigde schoonmaakmiddelen en beschermingsmiddelen (handschoenen, schort).', warning: 'Meng NOOIT verschillende schoonmaakmiddelen. Dit kan giftige dampen veroorzaken.', requiresPhoto: false, requiresSignature: false },
        { order: 2, title: 'Oppervlakken reinigen', description: 'Reinig alle oppervlakken van boven naar beneden. Gebruik de juiste middelen per materiaal.', checklist: ['Werkbladen gereinigd', 'Apparatuur afgenomen', 'Planken schoongemaakt'], requiresPhoto: false, requiresSignature: false, duration: 15 },
        { order: 3, title: 'Desinfecteren', description: 'Desinfecteer alle contactoppervlakken met goedgekeurd desinfectiemiddel. Laat minimaal 5 minuten inwerken.', tip: 'Gebruik een spray en een schone doek. Nooit dezelfde doek voor meerdere zones.', requiresPhoto: false, requiresSignature: false, duration: 10 },
        { order: 4, title: 'Vloer reinigen', description: 'Veeg los vuil bij elkaar. Dweil de vloer met warm water en vloerreiniging.', requiresPhoto: false, requiresSignature: false, duration: 10 },
        { order: 5, title: 'Afval verwerken', description: 'Leeg alle prullenbakken en afvalbakken. Scheid het afval correct. Breng het naar de container.', checklist: ['Restafval gescheiden', 'GFT apart', 'Glas apart', 'Containers gesloten'], requiresPhoto: false, requiresSignature: false, duration: 5 },
        { order: 6, title: 'Registratie invullen', description: 'Vul het schoonmaakregistratieformulier in met datum, tijd en handtekening.', requiresPhoto: false, requiresSignature: true },
    ],
    haccp: [
        { order: 1, title: 'Persoonlijke hygiëne controleren', description: 'Controleer of alle medewerkers voldoen aan hygiënevoorschriften.', checklist: ['Handen gewassen', 'Werkkleding schoon', 'Haarnet op', 'Geen sieraden'], warning: 'Zieke medewerkers mogen NIET in de keuken werken.', requiresPhoto: false, requiresSignature: true, duration: 3 },
        { order: 2, title: 'Temperaturen meten en registreren', description: 'Meet alle koeling- en vriezertemperaturen. Noteer op het HACCP-formulier.', warning: 'Koeling max 7°C, vriezer max -18°C.', requiresPhoto: true, requiresSignature: true, duration: 5 },
        { order: 3, title: 'THT-data controleren', description: 'Controleer alle producten op houdbaarheid. Verwijder verlopen producten direct.', requiresPhoto: false, requiresSignature: false, duration: 5 },
        { order: 4, title: 'Kerntemperatuur bereidingen', description: 'Meet de kerntemperatuur van bereide producten met een kernthermometer.', warning: 'Kip min. 74°C, gehakt min. 75°C, vis min. 63°C.', requiresPhoto: false, requiresSignature: true, duration: 3 },
    ],
    veiligheid: [
        { order: 1, title: 'Nooduitgangen controleren', description: 'Controleer of alle nooduitgangen vrij en toegankelijk zijn. Controleer de noodverlichting.', checklist: ['Nooduitgang 1 vrij', 'Nooduitgang 2 vrij', 'Noodverlichting werkt'], requiresPhoto: false, requiresSignature: false },
        { order: 2, title: 'Brandblussers controleren', description: 'Controleer of alle brandblussers op hun plek staan en binnen de keuringsdatum vallen.', warning: 'Een verlopen brandblusser kan falen bij brand. Vervang direct.', requiresPhoto: true, requiresSignature: true },
        { order: 3, title: 'EHBO-doos controleren', description: 'Controleer de inhoud van de EHBO-doos en vul ontbrekende items aan.', checklist: ['Pleisters aanwezig', 'Verband aanwezig', 'Handschoenen aanwezig', 'Desinfectans aanwezig'], requiresPhoto: false, requiresSignature: false },
    ],
};

/**
 * Detect keyword from prompt and return matching mock steps.
 */
function detectSteps(prompt: string): Omit<SOPStep, 'id' | 'media'>[] {
    const lower = prompt.toLowerCase();

    for (const [keyword, steps] of Object.entries(KEYWORD_STEPS)) {
        if (lower.includes(keyword)) return steps;
    }

    // Fallback: generic procedure
    return [
        { order: 1, title: 'Voorbereiding', description: 'Verzamel alle benodigde materialen en gereedschappen. Controleer of alles in goede staat is.', requiresPhoto: false, requiresSignature: false, duration: 5 },
        { order: 2, title: 'Uitvoering', description: `Voer de procedure uit zoals beschreven: ${prompt}`, requiresPhoto: false, requiresSignature: false, duration: 10 },
        { order: 3, title: 'Controle', description: 'Controleer het resultaat op kwaliteit en volledigheid.', requiresPhoto: true, requiresSignature: false },
        { order: 4, title: 'Registratie en afsluiting', description: 'Registreer de uitgevoerde werkzaamheden. Ruim de werkplek op en meld eventuele bijzonderheden.', requiresPhoto: false, requiresSignature: true },
    ];
}

/**
 * Generate a mock title from the prompt.
 */
function generateTitle(prompt: string): string {
    // Capitalize first letter and clean up
    const cleaned = prompt.trim().replace(/[.!?]+$/, '');
    if (cleaned.length <= 60) return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    return cleaned.substring(0, 57).trimEnd() + '...';
}

/**
 * Generate mock tags from the prompt.
 */
function generateTags(prompt: string): string[] {
    const lower = prompt.toLowerCase();
    const tags: string[] = [];

    const tagMap: Record<string, string[]> = {
        opening: ['opening', 'dagelijks'],
        sluiting: ['sluiting', 'dagelijks'],
        keuken: ['keuken', 'bereiding'],
        koffie: ['koffie', 'bar'],
        schoonmaak: ['schoonmaak', 'hygiëne'],
        haccp: ['haccp', 'veiligheid', 'verplicht'],
        veiligheid: ['veiligheid', 'controle'],
        training: ['training', 'onboarding'],
        service: ['service', 'gastvrijheid'],
        bar: ['bar', 'dranken'],
    };

    for (const [keyword, kwTags] of Object.entries(tagMap)) {
        if (lower.includes(keyword)) {
            tags.push(...kwTags);
        }
    }

    if (tags.length === 0) tags.push('procedure', 'nieuw');
    return Array.from(new Set(tags)); // deduplicate
}

/**
 * Generate mock equipment from the prompt.
 */
function generateEquipment(prompt: string): string[] {
    const lower = prompt.toLowerCase();
    const equipment: string[] = [];

    if (lower.includes('keuken') || lower.includes('kook')) equipment.push('Schort', 'Haarnet', 'Snijplank');
    if (lower.includes('schoonmaak')) equipment.push('Schoonmaakmiddel', 'Dweil', 'Handschoenen');
    if (lower.includes('koffie') || lower.includes('espresso')) equipment.push('Blindfilter', 'Baristadoek', 'Timer');
    if (lower.includes('haccp') || lower.includes('temperatuur')) equipment.push('Thermometer', 'HACCP-formulieren');
    if (lower.includes('veiligheid')) equipment.push('EHBO-doos', 'Brandblusser checklist');

    if (equipment.length === 0) equipment.push('Pen', 'Checklist');
    return equipment;
}

// ─── Store ──────────────────────────────────

export const useAIStore = create<AIState>((set, get) => ({
    isGenerating: false,
    generationProgress: 0,
    lastResult: null,
    history: [],

    generateSOP: (request) => {
        return new Promise<AIGenerationResult>((resolve) => {
            // Add to history
            set((state) => ({
                history: [...state.history, request],
                isGenerating: true,
                generationProgress: 0,
                lastResult: null,
            }));

            // Animate progress 0 → 100 over ~3 seconds
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 12 + 3; // random jumps 3-15%
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);

                    // Build mock result based on prompt keywords
                    const result: AIGenerationResult = {
                        title: generateTitle(request.prompt),
                        description: `Automatisch gegenereerde procedure op basis van: "${request.prompt}". Controleer en pas aan waar nodig.`,
                        steps: detectSteps(request.prompt),
                        suggestedTags: generateTags(request.prompt),
                        suggestedEquipment: generateEquipment(request.prompt),
                    };

                    set({
                        isGenerating: false,
                        generationProgress: 100,
                        lastResult: result,
                    });

                    resolve(result);
                } else {
                    set({ generationProgress: Math.min(Math.round(progress), 99) });
                }
            }, 200);
        });
    },

    clearHistory: () => set({ history: [] }),

    reset: () =>
        set({
            isGenerating: false,
            generationProgress: 0,
            lastResult: null,
        }),
}));
