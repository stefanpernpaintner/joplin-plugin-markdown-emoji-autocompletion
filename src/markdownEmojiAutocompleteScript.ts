import {CodeMirrorControl} from "../api/types";
import {emojiKeyToUnicodeMapping} from "./defaultEmojis";
import {buildEmojiCompletionOptions, createEmojiCompletionSource, normalizeTriggerCharacter} from "./emojiCompletion";

export default (context: { contentScriptId: string, postMessage: any }) => {
    return {
        // An `async` was also added so that we can `await` the result of
        // `context.postMessage`:
        plugin: async (codeMirrorWrapper: CodeMirrorControl) => {
            // Get the setting from the main plugin via postMessage
            const triggerCharacter = normalizeTriggerCharacter(await context.postMessage('getTriggerCharacter'));

            const emojisCompletionList = buildEmojiCompletionOptions(triggerCharacter, emojiKeyToUnicodeMapping);
            const completionSource = createEmojiCompletionSource(triggerCharacter, emojisCompletionList);

            codeMirrorWrapper.addExtension([
                codeMirrorWrapper.joplinExtensions.completionSource(
                    completionSource
                ),

                // Joplin also exposes a Facet that allows enabling or disabling CodeMirror's
                // built-in autocompletions. These apply, for example, to HTML tags.
                codeMirrorWrapper.joplinExtensions.enableLanguageDataAutocomplete.of(true),
            ]);
        },
    };
};
