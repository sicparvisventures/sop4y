/* ============================================
   AI Prompt Templates — R4Y OPS
   ============================================ */

/**
 * Pre-built prompt templates for common SOP types.
 * Use {placeholders} to inject dynamic values.
 */
export const SOP_PROMPT_TEMPLATES = {
    opening:
        'Maak een complete openingsprocedure voor een {type} restaurant met {seats} zitplaatsen. Include: lichten, muziek, kassa, tafels, bar, keuken prep.',
    closing:
        'Maak een sluitingsprocedure inclusief: afrekenen, schoonmaak, koelkast check, alarm, afval.',
    equipment:
        'Maak een onderhoudsprocedure voor {equipment} merk {brand}. Include: dagelijks, wekelijks, maandelijks onderhoud.',
    service:
        'Maak een service protocol voor {scenario} (bijv: klacht, VIP, allergie, feestje).',
    cleaning:
        'Maak een schoonmaakprocedure voor {area} met {products}. HACCP compliant.',
} as const;

export type PromptTemplateKey = keyof typeof SOP_PROMPT_TEMPLATES;

/**
 * Replace {placeholders} in a template with actual values.
 *
 * @example
 * enhancePrompt(SOP_PROMPT_TEMPLATES.opening, { type: 'Italiaans', seats: '80' })
 * // → "Maak een complete openingsprocedure voor een Italiaans restaurant met 80 zitplaatsen. ..."
 */
export const enhancePrompt = (
    basePrompt: string,
    context: Record<string, string>
): string => {
    let result = basePrompt;

    for (const [key, value] of Object.entries(context)) {
        result = result.replaceAll(`{${key}}`, value);
    }

    // Remove any remaining un-replaced placeholders
    result = result.replace(/\{[^}]+\}/g, '___');

    return result;
};

/**
 * System prompt for AI SOP generation (Dutch hospitality context).
 */
export const SYSTEM_PROMPT = `Je bent een expert in het opstellen van standaard operationele procedures (SOPs) voor de horeca.
Je hebt uitgebreide kennis van:
- HACCP en voedselveiligheid
- Hygiëneprotocollen
- Barmanagement en -procedures
- Restaurant service en gastvrijheid
- Personeelsmanagement en training
- Schoonmaakprotocollen

Je schrijft altijd in het Nederlands en maakt duidelijke, stapsgewijze procedures die eenvoudig te volgen zijn door horecapersoneel van elk niveau.
Elke stap bevat een actie-georiënteerde titel en een duidelijke beschrijving.
Voeg waar nodig waarschuwingen toe voor veiligheid en tips voor pro-kennis.`;

/**
 * Quick-use prompt suggestions (shown in AI modal).
 */
export const PROMPT_SUGGESTIONS = [
    'Opening restaurant procedure',
    'Espressomachine dagelijks onderhoud',
    'HACCP temperatuurcontrole',
    'Klachtenafhandeling protocol',
    'Sluiting keuken procedure',
    'Schoonmaak sanitair HACCP',
    'Nieuwe medewerker inwerkprogramma',
    'Allergenenbeleid en communicatie',
] as const;
