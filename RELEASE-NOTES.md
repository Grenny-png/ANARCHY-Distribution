ANARCHY **0.1.331.0** · Windows x64 · Dalamud API 15

The plugin installer now lists **ANARCHY** as the author. The built-in API fallback
also uses the hosted venue backend when no API URL is supplied by configuration
or the launcher environment. Gameplay, features, controls and the ANARCHY window
theme are unchanged. Existing component credits, license texts and the original
client's proprietary status remain intact.

Hosted endpoint defaults remain:

- Venue API and portal: **https://aportal.grenny.lol**
- Install/update feed: **https://anarchgith.grenny.lol/repo.json**

Add the feed in Dalamud settings, then install or update ANARCHY through
`/xlplugins`. The new version is higher than the earlier `0.1.330.0` releases;
keep your configuration and saves during the update. All previous release assets
remain unchanged.

Manual feed fallback:

```text
https://raw.githubusercontent.com/Grenny-png/ANARCHY-Distribution/refs/heads/codex/initial-release/repo.json
```

The client download is `ANARCHY.zip` under tag `v0.1.331.0`. Shared venue features
use the independent ANARCHY backend. Original NEON assets, PsyDoom disc files and
the Liminascent game are installed separately; browser games remain author-hosted.
Profiles, saves, imported music and account credentials are excluded.

Applicable notices and corresponding component source remain available. See
the repository's credits and source-access documentation. Final package hashes
and package verification status are recorded in `release-manifest.json` and
`SHA256SUMS.txt` when the verified package is prepared. Local feed-service tests
do not establish physical FFXIV acceptance.
