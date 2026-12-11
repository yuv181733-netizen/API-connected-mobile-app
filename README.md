# Pulse API Dashboard

A mobile-friendly React + Vite REST API app with:
- API service separated from UI
- Loading, empty, and error states
- Retry and manual refresh
- Automatic polling every 30 seconds
- AbortController cleanup to avoid stale requests
- Responsive layout for phones, tablets, and desktop
- Render static-site deployment configuration

## Run locally

1. Install Node.js 20 or newer.
2. Extract this folder and open a terminal inside it.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal.

## Production build check

```bash
npm install
npm run build
npm run preview
```

## Deploy on Render

1. Push this project to a GitHub repository.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Build Command: `npm install && npm run build`
4. Publish Directory: `dist`
5. Deploy.

The included `render.yaml` also describes the static deployment.

## API endpoint

The demo uses JSONPlaceholder posts:
`https://jsonplaceholder.typicode.com/posts`

To use another API, create a `.env` file based on `.env.example` and set `VITE_API_URL`.
The endpoint must return a JSON array, or an object containing an array in `data`, `results`, or `items`.

Note: automatic refresh polls the REST API every 30 seconds. This is periodic refresh, not a push-based WebSocket stream. For true server-pushed live updates, your backend must support WebSockets or Server-Sent Events.
