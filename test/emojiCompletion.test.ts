import {describe, expect, it} from 'vitest';
import {Completion, CompletionContext, CompletionResult} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {buildEmojiCompletionOptions, createEmojiCompletionSource, normalizeTriggerCharacter} from '../src/emojiCompletion';

const emojiMapping = {
    smile: '1f604',
    smiley: '1f603',
    '+1': '1f44d',
    '-1': '1f44e',
};

function contextFor(text: string, explicit = false, pos = text.length): CompletionContext {
    const state = EditorState.create({doc: text});
    return new CompletionContext(state, pos, explicit);
}

function runSource(triggerCharacter: string, text: string, explicit = false): CompletionResult | null {
    const options = buildEmojiCompletionOptions(triggerCharacter, emojiMapping);
    const source = createEmojiCompletionSource(triggerCharacter, options);
    return source(contextFor(text, explicit)) as CompletionResult | null;
}

describe('emoji completion', () => {
    it('builds labels and applies unicode emojis', () => {
        const options = buildEmojiCompletionOptions(':', emojiMapping);

        expect(options).toEqual([
            {label: ':smile:😄', apply: '😄', emojiKey: 'smile'},
            {label: ':smiley:😃', apply: '😃', emojiKey: 'smiley'},
            {label: ':+1:👍', apply: '👍', emojiKey: '+1'},
            {label: ':-1:👎', apply: '👎', emojiKey: '-1'},
        ]);
    });

    it('normalizes empty trigger characters to the default', () => {
        expect(normalizeTriggerCharacter(undefined)).toBe(':');
        expect(normalizeTriggerCharacter('')).toBe(':');
        expect(normalizeTriggerCharacter('   ')).toBe(':');
        expect(normalizeTriggerCharacter(' @ ')).toBe('@');
    });

    it('triggers after typing the default trigger character', () => {
        const result = runSource(':', ':');

        expect(result).not.toBeNull();
        expect(result?.from).toBe(0);
        expect(result?.options).toHaveLength(4);
    });

    it('matches a partial emoji name from the trigger character', () => {
        const result = runSource(':', ':sm');

        expect(result?.from).toBe(0);
    });

    it('supports configured trigger characters including regex special characters', () => {
        expect(runSource('@', 'hello @sm')?.from).toBe(6);
        expect(runSource('.', 'hello .sm')?.from).toBe(6);
    });

    it('falls back to the default trigger when configured with an empty value', () => {
        expect(runSource('', ':sm')?.from).toBe(0);
        expect(runSource('', 'hello')).toBeNull();
    });

    it('matches emoji keys containing + and -', () => {
        expect(runSource(':', ':+1')?.from).toBe(0);
        expect(runSource(':', ':-1')?.from).toBe(0);
    });

    it('matches a complete trigger-wrapped emoji name', () => {
        const result = runSource(':', ':smile:');

        expect(result?.from).toBe(0);
        expect(result?.validFor).toBeInstanceOf(RegExp);
        expect((result?.validFor as RegExp).test(':smile:')).toBe(true);
    });

    it('boosts exact matches above prefix matches and unrelated entries', () => {
        const result = runSource(':', ':smile');
        const boosts = Object.fromEntries(
            (result?.options ?? []).map((option: Completion) => [option.label, option.boost]),
        );

        expect(boosts[':smile:😄']).toBe(2);
        expect(boosts[':smiley:😃']).toBe(1);
        expect(boosts[':+1:👍']).toBe(0);
    });

    it('returns null for implicit completion without a trigger', () => {
        expect(runSource(':', 'hello')).toBeNull();
    });

    it('supports explicit completion without a trigger', () => {
        const result = runSource(':', 'hello', true);

        expect(result).not.toBeNull();
        expect(result?.from).toBe(5);
        expect(result?.options).toHaveLength(4);
    });

    it('keeps completions valid while typing an emoji name', () => {
        const result = runSource(':', ':sm');
        const validFor = result?.validFor;

        expect(validFor).toBeInstanceOf(RegExp);
        expect((validFor as RegExp).test(':smile')).toBe(true);
        expect((validFor as RegExp).test(':smile ')).toBe(false);
    });
});
