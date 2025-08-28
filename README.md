# YouTube Watermark Removal

## What this is

A tiny Chrome extension (Manifest V3) that removes YouTube's small branding/watermark elements from the player UI

## Purpose

- Make the video player UI cleaner by removing the overlay branding/logo that appears on some videos.
- Provide a minimal, no-permissions approach (content script only) so the extension is easy to inspect and run locally.

## Usage / Install locally (developer mode)

1. Open Chrome and go to chrome://extensions.
2. Enable "Developer mode" (top-right).
3. Click "Load unpacked" and select this repository folder (the folder that contains `manifest.json`).
4. Navigate to https://www.youtube.com/ and refresh. The extension will run automatically on YouTube pages.

Notes:
- No special permissions are requested in the manifest; the script only runs on `*://www.youtube.com/*` pages registered in `manifest.json`.

## Privacy & security

- The extension is a local content script and requests no host permissions beyond its `matches` in `manifest.json`. It does not collect or transmit data.