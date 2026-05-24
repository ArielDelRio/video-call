# Video Call Component

## Preview

![Video Call Demo](assets/preview-video-call.gif)

Preview: `assets/preview-video-call.gif`

## Overview

The `VideoCall` component provides a reusable React video calling UI built on the **Zoom Video SDK**. It includes UI for joining/creating sessions, participant video layouts (grid/speaker), screen sharing, chat, and supporting session controls.

This repo includes:

- A **library build** (the reusable component bundle under `src/package/`)
- A **demo app** (under `src/app/`) used for local development/testing

## Quick start (demo app)

1. Install dependencies:

```bash
npm install
```

2. Configure env vars (see `.env.example`):

- `VIDEO_CALL_AUTH_ENDPOINT` must point to an endpoint that can mint a Zoom Video SDK JWT (and handle file endpoints if enabled).

3. Run locally:

```bash
npm run dev
```

## Installation (library)

```bash
npm install @arieldrio/video-call
```

## License

Proprietary / `UNLICENSED` — see `LICENSE`. Redistribution and modification are not permitted without explicit written permission.

## Notes

- This component uses the Zoom Video SDK under the hood. To join/create sessions you must provide a valid Zoom Video SDK JWT (obtained from your auth service).
- If you don’t intend to publish to npm, you can consume this repo as portfolio reference and run the demo app locally.
