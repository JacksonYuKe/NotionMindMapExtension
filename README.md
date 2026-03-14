# Notion Auto Replace My Content (Chrome Extension)

If you want to draw the mindmap, https://mindmap.so/ is a free and powerful tool. You can embed your mindmap into your Notion page. 

However, when we open the Notion page, the embeded mindmap will show a pop-up and we need to click the ***replace my content*** button, which is a little bit inconvenient. To solve this small issue, I use copilot to create a chrome extension. Benefit from AI, we can implement this kind of tool quickly.

This extension automatically clicks all buttons with:

- `aria-label="Replace my content"`
- `aria-label="Replace me content"`

It runs on Notion and related embedded mindmap frames, then keeps watching for delayed UI rendering.

## Install (Unpacked)

1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder: `NotionMindMapExtension`.

## Test

1. Open or refresh a Notion page (`https://www.notion.so/...`).
2. The extension will auto-click all matching **Replace my content** buttons found on initial load.

Supported hosts:

- `notion.so`
- `notion.com`
- `aif.notion.so`
- `mindmap.so`

## If It Still Does Not Click

1. Go to `chrome://extensions/` and click the extension's **Reload** button.
2. Refresh the Notion tab after reloading extension code.
3. Refresh the Notion tab once more after opening the embedded mindmap.

## Notes

- If Notion changes button labels or DOM structure, update `isReplaceButton` in `content.js`.
