# Reserve4You (R4Y) Design System

> **Stop guessing, Start booking.**  
> Een uitgebreide documentatie van het R4Y design system - gebaseerd op Apple-like minimalisme met een warme, uitnodigende uitstraling.

---

## Inhoudsopgave

1. [Filosofie & Principes](#filosofie--principes)
2. [Kleurensysteem](#kleurensysteem)
3. [Typografie](#typografie)
4. [Spacing & Grid](#spacing--grid)
5. [Border Radius](#border-radius)
6. [Shadows](#shadows)
7. [Componenten](#componenten)
8. [Navigatie Patronen](#navigatie-patronen)
9. [Animaties & Transities](#animaties--transities)
10. [Responsief Design](#responsief-design)
11. [Iconen](#iconen)
12. [Formulieren](#formulieren)
13. [Modals & Overlays](#modals--overlays)

---

## Filosofie & Principes

### Core Design Principles

1. **Mobile-First**: Alle componenten zijn primair ontworpen voor mobile, daarna aangepast voor desktop
2. **Apple-like Minimalisme**: Strakke lijnen, veel witruimte, subtiele schaduwen
3. **Warme Uitstraling**: Coral/rood als primaire kleur voor een uitnodigend gevoel
4. **2-Variable Rebranding**: Het hele design kan worden aangepast door slechts 2 CSS variabelen te wijzigen

### De 2-Variable Rebranding

```css
/* Verander deze 2 variabelen om het hele platform te rebranden */
--primary: 0 86% 67%;      /* #FF5A5F - R4Y Brand Red/Coral */
--neutral: 0 0% 45%;       /* Neutrale grijstint */
```

---

## Kleurensysteem

### Primaire Kleuren

| Token | HSL | HEX | Gebruik |
|-------|-----|-----|---------|
| `--primary` | `0 86% 67%` | `#FF5A5F` | Brand kleur, CTAs, actieve states |
| `--primary-foreground` | `0 0% 100%` | `#FFFFFF` | Tekst op primary achtergrond |

### Achtergrond Kleuren

| Token | HSL | HEX | Context |
|-------|-----|-----|---------|
| `--background` | `25 15% 96%` | `#F9F5F2` | Consumer-facing (warm ivoor) |
| `--background-manager` | `220 15% 97%` | `#F7F8FA` | Manager dashboard (koel professioneel) |
| `--foreground` | `0 0% 7%` | `#111111` | Primaire tekst |

### Semantische Kleuren

| Token | HSL | HEX | Gebruik |
|-------|-----|-----|---------|
| `--success` | `142 76% 45%` | `#18C964` | Bevestigingen, positieve acties |
| `--success-foreground` | `0 0% 98%` | `#FAFAFA` | Tekst op success |
| `--success-muted` | `142 76% 97%` | - | Subtiele success achtergrond |
| `--destructive` | `346 77% 50%` | `#E11D48` | Fouten, verwijderen, annuleren |
| `--destructive-foreground` | `0 0% 98%` | `#FAFAFA` | Tekst op destructive |
| `--warning` | `32 95% 56%` | `#FFB020` | Waarschuwingen |
| `--info` | `221 83% 62%` | `#3B82F6` | Informatieve elementen |

### Neutrale Kleuren

| Token | HSL | Gebruik |
|-------|-----|---------|
| `--muted` | `25 15% 94%` | Subtiele achtergronden |
| `--muted-foreground` | `0 0% 45%` | Secundaire tekst, placeholders |
| `--border` | `25 10% 88%` | Randen en dividers |
| `--input` | `25 10% 88%` | Input veld borders |
| `--ring` | `var(--primary)` | Focus rings |

### Grijstinten Schaal

```typescript
gray: {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E7E7EC',
  300: '#D4D4D8',
  400: '#A1A1AA',
  500: '#71717A',
  600: '#52525B',
  700: '#3F3F46',
  800: '#27272A',
  900: '#18181B',
}
```

### Uitgebreide Kleurenpalet

| Token | HSL | Gebruik |
|-------|-----|---------|
| `--primary-warm` | `15 85% 60%` | Warmere variant van primary |
| `--primary-deep` | `355 70% 52%` | Diepere rode tint |
| `--secondary-amber` | `38 92% 50%` | Accent amber |
| `--accent-sunset` | `25 95% 60%` | Sunset oranje |
| `--accent-ocean` | `195 75% 50%` | Ocean blauw |
| `--accent-forest` | `140 50% 40%` | Forest groen |
| `--secondary-wine` | `330 50% 40%` | Wijn rood |
| `--secondary-terracotta` | `14 80% 55%` | Terracotta |

### Dark Mode

```css
.dark {
  --background: 0 0% 9%;
  --foreground: 0 0% 98%;
  --primary-foreground: 0 0% 9%;
  --muted: 25 8% 15%;
  --muted-foreground: 25 8% 65%;
  --border: 25 8% 20%;
  --input: 25 8% 20%;
}
```

---

## Typografie

### Font Family

```css
--font-family-base: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

### Font Sizes

| Token | Size | Gebruik |
|-------|------|---------|
| `xs` | 12px | Labels, hints, timestamps |
| `sm` | 14px | Body tekst, buttons |
| `base` | 16px | Standaard body tekst |
| `lg` | 18px | Subtitels |
| `xl` | 20px | Sectie headers |
| `2xl` | 24px | Page titles |
| `3xl` | 32px | Hero subtitles |
| `4xl` | 48px | Hero headlines |

### Line Heights

| Token | Value | Gebruik |
|-------|-------|---------|
| `tight` | 1.2 | Headlines |
| `normal` | 1.5 | Body tekst |
| `relaxed` | 1.75 | Lange teksten |

### Font Weights

- **Regular (400)**: Body tekst
- **Medium (500)**: Labels, nav items
- **Semibold (600)**: Subtitels, important text
- **Bold (700)**: Headlines, CTAs

---

## Spacing & Grid

### 8pt Grid System

| Token | Size | Gebruik |
|-------|------|---------|
| `xs` | 4px | Micro spacing |
| `sm` | 8px | Kleine gaps |
| `md` | 16px | Standaard padding |
| `lg` | 24px | Sectie spacing |
| `xl` | 32px | Grote sectie spacing |
| `2xl` | 48px | Page sections |
| `3xl` | 64px | Hero spacing |

### UI Constants

```typescript
UI: {
  headerHeight: '64px',
  sidebarWidth: '256px',
  maxContentWidth: '1280px',
  touchTargetMin: '44px',  // Minimum touch target voor mobile
}
```

### Breakpoints

| Token | Size | Beschrijving |
|-------|------|--------------|
| `sm` | 640px | Small devices |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

---

## Border Radius

| Token | Size | CSS Class | Gebruik |
|-------|------|-----------|---------|
| `sm` | 8px | `rounded-lg` | Kleine elementen, badges |
| `md` | 12px | `rounded-xl` | Buttons, inputs |
| `lg` | 16px | `rounded-2xl` | Cards, modals |
| `xl` | 20px | `rounded-[20px]` | Large cards |
| `2xl` | 24px | `rounded-3xl` | Hero elements |
| `full` | 9999px | `rounded-full` | Pills, avatars |

### Design Tokens

```css
--radius: 1rem;           /* 16px - rounded-2xl voor cards */
--radius-button: 0.75rem; /* 12px - rounded-xl voor buttons */
```

---

## Shadows

| Token | Value | Gebruik |
|-------|-------|---------|
| `sm` | `0 1px 2px rgba(0, 0, 0, 0.04)` | Subtiele depth |
| `md` | `0 2px 8px rgba(0, 0, 0, 0.04)` | Cards |
| `lg` | `0 4px 12px rgba(0, 0, 0, 0.08)` | Elevated cards |
| `xl` | `0 8px 24px rgba(0, 0, 0, 0.12)` | Modals, dropdowns |
| `2xl` | `shadow-2xl` | Bottom nav, floating elements |

### Primary Shadow (voor CTAs)

```css
shadow-lg shadow-primary/25    /* Normale state */
shadow-xl shadow-primary/30    /* Hover state */
```

---

## Componenten

### Button

**Variants:**

| Variant | Beschrijving | Gebruik |
|---------|--------------|---------|
| `default` | Primary filled | Primaire acties |
| `destructive` | Rode achtergrond | Verwijderen, annuleren |
| `outline` | Border only | Secundaire acties |
| `secondary` | Muted background | Tertiaire acties |
| `ghost` | Transparant | Subtiele acties |
| `link` | Underline style | Inline links |
| `gradient` | Gradient achtergrond | Hero CTAs |
| `glassmorphism` | Blur effect | Overlay buttons |

**Sizes:**

| Size | Height | Padding | Gebruik |
|------|--------|---------|---------|
| `sm` | 32px (h-8) | px-3 | Compact UI |
| `default` | 36px (h-9) | px-4 | Standaard |
| `lg` | 48px (h-12) | px-8 | Prominent CTAs |
| `xl` | 56px (h-14) | px-10 | Hero buttons |
| `icon` | 36px (h-9 w-9) | - | Icon-only |

**Gradient Button:**

```tsx
<Button className="gradient-bg text-white">
  Start Now
</Button>
```

```css
.gradient-bg {
  background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.9));
}
```

### Card

**Basis styling:**

```css
.card {
  border-radius: 1rem;          /* rounded-2xl */
  border: 1px solid var(--border);
  background: white;
  box-shadow: var(--shadow-sm);
}
```

**Card componenten:**
- `Card` - Container
- `CardHeader` - Header met padding p-6
- `CardTitle` - h3, text-2xl, font-bold
- `CardDescription` - text-sm, text-muted-foreground
- `CardContent` - Content met p-6 pt-0
- `CardFooter` - Footer met p-6 pt-0

### Badge

**Variants:**

| Variant | Styling | Gebruik |
|---------|---------|---------|
| `default` | Primary bg | Standaard labels |
| `secondary` | Muted bg | Secundaire labels |
| `destructive` | Red bg | Errors, cancelled |
| `outline` | Border only | Subtle labels |
| `success` | Green bg | Positieve status |
| `warning` | Orange bg | Waarschuwingen |

**Status Badge Kleuren:**

```tsx
// Booking statussen
const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmed':
    case 'seated':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'pending':
      return 'bg-primary/5 text-primary/80 border-primary/10';
    case 'cancelled':
    case 'no_show':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'completed':
      return 'bg-muted text-muted-foreground border-border';
  }
};
```

### Input

**Styling:**

```css
.input {
  height: 44px;                /* h-11 - touch-friendly */
  border-radius: 12px;         /* rounded-xl */
  border: 1px solid #E7E7EC;
  background: white;
  padding: 0 12px;
  font-size: 16px;             /* Voorkomt zoom op iOS */
  transition: all 200ms;
}

.input:focus {
  border-color: #FF5A5F;
  ring: 2px #FF5A5F/20;
}

.input:hover {
  box-shadow: var(--shadow-md);
}
```

**Met Label:**

```tsx
<Input
  label="E-mailadres"
  required
  error="Ongeldig e-mailadres"
  hint="We delen je email nooit"
/>
```

### Textarea

```css
.textarea {
  min-height: 80px;
  border-radius: 12px;
  border: 1px solid var(--input);
  padding: 8px 12px;
}
```

---

## Navigatie Patronen

### Bottom Navigation (Consumer)

**Locatie:** Fixed bottom, floating card style

**Styling:**

```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 50;
  padding: 16px;
}

.bottom-nav-card {
  max-width: 448px;           /* max-w-md */
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(24px);
  border: 2px solid var(--border);
  border-radius: 16px;        /* rounded-2xl */
  box-shadow: var(--shadow-2xl);
}
```

**Items:**
- Home (filled icon when active)
- START NOW (gradient CTA)
- Log In

### Manager Bottom Navigation

**Structuur:** 4 primaire items + "Meer" expandable menu

**Primaire Items:**
1. Overzicht (LayoutDashboard)
2. Boekingen (Calendar)
3. Klanten (Users)
4. Locaties (Store)

**Meer Menu Items:**
- Statistieken
- Meldingen
- Instellingen
- Help

**Quick Actions:**
- Nieuwe locatie
- Naar home
- Uitloggen (destructive)

**Active State Indicator:**

```css
/* Lijn bovenaan bij actief item */
.nav-item-active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 32px;
  height: 2px;
  background: var(--primary);
  border-radius: 0 0 9999px 9999px;
}
```

### Location Bottom Navigation

**Tabs:** Tables, Diensten, Boekingen, Instellingen + Meer

**Alle functies (in Meer menu):**
- Tafels
- Diensten
- Boekingen
- Kalender
- Wachtlijst
- CRM
- Berichten
- Promoties
- Reviews
- Instellingen

### Dynamic Island Header

**Locatie:** Sticky top, centered

**Componenten:**
- Tijd & Datum (links)
- Business Logo/Initial
- Business Naam & Locatie
- Chevron (voor switcher)
- Settings icon (rechts)

**Styling:**

```css
.dynamic-island {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(var(--border), 0.5);
  box-shadow: var(--shadow-sm);
  transition: all 200ms;
}

.dynamic-island:hover {
  background: var(--muted);
  border-color: var(--border);
  box-shadow: var(--shadow-md);
}

.dynamic-island:active {
  transform: scale(0.95);
}
```

### Business Switcher Modal

**Stijl:** Dynamic Island-inspired, komt van boven

**Secties:**
1. Header met huidige business
2. Locaties lijst (met filter optie)
3. Andere bedrijven (indien meerdere)
4. Nieuw bedrijf toevoegen

---

## Animaties & Transities

### Timing Variabelen

```css
--duration-fast: 0.2s;
--duration-medium: 0.25s;
--duration-slow: 0.3s;
--transition-timing: cubic-bezier(0.4, 0, 0.2, 1);
```

### Easing Functions

```typescript
easing: {
  easeOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
}
```

### Keyframe Animaties

**Fade In:**
```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

**Slide Up:**
```css
@keyframes slide-up {
  from { 
    opacity: 0; 
    transform: translateY(20px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
```

**Scale In:**
```css
@keyframes scale-in {
  from { 
    opacity: 0; 
    transform: scale(0.95); 
  }
  to { 
    opacity: 1; 
    transform: scale(1); 
  }
}
```

**Float:**
```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
```

**Pulse Glow:**
```css
@keyframes pulse-glow {
  0%, 100% { 
    box-shadow: 0 0 20px 0 hsl(var(--primary) / 0.3);
  }
  50% { 
    box-shadow: 0 0 40px 10px hsl(var(--primary) / 0.4);
  }
}
```

### Animation Classes

| Class | Animatie | Gebruik |
|-------|----------|---------|
| `.animate-fade-in` | Fade in | Content reveal |
| `.animate-slide-up` | Slide + fade | Cards, sections |
| `.animate-scale-in` | Scale + fade | Modals, popovers |
| `.animate-float` | Gentle float | Decorative elements |
| `.animate-float-slow` | Slow float | Background blobs |
| `.animate-pulse-glow` | Pulsing shadow | CTAs, highlights |

### Stagger Children

```css
.stagger-children > *:nth-child(1) { animation-delay: 0ms; }
.stagger-children > *:nth-child(2) { animation-delay: 100ms; }
.stagger-children > *:nth-child(3) { animation-delay: 200ms; }
/* etc... */
```

### Hover Effects

**Hover Scale:**
```css
.hover-scale {
  transition: transform 0.2s ease;
}
.hover-scale:hover {
  transform: scale(1.02);
}
```

**Hover Lift:**
```css
.hover-lift {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}
```

### Animation Delays

```css
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
/* etc... */
```

---

## Responsief Design

### Mobile-First Approach

Alle componenten zijn ontworpen voor mobile (320px+) en schalen omhoog.

### Breakpoint Usage

```tsx
// Tailwind classes
className="
  text-sm          // Mobile
  sm:text-base     // 640px+
  md:text-lg       // 768px+
  lg:text-xl       // 1024px+
"
```

### Touch Targets

Minimum touch target: **44px x 44px**

```tsx
// Buttons en interactive elements
className="h-11 min-w-[44px]"
```

### Safe Areas

```css
/* Voor notch/dynamic island op iPhone */
padding-bottom: env(safe-area-inset-bottom, 16px);
```

### Scrolling

**Horizontale scroll op mobile:**
```tsx
<div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
  {/* Items */}
</div>
```

**Verberg scrollbar:**
```css
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
```

---

## Iconen

### Icon Library

**Lucide React** - Consistent, minimalistisch icon set

### Common Icons

| Functie | Icon | Import |
|---------|------|--------|
| Dashboard | `LayoutDashboard` | lucide-react |
| Boekingen | `Calendar` | lucide-react |
| Klanten | `Users` | lucide-react |
| Locaties | `Store` / `MapPin` | lucide-react |
| Instellingen | `Settings` | lucide-react |
| Zoeken | `Search` | lucide-react |
| Sluiten | `X` | lucide-react |
| Terug | `ArrowLeft` | lucide-react |
| Volgende | `ArrowRight` / `ChevronRight` | lucide-react |
| Meer | `MoreHorizontal` | lucide-react |
| Bevestigen | `Check` | lucide-react |
| Annuleren | `Ban` | lucide-react |
| Telefoon | `Phone` | lucide-react |
| Email | `Mail` | lucide-react |
| Tijd | `Clock` | lucide-react |

### Icon Sizes

| Context | Size | Class |
|---------|------|-------|
| Navigation | 20-24px | `h-5 w-5` / `h-6 w-6` |
| Buttons | 16px | `h-4 w-4` |
| Inline | 12-14px | `h-3 w-3` / `h-3.5 w-3.5` |
| Feature icons | 20-28px | `h-5 w-5` to `h-7 w-7` |

### Active State Icons

```tsx
// Filled icon when active (bijv. Home)
<Home 
  className={cn('h-6 w-6', isActive && 'fill-current')}
  strokeWidth={isActive ? 0 : 2}
/>
```

---

## Formulieren

### Form Layout

**Stap-voor-stap wizard:**
- Progress bar bovenaan
- Één focus per stap
- Sticky footer met navigatie

### Input Componenten

**Text Input:**
```tsx
<Input
  label="Naam"
  required
  placeholder="Vul je naam in"
  error={errors.name}
/>
```

**Textarea:**
```tsx
<Textarea
  placeholder="Beschrijving..."
  className="min-h-[120px]"
/>
```

### Validatie

**Error State:**
```css
.input-error {
  border-color: var(--destructive);
}
.input-error:focus {
  ring-color: var(--destructive) / 0.2;
}
```

**Error Message:**
```tsx
<p className="text-xs text-destructive mt-1.5">{error}</p>
```

**Hint Text:**
```tsx
<p className="text-xs text-muted-foreground mt-1.5">{hint}</p>
```

### Form Buttons

**Primary Action:**
```tsx
<Button type="submit" className="gradient-bg text-white">
  Opslaan
</Button>
```

**Loading State:**
```tsx
<Button disabled isLoading>
  <Loader2 className="animate-spin h-4 w-4 mr-2" />
  Laden...
</Button>
```

---

## Modals & Overlays

### Modal Styling

**Backdrop:**
```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 50;
}
```

**Modal Container:**
```css
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 512px;
  width: calc(100% - 32px);
  max-height: 90vh;
  background: white;
  border-radius: 16px;
  box-shadow: var(--shadow-2xl);
  overflow: hidden;
}
```

### Toast Notifications

**Stijl:** Dynamic Island-inspired, komt van boven

**Types:**
- `success` - Groene tint, CheckCircle icon
- `error` - Rode tint, XCircle icon
- `info` - Donkere tint, Info icon

**Styling:**
```css
.toast {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 22px;
  backdrop-filter: blur(24px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

.toast-success {
  background: rgb(6, 78, 59);  /* emerald-950 */
  border: 1px solid rgba(16, 185, 129, 0.5);
}

.toast-error {
  background: rgb(69, 10, 10);  /* red-950 */
  border: 1px solid rgba(220, 38, 38, 0.5);
}

.toast-info {
  background: rgb(15, 23, 42);  /* slate-900 */
  border: 1px solid rgba(100, 116, 139, 0.5);
}
```

### Booking Detail Modal

**Secties:**
1. Header met status badge
2. Klantgegevens (naam, email, telefoon)
3. Reservering details (datum, tijd, gasten, locatie)
4. Speciale verzoeken
5. Meta info (aangemaakt, bron)
6. Acties footer

---

## Glassmorphism

### Glass Effect

```css
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.glass-dark {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

### Usage

```tsx
// Dynamic Island
className="bg-white/80 backdrop-blur-xl"

// Bottom Navigation
className="bg-background/90 backdrop-blur-xl"

// Toast
className="backdrop-blur-xl"
```

---

## Gradient Utilities

### Primary Gradient

```css
.gradient-bg {
  background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.9));
}
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary)));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Warm Gradient

```css
.gradient-text-warm {
  background: linear-gradient(135deg, 
    hsl(var(--primary)), 
    hsl(var(--accent-sunset)),
    hsl(var(--secondary-amber))
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Subtle Background Gradient

```css
.gradient-bg-subtle {
  background: linear-gradient(135deg, 
    hsl(var(--primary) / 0.05), 
    hsl(var(--background)), 
    hsl(var(--primary) / 0.05)
  );
}
```

---

## Billing Tiers

### Plan Structuur

| Plan | Prijs | Max Locaties | Max Boekingen/Maand |
|------|-------|--------------|---------------------|
| Start | €49 | 1 | 200 |
| Pro | €99 | 3 | 1000 |
| Plus | €199 | ∞ | ∞ |

### Features per Plan

**Start:**
- Basis reserveringssysteem
- Kalender overzicht
- Email notificaties
- Basis support

**Pro:**
- Alles van Start
- Aanbetalingen
- Wachtlijst
- Team members (3)
- SMS notificaties
- Prioriteit support

**Plus:**
- Alles van Pro
- Onbeperkte locaties
- Onbeperkte boekingen
- POS integratie
- Custom branding
- API toegang
- Dedicated support

---

## Best Practices

### Accessibility

1. **Focus States:** Altijd zichtbare focus ring
2. **Touch Targets:** Minimum 44px
3. **Color Contrast:** WCAG AA compliant
4. **Labels:** Alle inputs hebben labels

### Performance

1. **Animations:** Gebruik `transform` en `opacity` voor smooth 60fps
2. **Backdrop Blur:** Spaarzaam gebruiken (GPU intensive)
3. **Images:** Lazy loading, optimized formats

### Consistentie

1. **Spacing:** Altijd 8pt grid
2. **Radius:** Consistent per component type
3. **Colors:** Gebruik design tokens, geen hardcoded waarden
4. **Typography:** Gebruik de gedefinieerde schaal

---

## Component Checklist

Bij het maken van nieuwe componenten:

- [ ] Mobile-first responsive design
- [ ] Touch-friendly (min 44px targets)
- [ ] Consistent border-radius
- [ ] Juiste shadows
- [ ] Hover en focus states
- [ ] Loading states
- [ ] Error states
- [ ] Animation/transitions
- [ ] Accessibility (labels, contrast)
- [ ] Dark mode support (indien nodig)

---

*Laatste update: Februari 2026*
*R4Y Design System v1.0*



