# Privacy and permissions

SwipeTwin processes the two selected tabs locally. The extension has no analytics, remote backend or remote code. The sites you control can still send data to their own services, just as when you use them directly.

| Permission | Purpose |
| --- | --- |
| activeTab | Obtain temporary access when you invoke the extension in each source tab. |
| scripting | Read viewport dimensions and scroll positions, find the scrolling panel and adjust scrolling. |
| tabCapture | Request video from the selected tabs without audio. |
| debugger | Connect to both tabs to forward mouse and keyboard events and request still frames if video is unavailable. This is a powerful permission. |
| storage | Hold tab IDs and a single-use selection token in browser session storage. |

The comparison displays potentially private page content. Text you type or paste is sent to the selected page. The extension does not save screenshots, typed text or clipboard contents to disk. The selection token is removed when consumed. Unused session state can remain until browser restart.

Close the comparison to stop capture and release the debugger. Do not share a comparison screenshot without checking both sides for private data.
