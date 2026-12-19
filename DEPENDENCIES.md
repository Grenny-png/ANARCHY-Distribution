# Dependencies and setup

The client requires Windows x64 and a compatible XIVLauncher/Dalamud installation
with API 15. Arcade helpers reuse the running launcher/plugin's .NET 10 runtime
when its standard installation layout is recognized. This avoids a separate
runtime installer on standard XIVLauncher installations. The location is passed
only to the child process; global environment settings remain unchanged.

## Venue server

The release includes the default `ANARCHY.server.json` beside `ANARCHY.dll`:

```json
{
  "apiBaseUrl":"https://aportal.grenny.lol",
  "portalBaseUrl":"https://aportal.grenny.lol/",
  "feedUrl":"https://aportal.grenny.lol/api/feed",
  "updateFeedUrl":"https://anarchgith.grenny.lol/repo.json"
}
```

These addresses select the independent ANARCHY backend and custom update feed.
A launcher environment variable,
`ANARCHY_API_URL`, can override that API address. Restart the client after changing
the address. Everyone joining a venue must reach the same backend. The separate
feed service redirects binary downloads to GitHub Releases; it does not relay
private media. The release contains no administrator account or credentials.

## Arcade

The cabinet is attached to the Level Checker Replica furnishing. Its game delivery paths are:

| Cabinet entry | Required game content | Supplied here |
| --- | --- | --- |
| NEON INVASION, NEON RUSH, NEON PULSE, ABISSO | Automatically prepared pinned original cabinet and Java runtime from ANARCHY's server | Automatic setup, adapter and identity manifest |
| PsyDoom | Automatically prepared approved GEC Master Edition Beta 4 game data (about 414 MB) | Modified PsyDoom engine, adapter and corresponding engine source |
| Vampire: No Survivors | Internet access to [Reaktori/Rage's original browser build](https://reaktori.itch.io/vampire-no-survivors) | Browser adapter; no game assets |
| Liminascent | Automatically prepared approved [Liminascent V1.1](https://teagher.itch.io/liminascent) originals (about 167 MB) | Adapter/bootstrap/loader; no original Unity game |
| Hollow Knight Beta [Gameboy Demake] | Internet access to [Elvies' original browser build](https://elvies.itch.io/hollowknightdemake) | Browser adapter; no ROM or game assets |

For NEON, PsyDoom and Liminascent, press Play in the cabinet. ANARCHY fetches the
fixed approved package, checks archive and per-file hashes and activates a
complete cache atomically. Progress and cancellation use the existing native
window. Closing, leaving or logging out cancels before launch. The private game
cache survives plugin updates and stays separate from saves and rebindings.
Legacy operator installers remain available for controlled offline setup.

The two browser games retain their author-hosted builds and need internet access.
Each title keeps its original controls; captured-mouse games release with
**Shift+F1**. The NEON, Liminascent and GEC/Doom packages were approved for server
distribution by the user; this is not a blanket license or claim of authorship.
These original cabinet games are single-player. BLACKOUT and the native table
games use ANARCHY's separate multiplayer backend.

## Other integrations

Cinema and native Deck YouTube import tools are included with their version pins
and license notices. A YouTube import becomes a normal native Deck track; no
separate YouTube window is required for guests. Public-source availability still
depends on the upstream service. Imported music and caches remain local/private
and are not release files.

Stagehand fake-furniture support is optional and uses the documented
`Stagehand.GetVisibleBgModels.V1` IPC bridge. The modified Stagehand bridge is a
separate plugin/build, not included in this ANARCHY ZIP. Its original identity,
configuration and AGPL source notices must remain intact. All players need the
same visible Stagehand placement and a compatible bridge version.
