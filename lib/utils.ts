/* ============================================
   Utility Functions — R4Y OPS
   ============================================ */

/**
 * Merge class names (Tailwind-compatible).
 * Filters out falsy values and joins with spaces.
 *
 * @example
 * cn('px-4', isActive && 'bg-coral', undefined, 'text-sm')
 * // → "px-4 bg-coral text-sm"
 */
export function cn(...inputs: (string | undefined | null | false)[]): string {
    return inputs.filter(Boolean).join(' ');
}

/**
 * Format duration in minutes to a human-readable Dutch string.
 *
 * @example
 * formatDuration(45)   // → "45 min"
 * formatDuration(90)   // → "1u 30min"
 * formatDuration(120)  // → "2u"
 */
export function formatDuration(minutes: number): string {
    if (minutes < 1) return '< 1 min';
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    return remaining > 0 ? `${hours}u ${remaining}min` : `${hours}u`;
}

/**
 * Format a date string to a relative time string (Dutch).
 *
 * @example
 * formatRelativeDate('2025-02-15T10:00:00Z') // → "2 dagen geleden"
 */
export function formatRelativeDate(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);

    if (diffSeconds < 5) return 'zojuist';
    if (diffSeconds < 60) return `${diffSeconds} sec geleden`;
    if (diffMinutes < 60) return `${diffMinutes} min geleden`;
    if (diffHours < 24) return diffHours === 1 ? '1 uur geleden' : `${diffHours} uur geleden`;
    if (diffDays < 7) return diffDays === 1 ? 'gisteren' : `${diffDays} dagen geleden`;
    if (diffWeeks < 5) return diffWeeks === 1 ? '1 week geleden' : `${diffWeeks} weken geleden`;
    if (diffMonths < 12) return diffMonths === 1 ? '1 maand geleden' : `${diffMonths} maanden geleden`;

    return d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
}

/**
 * Generate a UUID v4.
 */
export function generateId(): string {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    // Fallback for environments without crypto.randomUUID
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

/**
 * Convert a string to a URL-friendly slug.
 *
 * @example
 * slugify('Opening Restaurant')     // → "opening-restaurant"
 * slugify('HACCP Contrôle (Dagelijks)') // → "haccp-controle-dagelijks"
 */
export function slugify(text: string): string {
    return text
        .toString()
        .normalize('NFD')                    // split accented chars into base + accent
        .replace(/[\u0300-\u036f]/g, '')     // remove accent marks
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')       // remove non-alphanumeric chars
        .replace(/[\s_]+/g, '-')            // spaces/underscores → hyphens
        .replace(/-+/g, '-')               // collapse multiple hyphens
        .replace(/^-|-$/g, '');            // trim leading/trailing hyphens
}

/**
 * Reorder an array by moving an item from one index to another.
 * Returns a new array (immutable). Used for drag & drop reordering.
 *
 * @example
 * reorderArray(['a', 'b', 'c', 'd'], 3, 1)
 * // → ['a', 'd', 'b', 'c']
 */
export function reorderArray<T>(array: T[], fromIndex: number, toIndex: number): T[] {
    const result = [...array];
    const [removed] = result.splice(fromIndex, 1);
    result.splice(toIndex, 0, removed);
    return result;
}

/**
 * Truncate text with ellipsis.
 *
 * @example
 * truncate('Dit is een lange tekst', 10) // → "Dit is een…"
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Category display labels (Dutch).
 */
export const categoryLabels: Record<string, string> = {
    opening: 'Opening',
    sluiting: 'Sluiting',
    keuken: 'Keuken',
    bar: 'Bar',
    service: 'Service',
    schoonmaak: 'Schoonmaak',
    veiligheid: 'Veiligheid',
    training: 'Training',
};

/**
 * Difficulty display labels (Dutch).
 */
export const difficultyLabels: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Gemiddeld',
    advanced: 'Gevorderd',
};

/**
 * Difficulty colors for badges.
 */
export const difficultyColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-amber-100 text-amber-700',
    advanced: 'bg-red-100 text-red-700',
};

/**
 * Frequency display labels (Dutch).
 */
export const frequencyLabels: Record<string, string> = {
    daily: 'Dagelijks',
    weekly: 'Wekelijks',
    monthly: 'Maandelijks',
    once: 'Eenmalig',
    'as-needed': 'Wanneer nodig',
};

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

/**
 * Delay execution for a given number of milliseconds.
 */
export function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
