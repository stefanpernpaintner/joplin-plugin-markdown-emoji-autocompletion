import {Completion, CompletionContext, CompletionResult, CompletionSource} from '@codemirror/autocomplete';

export function buildEmojiCompletionOptions(
    triggerCharacter: string,
    emojiKeyToUnicodeMapping: Record<string, string>,
): Completion[] {
    return Object.entries(emojiKeyToUnicodeMapping).map(([key, unicode]) => {
        const codePoints = unicode.split('-').map(hex => parseInt(hex, 16));
        const emoji = String.fromCodePoint(...codePoints);
        return {
            label: `${triggerCharacter}${key}${triggerCharacter}${emoji}`,
            apply: emoji,
        };
    });
}

export function createEmojiCompletionSource(
    triggerCharacter: string,
    emojisCompletionList: Completion[],
): CompletionSource {
    // Match the trigger character followed by any characters valid in an emoji key.
    const escapedTrigger = triggerCharacter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matchPattern = new RegExp(`${escapedTrigger}[\\w+-]*$`);
    const validFor = new RegExp(`^${escapedTrigger}[\\w+-]*$`);

    // Inspired by https://code.haverbeke.berlin/codemirror/autocomplete/src/commit/main/src/completion.ts#L179
    return (ctx: CompletionContext): CompletionResult | null => {
        // We search for a match starting with the trigger character
        const match = ctx.matchBefore(matchPattern);

        // We return null if no match found
        if (match === null && !ctx.explicit) {
            return null;
        }

        const word = match === null ? '' : match.text.slice(triggerCharacter.length);

        return {
            from: match === null ? ctx.pos : match.from,
            options: emojisCompletionList.map((completion): Completion => ({
                ...completion,
                // We want exact matches to be displayed on top
                boost: completion.label.includes(word) ? 1 : 0,
            })),
            validFor,
        };
    };
}
