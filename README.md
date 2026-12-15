# Emoji Auto-Completion for Markdown
A plugin for Joplin that provides auto-completion for emojis in Markdown files.

## Features
It provides a popup menu with emoji suggestions when typing the configured trigger character (default `:`) in a Markdown file. The suggestions are based on the emoji names and can be selected using the arrow keys or mouse.

You can also open the suggestion popup manually with `Ctrl+Space` (Alt + backtick on macOS). This is CodeMirror's built-in completion shortcut, so it is not configurable in Joplin's keyboard settings.

## Installation
The typical way to install plugins is through the built-in Joplin plugin manager.

* Go to Tools → Options → Plugins
* Search for "Markdown Emoji Autocomplete" in the search box
* Click Install and restart Joplin

If you prefer to install the plugin manually, you can do so by following these steps:

* Download the [plugin jpl](https://github.com/joplin/plugins/raw/master/plugins/de.pernpas.joplin.markdown.emoji.autocomplete/plugin.jpl)
* Go to `Tools -> Options -> Plugins`
* Click on the gear icon and select "Install from file"
* Select the downloaded jpl file
* Restart Joplin

## AI agent setup

See [Agent setup and onboarding](.agents/docs/agent-setup.md) for the repository's agent layout and conventions.

## Feedback
If you have any feedback, suggestions, or issues, please open an issue on the [GitHub repository](https://github.com/stefanpernpaintner/joplin-plugin-markdown-emoji-autocompletion)

## Changelog
See [CHANGELOG.md](CHANGELOG.md) for release notes.

## License
This plugin is licensed under the [MIT License](https://github.com/stefanpernpaintner/joplin-plugin-markdown-emoji-autocompletion/blob/main/LICENSE)
