import type {
    SOP,
    SOPCategory,
    SOPStep,
    User,
    Execution,
} from '@/types';

/* ============================================
   R4Y-OPS — Mock Data (Nederlands)
   ============================================ */

// ─── Categories ─────────────────────────────

export const categories: SOPCategory[] = [
    {
        id: 'cat-opening',
        name: 'Opening',
        slug: 'opening',
        icon: 'sun',
        color: '#FF5A5F', // Coral
        description: 'Dagelijkse openingsprocedures voor het restaurant',
    },
    {
        id: 'cat-sluiting',
        name: 'Sluiting',
        slug: 'sluiting',
        icon: 'moon',
        color: '#2D2D2D', // Charcoal
        description: 'Sluitingsprocedures en einde-dag taken',
    },
    {
        id: 'cat-keuken',
        name: 'Keuken',
        slug: 'keuken',
        icon: 'flame',
        color: '#FF7E82', // Light Coral
        description: 'Keukenprocessen, bereidingen en onderhoud',
    },
    {
        id: 'cat-bar',
        name: 'Bar',
        slug: 'bar',
        icon: 'coffee',
        color: '#FFA2A5', // Lighter Coral
        description: 'Barwerkzaamheden, dranken en apparatuur',
    },
    {
        id: 'cat-service',
        name: 'Service',
        slug: 'service',
        icon: 'users',
        color: '#FFC6C8', // Pale Coral
        description: 'Gastenservice, klantcontact en bediening',
    },
    {
        id: 'cat-schoonmaak',
        name: 'Schoonmaak',
        slug: 'schoonmaak',
        icon: 'sparkles',
        color: '#4A4A4A', // Mid Charcoal
        description: 'Schoonmaakprotocollen en hygiëne',
    },
    {
        id: 'cat-veiligheid',
        name: 'Veiligheid',
        slug: 'veiligheid',
        icon: 'shield',
        color: '#FF5A5F', // Coral
        description: 'Veiligheidsprotocollen, HACCP en noodprocedures',
    },
    {
        id: 'cat-training',
        name: 'Training',
        slug: 'training',
        icon: 'graduation-cap',
        color: '#64748b', // Slate/Warm
        description: 'Inwerktrajecten, trainingen en certificeringen',
    },
];

// ─── Helper: find category by slug ──────────

function cat(slug: string): SOPCategory {
    return categories.find((c) => c.slug === slug)!;
}

// ─── Current User ───────────────────────────

export const currentUser: User = {
    id: 'user-001',
    name: 'Lisa de Vries',
    email: 'lisa@restaurant-dejong.nl',
    avatar: '/avatars/lisa.jpg',
    role: 'owner',
    permissions: [
        { resource: 'sop', action: 'create' },
        { resource: 'sop', action: 'read' },
        { resource: 'sop', action: 'update' },
        { resource: 'sop', action: 'delete' },
        { resource: 'sop', action: 'execute' },
        { resource: 'team', action: 'create' },
        { resource: 'team', action: 'read' },
        { resource: 'team', action: 'update' },
        { resource: 'team', action: 'delete' },
        { resource: 'analytics', action: 'read' },
        { resource: 'settings', action: 'read' },
        { resource: 'settings', action: 'update' },
    ],
};

const staffMark: User = {
    id: 'user-002',
    name: 'Mark Jansen',
    email: 'mark@restaurant-dejong.nl',
    avatar: '/avatars/mark.jpg',
    role: 'manager',
    permissions: [
        { resource: 'sop', action: 'create' },
        { resource: 'sop', action: 'read' },
        { resource: 'sop', action: 'update' },
        { resource: 'sop', action: 'execute' },
        { resource: 'team', action: 'read' },
        { resource: 'analytics', action: 'read' },
    ],
};

const staffSophie: User = {
    id: 'user-003',
    name: 'Sophie Bakker',
    email: 'sophie@restaurant-dejong.nl',
    role: 'staff',
    permissions: [
        { resource: 'sop', action: 'read' },
        { resource: 'sop', action: 'execute' },
    ],
};

// ─── SOPs ───────────────────────────────────

export const sops: SOP[] = [
    // ── 1. Opening Restaurant ─────────────────
    {
        id: 'sop-001',
        slug: 'opening-restaurant',
        title: 'Opening Restaurant',
        description:
            'Complete dagelijkse openingsprocedure van terras tot keuken. Alles om het restaurant klaar te maken voor de eerste gasten.',
        category: cat('opening'),
        tags: ['dagelijks', 'opening', 'checklist', 'terras'],
        steps: [
            {
                id: 's001-01',
                order: 1,
                title: 'Alarm uitschakelen en verlichting aan',
                description:
                    'Schakel het alarmsysteem uit met je persoonlijke code. Zet de hoofdverlichting aan via het paneel naast de ingang.',
                media: [
                    { id: 'm001-01', type: 'image', url: '/media/alarm-paneel.jpg', caption: 'Alarmpaneel bij de ingang' },
                ],
                tip: 'Controleer altijd of de code geaccepteerd is voordat je verder gaat — bij drie foute pogingen wordt de beveiliging gebeld.',
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's001-02',
                order: 2,
                title: 'Terras klaarzetten',
                description:
                    'Plaats de terrasmeubilair uit het magazijn. Veeg de stoelen en tafels schoon met een vochtige doek. Zet de parasols open bij verwacht zonnig weer.',
                media: [
                    { id: 'm001-02', type: 'image', url: '/media/terras-setup.jpg', caption: 'Terrasindeling' },
                ],
                checklist: [
                    'Tafels geplaatst volgens plattegrond',
                    'Stoelen schoongeveegd',
                    'Asbakken op elke tafel',
                    'Menukaarten geplaatst',
                ],
                requiresPhoto: true,
                requiresSignature: false,
            },
            {
                id: 's001-03',
                order: 3,
                title: 'Kassa opstarten en wisselgeld tellen',
                description:
                    'Start het kassasysteem op en tel het wisselgeld in de lade. Noteer het startbedrag op het dagformulier.',
                media: [
                    { id: 'm001-03', type: 'image', url: '/media/kassa.jpg', caption: 'Kassa opstarten' },
                ],
                checklist: [
                    'Kassasysteem opgestart',
                    'Wisselgeld geteld en genoteerd',
                    'Pinautomaat aangezet en getest',
                ],
                requiresPhoto: false,
                requiresSignature: true,
                duration: 5,
            },
            {
                id: 's001-04',
                order: 4,
                title: 'Keukenapparatuur aanzetten',
                description:
                    'Zet de oven, salamander, frituur en vaatwasser aan. Controleer de gasaansluiting en ventilatie.',
                media: [
                    { id: 'm001-04', type: 'image', url: '/media/keuken-apparatuur.jpg', caption: 'Keukenapparatuur controleren' },
                ],
                warning: 'Controleer altijd de gasaansluiting op lekkage voordat je de apparatuur aanzet. Bij gaslucht: verlaat direct het pand en bel 112.',
                requiresPhoto: false,
                requiresSignature: false,
                duration: 5,
            },
            {
                id: 's001-05',
                order: 5,
                title: 'Koeling temperatuur controleren',
                description:
                    'Meet en noteer de temperatuur van alle koelkasten en vrieskasten. Controleer of alles binnen HACCP-normen valt.',
                media: [
                    { id: 'm001-05', type: 'image', url: '/media/temp-check.jpg', caption: 'Temperatuurregistratie' },
                ],
                warning: 'Koeling moet onder 7°C zijn, vriezer onder -18°C. Bij afwijking: meld direct aan de manager.',
                checklist: [
                    'Koelkast 1: temperatuur genoteerd',
                    'Koelkast 2: temperatuur genoteerd',
                    'Vriezer: temperatuur genoteerd',
                    'Alle producten binnen THT-datum',
                ],
                requiresPhoto: true,
                requiresSignature: true,
                duration: 10,
            },
            {
                id: 's001-06',
                order: 6,
                title: 'Mise en place bediening',
                description:
                    'Vul alle serviceposten bij: servetten, bestek, glazen, sauzen en condimenten. Controleer de menukaarten op dagaanbiedingen.',
                media: [
                    { id: 'm001-06', type: 'image', url: '/media/mise-en-place.jpg', caption: 'Servicepost vullen' },
                ],
                checklist: [
                    'Servetten gevouwen en geplaatst',
                    'Bestek gepoetst en ingerold',
                    'Glazen gecontroleerd op vlekken',
                    'Sausflesjes bijgevuld',
                    'Peper & zoutvaatjes gevuld',
                ],
                requiresPhoto: false,
                requiresSignature: false,
                duration: 10,
            },
            {
                id: 's001-07',
                order: 7,
                title: 'Muziek en sfeer instellen',
                description:
                    'Zet de achtergrondmuziek aan via de Sonos-app. Stel de juiste afspeellijst in voor het dagdeel. Dim de verlichting naar het juiste niveau.',
                media: [
                    { id: 'm001-07', type: 'image', url: '/media/muziek-app.jpg', caption: 'Sfeer instellen' },
                ],
                tip: 'Gebruik de afspeellijst "Lunch Chill" voor de middag en "Avond Sfeer" vanaf 17:00.',
                requiresPhoto: false,
                requiresSignature: false,
                duration: 2,
            },
            {
                id: 's001-08',
                order: 8,
                title: 'Eindcontrole en deur openen',
                description:
                    'Loop door de zaak en controleer de algehele uitstraling. Zet het OPEN-bord aan en ontgrendel de voordeur.',
                media: [
                    { id: 'm001-08', type: 'image', url: '/media/open-sign.jpg', caption: 'Restaurant is open' },
                ],
                checklist: [
                    'Toiletten gecontroleerd en schoon',
                    'Vloer schoon en droog',
                    'OPEN-bord aanstaat',
                    'Voordeur ontgrendeld',
                ],
                requiresPhoto: false,
                requiresSignature: true,
                duration: 5,
            },
        ],
        metadata: {
            equipment: ['Kassasysteem', 'Thermometer', 'Schoonmaakmiddelen', 'Sonos-app'],
            location: 'Hele restaurant',
            frequency: 'daily',
            timeOfDay: 'opening',
            certifications: ['HACCP'],
        },
        createdAt: '2024-11-01T08:00:00Z',
        updatedAt: '2025-02-10T09:15:00Z',
        createdBy: currentUser,
        version: 4,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 45,
        difficulty: 'beginner',
    },

    // ── 2. Espresso Machine Onderhoud ─────────
    {
        id: 'sop-002',
        slug: 'espresso-machine-onderhoud',
        title: 'Espresso Machine Onderhoud',
        description:
            'Dagelijks onderhoud van de La Marzocca espressomachine. Goed onderhoud zorgt voor constante koffiekwaliteit en verlengt de levensduur.',
        category: cat('bar'),
        tags: ['dagelijks', 'koffie', 'onderhoud', 'bar'],
        steps: [
            {
                id: 's002-01',
                order: 1,
                title: 'Blindfilter backflush uitvoeren',
                description:
                    'Plaats het blindfilter in de portafilter. Voeg een theelepel reinigingsmiddel toe. Start de spoelcyclus drie keer gedurende 10 seconden.',
                media: [
                    { id: 'm002-01', type: 'image', url: '/media/blindfilter.jpg', caption: 'Blindfilter met reiniger' },
                    { id: 'm002-01b', type: 'video', url: 'https://assets.mixkit.co/videos/preview/mixkit-barista-hands-cleaning-espresso-machine-42415-large.mp4', caption: 'Backflush demonstratie' },
                ],
                warning: 'Gebruik alleen goedgekeurd reinigingsmiddel. Nooit afwasmiddel gebruiken — dit beschadigt de afdichtingen.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's002-02',
                order: 2,
                title: 'Doucheplaatjes en groepen reinigen',
                description:
                    'Verwijder de doucheplaatjes met de speciale schroevendraaier. Week ze 15 minuten in warm water met reinigingsmiddel. Borstel de groepkoppen schoon.',
                media: [
                    { id: 'm002-02', type: 'image', url: '/media/doucheplaatje.jpg', caption: 'Doucheplaatje verwijderen' },
                ],
                tip: 'Gebruik een oude tandenborstel voor de moeilijk bereikbare hoeken van de groepkop.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's002-03',
                order: 3,
                title: 'Stoompijp reinigen',
                description:
                    'Purge de stoompijp met een korte stoomstoot. Veeg de buitenkant schoon met een vochtige barista-doek. Controleer of het gaatje niet verstopt is.',
                media: [
                    { id: 'm002-03', type: 'image', url: '/media/stoompijp.jpg', caption: 'Stoompijp schoonmaken' },
                ],
                warning: 'Pas op voor hete stoom — houd altijd voldoende afstand bij het purgen.',
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's002-04',
                order: 4,
                title: 'Waterreservoir en lekbak legen',
                description:
                    'Leeg de lekbak en spoel deze om met schoon water. Controleer het waterniveau in het reservoir en vul bij indien nodig met gefilterd water.',
                media: [
                    { id: 'm002-04', type: 'image', url: '/media/mise-en-place.jpg', caption: 'Lekbak legen' },
                ],
                checklist: [
                    'Lekbak geleegd en gespoeld',
                    'Waterniveau gecontroleerd',
                    'Waterfilter gecontroleerd (maandelijks vervangen)',
                ],
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's002-05',
                order: 5,
                title: 'Molen kalibreren en reinigen',
                description:
                    'Borstel de molen schoon met de speciale borstel. Trek een proefshot en controleer de extractietijd (25-30 seconden voor 30ml). Stel de maalgraad bij indien nodig.',
                media: [
                    { id: 'm002-05a', type: 'image', url: '/media/bestelsysteem.jpg', caption: 'Molen schoonborstelen' },
                    { id: 'm002-05b', type: 'image', url: '/media/kerntemperatuur.jpg', caption: 'Extractietijd controleren' },
                ],
                tip: 'Noteer de maalstand in het logboek zodat de volgende barista weet waar je geëindigd bent.',
                checklist: [
                    'Molen geborsteld',
                    'Proefshot getrokken',
                    'Extractietijd: 25-30 sec',
                    'Maalstand genoteerd',
                ],
                requiresPhoto: true,
                requiresSignature: false,
                duration: 5,
            },
        ],
        metadata: {
            equipment: ['Blindfilter', 'Reinigingsmiddel', 'Baristadoek', 'Molenborstel', 'Timer'],
            location: 'Bar',
            frequency: 'daily',
            timeOfDay: 'closing',
        },
        createdAt: '2024-12-05T14:00:00Z',
        updatedAt: '2025-01-28T16:30:00Z',
        createdBy: staffMark,
        version: 2,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 15,
        difficulty: 'intermediate',
    },

    // ── 3. Sluiting Keuken ───────────────────
    {
        id: 'sop-003',
        slug: 'sluiting-keuken',
        title: 'Sluiting Keuken',
        description:
            'Volledige sluitingsprocedure voor de keuken. Van schoonmaken tot het veilig afsluiten van alle apparatuur.',
        category: cat('sluiting'),
        tags: ['dagelijks', 'sluiting', 'keuken', 'schoonmaak'],
        roles: ['Kitchen Manager', 'Chef de Partie', 'Commis Chef'],
        chapters: [
            {
                id: 'ch003-01',
                title: 'Schoonmaak & Hygiëne',
                steps: []
            }
        ],
        steps: [
            {
                id: 's003-01',
                order: 1,
                title: 'Werkbladen en snijplanken reinigen',
                description:
                    'Reinig alle werkbladen en snijplanken met warm water en desinfectiemiddel. Gebruik kleurgecodeerde doeken per werkgebied.',
                media: [
                    { id: 'm003-01', type: 'image', url: '/media/keuken-apparatuur.jpg', caption: 'Keuken sluiting' },
                    { id: 'm003-01b', type: 'image', url: '/media/schoonmaak-protocol.jpg', caption: 'Werkbladen desinfecteren' },
                ],
                warning: 'Gebruik altijd de juiste kleur snijplank: groen voor groenten, rood voor vlees, blauw voor vis.',
                duration: 10,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's003-02',
                order: 2,
                title: 'Voorraden opbergen en labelen',
                description:
                    'Berg alle resterende mise en place op in afgedekte bakken. Label elke bak met product, datum en naam. Plaats in de koeling volgens FIFO-principe.',
                media: [
                    { id: 'm003-02', type: 'image', url: '/media/labelen.jpg', caption: 'Correct labelen van bakken' },
                ],
                checklist: [
                    'Alle bakken afgedekt',
                    'Labels met datum en naam',
                    'FIFO-principe toegepast',
                    'Rauwe producten onder bereide producten',
                ],
                tip: 'Bereid alvast labels voor de volgende dag zodat de ochtendploeg sneller kan starten.',
                duration: 10,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's003-03',
                order: 3,
                title: 'Frituur filteren of verversen',
                description:
                    'Filter het frituurvet door een zeef in een schone pan. Vervang het vet als het donker of schuimend is. Reinig de friteuse aan de buitenzijde.',
                media: [
                    { id: 'm003-03', type: 'image', url: '/media/frituur-filter.jpg', caption: 'Frituurvet filteren' },
                ],
                warning: 'Laat het vet eerst afkoelen tot onder 50°C voordat je het filtert. Heet vet veroorzaakt ernstige brandwonden.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's003-04',
                order: 4,
                title: 'Vloer dweilen en afvoer reinigen',
                description:
                    'Veeg eerst los vuil bij elkaar. Dweil de vloer met warm water en vloerreiniging. Reinig de vloerputafvoer en verwijder vetophoping.',
                media: [
                    { id: 'm003-04', type: 'image', url: '/media/vloer-dweilen.jpg', caption: 'Vloer dweilen' },
                ],
                checklist: [
                    'Vloer geveegd',
                    'Vloer gedweild',
                    'Afvoerputje gereinigd',
                    'Geen gladde plekken',
                ],
                requiresPhoto: false,
                requiresSignature: false,
                duration: 10,
            },
            {
                id: 's003-05',
                order: 5,
                title: 'Apparatuur uitzetten en controleren',
                description:
                    'Zet alle apparatuur uit: oven, salamander, frituur, magnetron. Controleer dat alle pitten en gasbranders gedoofd zijn.',
                media: [
                    { id: 'm003-05', type: 'image', url: '/media/apparatuur-uit.jpg', caption: 'Apparatuur uitschakelen' },
                ],
                warning: 'Controleer tweemaal of de gaskraan dicht is. Een openstaande gaskraan vormt direct brandgevaar.',
                checklist: [
                    'Oven uit',
                    'Salamander uit',
                    'Frituur uit',
                    'Gasbranders gecontroleerd',
                    'Vaatwasser uit',
                    'Afzuiging uit',
                ],
                requiresPhoto: false,
                requiresSignature: true,
                duration: 5,
            },
            {
                id: 's003-06',
                order: 6,
                title: 'Eindcontrole en sleuteloverdracht',
                description:
                    'Loop nog een keer door de keuken. Controleer dat alles schoon en veilig is. Sluit de keukendeur af en draag de sleutels over.',
                media: [
                    { id: 'm003-06', type: 'image', url: '/media/open-sign.jpg', caption: 'Eindcontrole keuken' },
                ],
                checklist: [
                    'Alle lichten uit',
                    'Koeling draait correct',
                    'Deur op slot',
                    'Sleutels overgedragen',
                ],
                requiresPhoto: false,
                requiresSignature: true,
            },
        ],
        metadata: {
            equipment: ['Desinfectiemiddel', 'Kleurgecodeerde doeken', 'Dweil', 'Labels'],
            location: 'Keuken',
            frequency: 'daily',
            timeOfDay: 'closing',
            certifications: ['HACCP'],
        },
        createdAt: '2024-11-10T10:00:00Z',
        updatedAt: '2025-02-05T20:00:00Z',
        createdBy: currentUser,
        version: 3,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 30,
        difficulty: 'intermediate',
    },

    // ── 4. Klantengesprek Protocol ────────────
    {
        id: 'sop-004',
        slug: 'klantengesprek-protocol',
        title: 'Klantengesprek Protocol',
        description:
            'Richtlijnen voor professioneel klantcontact: van begroeting tot afscheid. Geschikt voor alle medewerkers in de bediening.',
        category: cat('service'),
        tags: ['service', 'communicatie', 'gastvrijheid', 'klachten'],
        steps: [
            {
                id: 's004-01',
                order: 1,
                title: 'Gastvrij begroeten binnen 30 seconden',
                description:
                    'Maak oogcontact en begroet de gast zodra zij binnenkomen, idealiter binnen 30 seconden. Gebruik een warme, persoonlijke begroeting. Vermijd standaardzinnen als "Hoi, met hoeveel zijn jullie?"',
                media: [
                    { id: 'm004-01', type: 'image', url: '/media/begroeting.jpg', caption: 'Warme begroeting' },
                ],
                tip: '"Goedenavond, welkom! Wat fijn dat u er bent." klinkt veel beter dan "Tafel voor twee?"',
                duration: 1,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's004-02',
                order: 2,
                title: 'Actief luisteren en aanbevelingen doen',
                description:
                    'Luister aandachtig naar de wensen van de gast. Stel open vragen om voorkeuren te ontdekken. Doe gerichte aanbevelingen op basis van hun smaak en het dagaanbod.',
                media: [
                    { id: 'm004-02', type: 'image', url: '/media/training-protocol.jpg', caption: 'Klantcontact training' },
                ],
                checklist: [
                    'Allergieën en dieetwensen gevraagd',
                    'Dagschotel en specials benoemd',
                    'Wijnadvies aangeboden (indien gepast)',
                ],
                tip: 'Schrijf allergieën altijd op en communiceer deze duidelijk aan de keuken. Vertrouw niet op je geheugen.',
                duration: 3,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's004-03',
                order: 3,
                title: 'Klacht professioneel afhandelen',
                description:
                    'Blijf kalm en luister eerst volledig naar de klacht zonder te onderbreken. Toon empathie en bied een concrete oplossing aan. Informeer altijd de manager bij serieuze klachten.',
                media: [
                    { id: 'm004-03', type: 'image', url: '/media/klacht-protocol.jpg', caption: 'Klachtafhandeling stappen' },
                ],
                checklist: [
                    'Gast laten uitpraten',
                    'Excuses aangeboden',
                    'Concrete oplossing geboden',
                    'Manager geïnformeerd (bij escalatie)',
                ],
                warning: 'Ga nooit in discussie met een gast. Bij agressief gedrag: schakel direct de manager in.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's004-04',
                order: 4,
                title: 'Warm afscheid nemen',
                description:
                    'Bedank de gast persoonlijk voor het bezoek. Loop mee naar de deur als het niet te druk is. Nodig ze uit om terug te komen.',
                media: [
                    { id: 'm004-04', type: 'image', url: '/media/begroeting.jpg', caption: 'Warm afscheid' },
                ],
                tip: 'Onthoud namen van vaste gasten. Persoonlijk afscheid nemen maakt een enorm verschil in gastbeleving.',
                duration: 1,
                requiresPhoto: false,
                requiresSignature: false,
            },
        ],
        metadata: {
            equipment: ['Notitieblokje', 'Pen'],
            location: 'Restaurant zaal',
            frequency: 'as-needed',
            timeOfDay: 'service',
        },
        createdAt: '2025-01-05T11:00:00Z',
        updatedAt: '2025-02-12T14:00:00Z',
        createdBy: currentUser,
        version: 2,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 10,
        difficulty: 'beginner',
    },

    // ── 5. HACCP Controle ─────────────────────
    {
        id: 'sop-005',
        slug: 'haccp-controle',
        title: 'HACCP Controle',
        description:
            'Dagelijkse HACCP-controle conform wettelijke voedselveiligheidseisen. Verplicht voor alle horecabedrijven.',
        category: cat('veiligheid'),
        tags: ['haccp', 'veiligheid', 'verplicht', 'dagelijks', 'controle'],
        steps: [
            {
                id: 's005-01',
                order: 1,
                title: 'Persoonlijke hygiëne controleren',
                description:
                    'Controleer of alle keukenpersoneel voldoet aan de hygiënevoorschriften voordat zij aan het werk gaan.',
                media: [
                    { id: 'm005-01', type: 'image', url: '/media/hygiene-check.jpg', caption: 'Hygiëne checklist' },
                ],
                checklist: [
                    'Handen gewassen (20 seconden met zeep)',
                    'Schone werkkleding aan',
                    'Haarnet/koksmuts op',
                    'Geen sieraden of horloge',
                    'Nagels kort en schoon',
                    'Geen open wonden (of afgedekt met blauw pleister)',
                ],
                warning: 'Medewerkers met buikgriep, diarree of overgeven mogen NIET in de keuken werken. Stuur hen direct naar huis.',
                requiresPhoto: false,
                requiresSignature: true,
                duration: 3,
            },
            {
                id: 's005-02',
                order: 2,
                title: 'Koeltemperaturen registreren',
                description:
                    'Meet de temperatuur van alle koelkasten en vrieskasten met een gekalibreerde thermometer. Noteer de waarden op het HACCP-registratieformulier.',
                media: [
                    { id: 'm005-02', type: 'image', url: '/media/thermometer.jpg', caption: 'Gekalibreerde thermometer' },
                ],
                warning: 'Koeling: max 7°C. Vriezer: max -18°C. Bij overschrijding direct actie ondernemen en manager informeren.',
                checklist: [
                    'Koeling 1: ___°C',
                    'Koeling 2: ___°C',
                    'Vriezer 1: ___°C',
                    'Vriezer 2: ___°C',
                ],
                requiresPhoto: true,
                requiresSignature: true,
                duration: 5,
            },
            {
                id: 's005-03',
                order: 3,
                title: 'THT-data controleren',
                description:
                    'Controleer alle producten in koeling en droogopslag op houdbaarheid. Verwijder verlopen producten onmiddellijk.',
                media: [
                    { id: 'm005-03', type: 'image', url: '/media/labels.jpg', caption: 'THT controle' },
                ],
                checklist: [
                    'Koeling gecontroleerd op THT',
                    'Droogopslag gecontroleerd',
                    'Verlopen producten verwijderd',
                    'FIFO-principe gecontroleerd',
                ],
                warning: 'Verlopen producten NOOIT serveren, ook niet als ze er nog goed uitzien. Gooi ze direct weg en registreer de verspilling.',
                requiresPhoto: false,
                requiresSignature: false,
                duration: 5,
            },
            {
                id: 's005-04',
                order: 4,
                title: 'Ontvangst goederen controleren',
                description:
                    'Controleer bij elke levering de temperatuur van gekoelde producten, de verpakking op beschadigingen en de THT-data. Weiger producten die niet aan de eisen voldoen.',
                media: [
                    { id: 'm005-04', type: 'image', url: '/media/goods-reception.jpg', caption: 'Goederenontvangst controle' },
                ],
                checklist: [
                    'Temperatuur gekoelde producten: max 7°C',
                    'Verpakkingen intact',
                    'THT-data voldoende ver',
                    'Leverbon klopt met bestelling',
                ],
                tip: 'Neem foto\'s van afwijkende leveringen als bewijs voor de leverancier.',
                requiresPhoto: true,
                requiresSignature: true,
                duration: 3,
            },
            {
                id: 's005-05',
                order: 5,
                title: 'Kerntemperatuur bereidingen meten',
                description:
                    'Meet de kerntemperatuur van bereide producten (vlees, vis, sauzen). Registreer de waarden op het formulier.',
                media: [
                    { id: 'm005-05', type: 'image', url: '/media/kerntemperatuur.jpg', caption: 'Kerntemperatuur meten' },
                ],
                warning: 'Minimale kerntemperatuur: kip 74°C, gehakt 75°C, vis 63°C. Bij twijfel: opnieuw verhitten.',
                requiresPhoto: false,
                requiresSignature: true,
                duration: 2,
            },
            {
                id: 's005-06',
                order: 6,
                title: 'Schoonmaakregistratie invullen',
                description:
                    'Vul het dagelijkse schoonmaakregistratieformulier in. Controleer of alle zones zijn schoongemaakt volgens het schema.',
                media: [
                    { id: 'm005-06', type: 'image', url: '/media/schoonmaak-protocol.jpg', caption: 'Schoonmaakregistratie' },
                ],
                checklist: [
                    'Werkbladen gereinigd',
                    'Apparatuur schoongemaakt',
                    'Vloer gedweild',
                    'Sanitair schoongemaakt',
                    'Afval verwijderd',
                ],
                requiresPhoto: false,
                requiresSignature: true,
                duration: 2,
            },
            {
                id: 's005-07',
                order: 7,
                title: 'Ongediertepreventie controleren',
                description:
                    'Controleer de lokdozen en vallen op activiteit. Controleer of ramen en deuren goed sluiten. Meld eventuele signalen direct aan het bestrijdingsbedrijf.',
                media: [
                    { id: 'm005-07', type: 'image', url: '/media/ongedierte-check.jpg', caption: 'Lokdozen controleren' },
                ],
                checklist: [
                    'Lokdozen gecontroleerd',
                    'Ramen/deuren sluiten goed',
                    'Geen sporen van ongedierte',
                    'Afvalcontainers goed afgesloten',
                ],
                tip: 'Houd een logboek bij van alle signaleringen. Dit is verplicht bij HACCP-audits.',
                requiresPhoto: false,
                requiresSignature: false,
            },
        ],
        metadata: {
            equipment: ['Gekalibreerde thermometer', 'HACCP-formulieren', 'Kernthermometer', 'Desinfectiemiddel'],
            location: 'Keuken & opslagruimtes',
            frequency: 'daily',
            timeOfDay: 'opening',
            certifications: ['HACCP', 'Voedselveiligheid niveau 1'],
        },
        createdAt: '2024-10-01T09:00:00Z',
        updatedAt: '2025-02-15T08:00:00Z',
        createdBy: currentUser,
        version: 6,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 20,
        difficulty: 'advanced',
    },

    // ── 6. Besteller Functie ──────────────────
    {
        id: 'sop-006',
        slug: 'besteller-functie',
        title: 'Besteller Functie',
        description:
            'Complete handleiding voor de bestelfunctie: leveranciersbeheer, voorraadcontrole, bestellingen plaatsen en ontvangen. Eenmalige training voor nieuwe bestelverantwoordelijken.',
        category: cat('training'),
        tags: ['training', 'bestellen', 'voorraad', 'leveranciers', 'eenmalig'],
        steps: [
            {
                id: 's006-01',
                order: 1,
                title: 'Kennismaken met het bestelsysteem',
                description:
                    'Log in op het voorraadbeheersysteem (MarketMan/Apicbase). Maak jezelf vertrouwd met de interface: producten, leveranciers en bestelhistorie.',
                media: [
                    { id: 'm006-01', type: 'image', url: '/media/bestelsysteem.jpg', caption: 'Bestelsysteem overzicht' },
                ],
                tip: 'Sla de inloggegevens op in de wachtwoordmanager, niet op een plakbriefje.',
                duration: 10,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-02',
                order: 2,
                title: 'Leveranciersoverzicht bestuderen',
                description:
                    'Bekijk de lijst met vastgelegde leveranciers. Noteer contactgegevens, levertijden, minimale bestel hoeveelheden en betaalcondities.',
                media: [
                    { id: 'm006-02', type: 'image', url: '/media/leveranciers.jpg', caption: 'Leverancierslijst' },
                ],
                checklist: [
                    'Groente & fruit leverancier genoteerd',
                    'Vlees & vis leverancier genoteerd',
                    'Zuivel leverancier genoteerd',
                    'Droog & houdbaar leverancier genoteerd',
                    'Dranken leverancier genoteerd',
                    'Non-food leverancier genoteerd',
                ],
                duration: 10,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-03',
                order: 3,
                title: 'Voorraadcontrole uitvoeren',
                description:
                    'Loop fysiek door de droogopslag, koeling en vriezer. Tel de voorraden en vergelijk met het systeem. Noteer afwijkingen.',
                media: [
                    { id: 'm006-03', type: 'image', url: '/media/voorraad-tellen.jpg', caption: 'Voorraad inventarisatie' },
                ],
                checklist: [
                    'Droogopslag geteld',
                    'Koeling geteld',
                    'Vriezer geteld',
                    'Afwijkingen genoteerd',
                ],
                tip: 'Plan de voorraadcontrole altijd vóór een leverdag, zo bestel je nooit te veel of te weinig.',
                duration: 15,
                requiresPhoto: true,
                requiresSignature: false,
            },
            {
                id: 's006-04',
                order: 4,
                title: 'Par-levels begrijpen',
                description:
                    'Bestudeer de par-levels (minimumvoorraden) per product. Dit zijn de hoeveelheden die altijd op voorraad moeten zijn. Par-levels zijn gebaseerd op gemiddeld verbruik.',
                media: [
                    { id: 'm006-04', type: 'image', url: '/media/par-levels.jpg', caption: 'Par-level overzicht' },
                ],
                tip: 'Par-levels moeten seizoensgebonden worden aangepast. Zomer = meer dranken, winter = meer soepen.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-05',
                order: 5,
                title: 'Bestelling samenstellen',
                description:
                    'Vergelijk de huidige voorraad met de par-levels. Maak een bestellijst aan per leverancier. Let op de levertijden en plan vooruit voor weekenden en feestdagen.',
                media: [
                    { id: 'm006-05', type: 'image', url: '/media/bestelsysteem.jpg', caption: 'Bestelling samenstellen' },
                ],
                checklist: [
                    'Voorraad vergeleken met par-levels',
                    'Bestellijst per leverancier gemaakt',
                    'Rekening gehouden met levertijden',
                    'Weekend/feestdagen meegerekend',
                ],
                duration: 10,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-06',
                order: 6,
                title: 'Bestelling plaatsen bij leverancier',
                description:
                    'Plaats de bestelling via het systeem of per telefoon/e-mail bij de leverancier. Bevestig altijd de leverdatum en -tijd. Bewaar de bevestiging.',
                media: [
                    { id: 'm006-06', type: 'image', url: '/media/muziek-app.jpg', caption: 'Bestelling plaatsen' },
                ],
                tip: 'Bestel speciale items (seizoensproducten, import) altijd min. 48 uur van tevoren.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-07',
                order: 7,
                title: 'Levering ontvangen en controleren',
                description:
                    'Controleer de levering aan de hand van de leverbon. Tel de aantallen, controleer de kwaliteit en meet de temperatuur van gekoelde producten.',
                media: [
                    { id: 'm006-07', type: 'image', url: '/media/levering-ontvangen.jpg', caption: 'Leveringscontrole' },
                ],
                warning: 'Weiger producten die niet aan de kwaliteitseisen voldoen. Noteer weigeringen op de leverbon en neem foto\'s als bewijs.',
                checklist: [
                    'Aantallen kloppen met leverbon',
                    'Kwaliteit is goed',
                    'Temperatuur gekoelde producten gecontroleerd',
                    'Verpakkingen intact',
                    'Leverbon getekend',
                ],
                requiresPhoto: true,
                requiresSignature: true,
                duration: 5,
            },
            {
                id: 's006-08',
                order: 8,
                title: 'Producten opslaan volgens FIFO',
                description:
                    'Sla de ontvangen producten op volgens het FIFO-principe (First In, First Out). Nieuwe producten achter de bestaande plaatsen. Label alle producten met ontvangstdatum.',
                media: [
                    { id: 'm006-08', type: 'image', url: '/media/fifo.jpg', caption: 'FIFO opslag' },
                ],
                checklist: [
                    'Producten gelabeld met datum',
                    'FIFO-principe toegepast',
                    'Koeling correct georganiseerd',
                    'Droogopslag georganiseerd',
                ],
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-09',
                order: 9,
                title: 'Voorraad bijwerken in het systeem',
                description:
                    'Verwerk de ontvangen producten in het voorraadbeheersysteem. Pas de voorraadstanden aan en controleer of het systeem klopt met de werkelijkheid.',
                media: [
                    { id: 'm006-09', type: 'image', url: '/media/bestelsysteem.jpg', caption: 'Voorraad bijwerken' },
                ],
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-10',
                order: 10,
                title: 'Facturen controleren en archiveren',
                description:
                    'Vergelijk de factuur met de leverbon en de bestelling. Meld af wijkingen aan de manager. Archiveer de factuur digitaal en fysiek.',
                media: [
                    { id: 'm006-10', type: 'image', url: '/media/leveranciers.jpg', caption: 'Factuurcontrole' },
                ],
                checklist: [
                    'Factuur vergeleken met leverbon',
                    'Prijzen kloppen',
                    'Hoeveelheden kloppen',
                    'Factuur gearchiveerd',
                ],
                tip: 'Gebruik een rode map voor openstaande facturen en een groene map voor betaalde.',
                duration: 5,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-11',
                order: 11,
                title: 'Verspillingsregistratie',
                description:
                    'Registreer dagelijks de voedselverspilling. Categoriseer per reden: bederf, bereidingsverlies, retour, of overproductie. Analyseer wekelijks de trends.',
                media: [
                    { id: 'm006-11', type: 'image', url: '/media/verspilling.jpg', caption: 'Verspillingsregistratie formulier' },
                ],
                tip: 'Bespreek de verspillingscijfers in het wekelijks teamoverleg. Kleine verbeteringen leveren grote besparingen op.',
                duration: 3,
                requiresPhoto: false,
                requiresSignature: false,
            },
            {
                id: 's006-12',
                order: 12,
                title: 'Evaluatie en overdracht',
                description:
                    'Bespreek na de eerste zelfstandige bestellronde je ervaringen met de manager. Stel eventuele verbeteringen voor aan de par-levels of leveranciersselectie.',
                media: [
                    { id: 'm006-12', type: 'image', url: '/media/training-protocol.jpg', caption: 'Evaluatiegesprek' },
                ],
                checklist: [
                    'Eerste bestelling zelfstandig geplaatst',
                    'Evaluatie met manager gepland',
                    'Aantekeningen gemaakt',
                    'Vertrouwen in het proces',
                ],
                requiresPhoto: false,
                requiresSignature: true,
                duration: 2,
            },
        ],
        metadata: {
            equipment: ['Laptop/tablet', 'Bestelsysteem login', 'Thermometer', 'Labels', 'Pen'],
            location: 'Kantoor, opslag & keuken',
            frequency: 'once',
            timeOfDay: 'any',
            certifications: ['HACCP'],
        },
        createdAt: '2025-01-20T10:00:00Z',
        updatedAt: '2025-02-14T15:00:00Z',
        createdBy: currentUser,
        version: 1,
        isPublished: true,
        language: 'nl',
        estimatedDuration: 60,
        difficulty: 'intermediate',
    },
];

// ─── Active Executions ──────────────────────

export const activeExecutions: Execution[] = [
    {
        id: 'exec-001',
        sopId: 'sop-001',
        sop: sops[0],
        startedAt: '2025-02-17T07:30:00Z',
        status: 'in-progress',
        currentStepIndex: 4,
        completedSteps: [
            {
                stepId: 's001-01',
                completedAt: '2025-02-17T07:32:00Z',
            },
            {
                stepId: 's001-02',
                completedAt: '2025-02-17T07:40:00Z',
                photos: ['/uploads/terras-2025-02-17.jpg'],
            },
            {
                stepId: 's001-03',
                completedAt: '2025-02-17T07:45:00Z',
                notes: 'Wisselgeld: €150,00',
            },
            {
                stepId: 's001-04',
                completedAt: '2025-02-17T07:50:00Z',
            },
        ],
        assignedTo: staffSophie,
        notes: 'Ochtendshift — terras is open gezet ondanks lichte bewolking.',
    },
    {
        id: 'exec-002',
        sopId: 'sop-005',
        sop: sops[4],
        startedAt: '2025-02-16T08:00:00Z',
        completedAt: '2025-02-16T08:18:00Z',
        status: 'completed',
        currentStepIndex: 6,
        completedSteps: [
            {
                stepId: 's005-01',
                completedAt: '2025-02-16T08:03:00Z',
                notes: 'Team volledig aanwezig, iedereen voldoet aan hygiëneregels.',
            },
            {
                stepId: 's005-02',
                completedAt: '2025-02-16T08:07:00Z',
                photos: ['/uploads/temp-log-2025-02-16.jpg'],
                notes: 'Koeling 1: 4°C, Koeling 2: 5°C, Vriezer 1: -20°C, Vriezer 2: -19°C',
            },
            {
                stepId: 's005-03',
                completedAt: '2025-02-16T08:10:00Z',
                notes: '2 pakken roomboter verlopen — verwijderd en geregistreerd.',
            },
            {
                stepId: 's005-04',
                completedAt: '2025-02-16T08:12:00Z',
                photos: ['/uploads/levering-2025-02-16.jpg'],
            },
            {
                stepId: 's005-05',
                completedAt: '2025-02-16T08:14:00Z',
            },
            {
                stepId: 's005-06',
                completedAt: '2025-02-16T08:16:00Z',
            },
            {
                stepId: 's005-07',
                completedAt: '2025-02-16T08:18:00Z',
                notes: 'Geen signalen van ongedierte. Lokdoos bij achterdeur gecontroleerd.',
            },
        ],
        assignedTo: staffMark,
    },
];
