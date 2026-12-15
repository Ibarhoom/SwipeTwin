# Contributing

Use a small branch and describe the behavior, privacy impact and checks performed in your pull request. Keep the extension dependency-free. Submit contributions under GPL-3.0-only and use synthetic data for examples.

## Automated checks

With Node.js 22 or newer, run `node --test tests/*.cjs` from the repository root. The coordinate checks cover nested margins and scaled video. The package checks verify permissions, scripts and icons.

## Manual Edge checks

1. Load the extension as described in the README. Open two local test pages of unequal height, each with a text field.
2. Select and cancel A. Select A and B using the toolbar. Confirm both pages render and update. In comparison-page DevTools, inspect the media elements. A video with a live track indicates native capture, an image indicates fallback.
3. Click and type on both sides. Confirm only the intended source changes and the divider stays still.
4. Drag the handle, swap and reset. Repeat near the edges at 80%, 100% and 125% zoom. Blank margins should ignore clicks.
5. Check proportional scrolling in both directions. Disable sync and check independent scrolling.
6. Close the comparison. Verify capture and debugger indicators disappear. Repeat by closing a source.

Record browser version, operating system, media path and any failed steps. Report security concerns using [the security guide](SECURITY.md).
