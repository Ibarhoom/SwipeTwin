# SwipeTwin

Compare two open tabs in Microsoft Edge. Drag the divider across a staging build and production to see where layouts differ. Click either side to interact with that tab while keeping the other in view.

**Beta 1.2.0-beta.1** · Manifest V3 · Arabic controls · [GPL-3.0-only](LICENSE)

![SwipeTwin comparing green and amber versions of a sample dashboard in Edge](docs/preview.png)

## Install locally

1. Download and extract the source archive. No build or package manager is required.
2. Open `edge://extensions`, enable **Developer mode** and choose **Load unpacked**.
3. Select the **extension** directory containing `manifest.json`. Pin SwipeTwin to the toolbar.

Review [permissions and privacy](PRIVACY.md) before starting. Edge can show a debugger banner during a comparison. Use test accounts and avoid sensitive pages.

## Compare

1. Open two HTTP or HTTPS pages, including localhost. Match their window sizes and zoom for the closest alignment.
2. Select SwipeTwin in the first tab. The badge shows **A**. Select it again there to cancel.
3. Select SwipeTwin in the second tab. A comparison opens in a new tab. The shortcut is **Ctrl+Shift+9** when available.
4. Drag the line or circular handle. Double-click it to center. Click a visible page to direct keyboard input to it. Actions affect the real source tab.

| Control | Action |
| --- | --- |
| ⇄ | Swap the visible sides |
| مزامنة التمرير | Toggle proportional vertical scrolling |
| ملء الشاشة | Toggle full screen |
| إنهاء | Close the comparison and disconnect |

## جرّب الإضافة

افتح صفحتين واضغط أيقونة SwipeTwin في كل واحدة. اسحب الخط أو المقبض للمقارنة. اضغط داخل الجهة المطلوبة قبل الكتابة. التمرير متزامن افتراضيًا، والنقر والكتابة مستقلان. لإنهاء الجلسة اضغط **إنهاء**.

## Beta limits

- The extension requests a live video feed for each tab. If capture fails, it refreshes local JPEG frames. This can increase latency and CPU use.
- Automated Edge checks covered the fallback with local test pages and a test-only host grant. Full toolbar activation and native video capture still need manual verification.
- Scrolling targets the document or a large scrollable panel. Nested frames, custom scrolling, complex text input and browser shortcuts may behave differently.
- Developer tools can interrupt the debugger connection. If a page changes origin or a session ends, close the comparison and select both sources again.

## Project

[Ismail I. M. Barhoom](https://github.com/Ibarhoom) and [Ahmed Al Farra](https://github.com/alfarraahmed5-afk)

[Contributing and tests](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changes](CHANGELOG.md)

Distributed under the [GNU General Public License, version 3 only](LICENSE), without warranty. Development used AI assistance.
