import {Completion, CompletionContext, CompletionResult, CompletionSource} from '@codemirror/autocomplete';

export interface EmojiCompletion extends Completion {
    emojiKey: string;
}

export function normalizeTriggerCharacter(value: unknown): string {
    const trigger = typeof value === 'string' ? value.trim() : '';
    return trigger || ':';
}

export function buildEmojiCompletionOptions(
    triggerCharacter: string,
    emojiKeyToUnicodeMapping: Record<string, string>,
): EmojiCompletion[] {
    const trigger = normalizeTriggerCharacter(triggerCharacter);
    return Object.entries(emojiKeyToUnicodeMapping).map(([key, unicode]) => {
        const codePoints = unicode.split('-').map(hex => parseInt(hex, 16));
        const emoji = String.fromCodePoint(...codePoints);
        return {
            label: `${trigger}${key}${trigger}${emoji}`,
            apply: emoji,
            emojiKey: key,
        };
    });
}

export function createEmojiCompletionSource(
    triggerCharacter: string,
    emojisCompletionList: EmojiCompletion[],
): CompletionSource {
    const trigger = normalizeTriggerCharacter(triggerCharacter);
    // Match the trigger character followed by any characters valid in an emoji key.
    const escapedTrigger = trigger.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matchPattern = new RegExp(`${escapedTrigger}[\\w+-]*(?:${escapedTrigger})?$`);
    const validFor = new RegExp(`^${escapedTrigger}[\\w+-]*(?:${escapedTrigger})?$`);
    const trailingTriggerPattern = new RegExp(`${escapedTrigger}$`);

    // Inspired by https://code.haverbeke.berlin/codemirror/autocomplete/src/commit/main/src/completion.ts#L179
    return (ctx: CompletionContext): CompletionResult | null => {
        // We search for a match starting with the trigger character
        const match = ctx.matchBefore(matchPattern);

        // We return null if no match found
        if (match === null && !ctx.explicit) {
            return null;
        }

        const text = match === null ? '' : match.text.slice(trigger.length);
        const word = text.replace(trailingTriggerPattern, '');
        const query = word.toLowerCase();

        return {
            from: match === null ? ctx.pos : match.from,
            options: emojisCompletionList.map((completion): Completion => {
                const key = completion.emojiKey.toLowerCase();
                const boost = !query ? 0 : key === query ? 2 : key.startsWith(query) ? 1 : 0;
                return {
                    ...completion,
                    // We want exact matches to be displayed on top, then prefix matches
                    boost,
                };
            }),
            validFor,
        };
    };
}
