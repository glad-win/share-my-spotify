# share-my-spotify

A simple way to see your top Spotify tracks and artists (4 weeks, 6 months, and 1 year) and share them with anyone.

## Setup

1. Add your credentials to `.env.local`:

```
NEXT_PUBLIC_CLIENT_ID=your_spotify_client_id
NEXT_PUBLIC_REDIRECT_URI=http://127.0.0.1:3000/login
```

2. Add `http://127.0.0.1:3000/login` as a Redirect URI in your [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).

3. Run:

```bash
npm install && npm run dev
```
