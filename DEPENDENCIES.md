# Dependencies and setup

The client requires Windows x64 and a compatible XIVLauncher/Dalamud installation
with API 15. Isolated game/media helper processes require the Microsoft .NET 10
x64 runtime. Install .NET from [Microsoft](https://dotnet.microsoft.com/download/dotnet/10.0)
if those helpers cannot start.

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

The cabinet is attached to the Level Checker Replica furnishing. Its separate
game dependencies are:

| Cabinet entry | Required game content | Supplied here |
| --- | --- | --- |
| NEON INVASION, NEON RUSH, NEON PULSE, ABISSO | The original pinned `NeonArcade-Windows.zip`, including its original Java runtime | ANARCHY's adapter and identity manifest only |
| PsyDoom | Separately installed GEC PlayStation Doom Master Edition Beta 4 disc files | Modified PsyDoom engine, adapter and corresponding engine source |
| Vampire: No Survivors | Internet access to [Reaktori/Rage's original browser build](https://reaktori.itch.io/vampire-no-survivors) | Browser adapter; no game assets |
| Liminascent | [Teagher Studio's original Liminascent V1.1 Windows download](https://teagher.itch.io/liminascent) | Adapter/bootstrap/loader; no original Unity game |
| Hollow Knight Beta [Gameboy Demake] | Internet access to [Elvies' original browser build](https://elvies.itch.io/hollowknightdemake) | Browser adapter; no ROM or game assets |

The installed runtime folders contain `Install-NeonArcadeAssets.ps1`,
`Install-PsyDoomAssets.ps1` and `Install-LiminascentAssets.ps1`. These verify the
specific supported original files and register them in the private Arcade data
directory. Read each installer and supply your own local assets; do not place
game archives or saves in the plugin's update folder. Each entry retains its
original controls. Click-to-capture mouse games release with **Shift+F1**.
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
