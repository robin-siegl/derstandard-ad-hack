# DerStandard Overflow Fix

A tiny Chrome extension that automatically restores scrolling on derstandard.at by removing enforced
overflow: hidden !important from the page.

The site occasionally locks scrolling (usually via modals or overlays). This extension detects that and undoes it instantly.

## What it does

- Runs only on derstandard.at
- Forces overflow: auto !important on html and body
- Removes inline overflow styles if they get re-applied
- Uses a MutationObserver to keep scroll unlocked permanently

No UI, no permissions, no background scripts — just a content script doing its job.

## Installation
Pre Condition: Remove ad block related modal with ad blocker element filter.

1. Clone or download this repository
2. Open Chrome and go to chrome://extensions
3. Enable Developer mode
4. Click Load unpacked
5. Select the project folder

That’s it. Reload derstandard.at article page and scrolling stays enabled.

## Files

- `manifest.json` – Chrome extension config (Manifest V3)
- `content.js` – Injects a CSS override and watches for scroll locks


## License

Do whatever you want with it. If it helps you, great