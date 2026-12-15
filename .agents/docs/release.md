# Releasing a version

1. Confirm the target version with the user (`npm run updateVersion` only bumps the patch) and set it in `package.json`, `src/manifest.json`, and `package-lock.json`.
2. Build with `npm run dist` and test the `.jpl` from `publish/` in Joplin.
3. Commit the version files, tag `v<version>`, and push commit and tag.
4. Publish with `npm publish` (requires npm login and 2FA), then verify with `npm view joplin-plugin-markdown-emoji-autocompletion version`.
5. Create the GitHub release `v<version>` with notes, update `CHANGELOG.md`, and reply in the existing [Joplin forum thread](https://discourse.joplinapp.org/t/new-emoji-plugin-for-markdown-editor-released-feedack-appreciated/45779) in the existing posts' tone.
