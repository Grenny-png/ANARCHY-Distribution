ANARCHY **0.1.330.0** · Windows x64 · Dalamud API 15

**Hosting update:** use `aportal.grenny.lol` and `anarchgith.grenny.lol`. The immutable
`ANARCHY-grenny.zip` asset supplies those endpoints. The earlier published
`ANARCHY.zip` and `ANARCHY-anarch-buzz.zip` remain historical and are not
overwritten. The client assembly and
gameplay version are unchanged.

The ANARCHY layout now spans the native plugin windows, with the same black/jade
identity, compact venue pass, queue-first DJ Deck and top Arcade library. Existing
features, gameplay, controls and runtime binaries are preserved.

Add this custom repository in Dalamud settings:

```text
https://anarchgith.grenny.lol/repo.json
```

Manual fallback if the custom domain is unavailable:

```text
https://raw.githubusercontent.com/Grenny-png/ANARCHY-Distribution/refs/heads/codex/initial-release/repo.json
```

The independent venue API/portal is configured at **https://aportal.grenny.lol**. Shared
venue features require that backend. Original NEON assets, PsyDoom disc files
and the Liminascent game are installed separately; the browser games remain
author-hosted. This download contains no original game discs/ROMs, imported
music, profiles, saves or account credentials.

Public packaging removes debug symbols, private core source and unused PsyDoom
demo/audio extras. All 92 runtime binary/tool/art entries retain their verified
bytes. The client assembly SHA256 is
`24d7c7b2bc84c9f0b4a0bd2761119f29f5bdb8c6b566ee71f73ed61f7feac8ae`.
Applicable component notices and corresponding source remain available: the
PsyDoom and Doorstop source ZIPs are separate release assets and are also embedded
in the client ZIP. See the repository's credits and source-access documentation.

Package entry/hash checks, recursive privacy checks, the production converter's
integrity checks and feed-service route tests passed. These automated checks do
not claim physical FFXIV acceptance. `SHA256SUMS-grenny.txt` records download hashes.
This first feed release shares the local development version number; a later
automatic update must use a higher version.
