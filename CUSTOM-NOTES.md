# dsh-image-inpaint

Based on `dsh-image-gen@0.14.2` (Apache-2.0, shanliuling/dsh-image-gen).
Repository: https://github.com/zdco/dsh-image-inpaint

Changes:
- Loader / package name: `dsh-image-inpaint` (plugin row id stays `image-gen`).
- Keeps `crypto.randomUUID` fallback for LAN HTTP (insecure context).
- Local redraw / erase now supports ANY source aspect ratio on fixed-ratio providers
  (e.g. OpenAI-compatible relays with only 1:1 / 3:2 / 2:3):
  1. find painted mask bbox, add ~35% context padding;
  2. grow to the smallest supported fixed-ratio crop that contains it;
  3. crop image+mask, draw red mark, send edit request with the crop ratio;
  4. scale result back to crop size, composite with feather/edge color match;
  5. paste crop composite back into the full original (pixels outside mask untouched).
- When the original image already matches a supported ratio (or provider supports `auto`),
  the original full-image path is used unchanged.

Credential keys, storage keys and routes keep the original names so existing API keys,
gallery and settings are preserved.

- Removed the embedded Google OAuth client secret used by the optional Antigravity/Google
  subscription login (GitHub push protection blocks it). Set `ANTIGRAVITY_CLIENT_SECRET`
  in the environment to enable that optional provider; all other providers are unaffected.
