# ANARCHY

Install and update the ANARCHY venue plugin through this custom Dalamud feed:

```text
https://anarchgith.grenny.lol/repo.json
```

1. Start FFXIV through XIVLauncher with Dalamud enabled.
2. Open `/xlsettings`, select **Experimental**, add the URL under **Custom Plugin Repositories**, and save.
3. Open `/xlplugins`, find **ANARCHY**, and install it. Open the plugin with `/anarchy`.

The release targets Windows x64, Dalamud API 15 and version `0.1.348.0`.
This repository contains the public installation feed, release information and
credits. The main application source repository is private. Binaries are attached
to [GitHub Releases](https://github.com/Grenny-png/ANARCHY-Distribution/releases),
not committed to this Git tree.

The independent venue API and portal are configured at
[aportal.grenny.lol](https://aportal.grenny.lol). The install feed serves downloads separately;
the venue backend handles accounts, venues and multiplayer. Both services must
be deployed and reachable for their respective features. See
[dependencies and setup](DEPENDENCIES.md).

If the custom feed domain is unavailable, manually add this GitHub raw URL
instead. The client does not switch feed URLs automatically:

```text
https://raw.githubusercontent.com/Grenny-png/ANARCHY-Distribution/refs/heads/codex/initial-release/repo.json
```

The cabinet now prepares NEON, PsyDoom and Liminascent automatically from
approved ANARCHY server packages. Vampire: No Survivors and Hollow Knight load
their authors' browser builds directly inside the cabinet. Players press Play;
there are no separate game ZIP, script or folder-selection steps. First-time
preparation shows progress and verifies every original file; later launches
reuse persistent caches. Character saves and existing game mappings are preserved.

Version `0.1.348.0` also reuses the running XIVLauncher/Dalamud .NET runtime for
isolated arcade helpers where its standard layout is present. Original controls,
captured-mouse release, original artwork and game rules are retained.
Author **ANARCHY** and Description/Punchline retain their exact values.
Use `ANARCHY.zip` from `v0.1.348.0`; earlier release assets are immutable.
Game originals are delivered separately from the plugin ZIP. Profiles, saves,
imported music and account credentials are not included.

See [credits](CREDITS.md), [component source access](SOURCES.md), and
[release hashes](release-manifest.json). Existing original-author and dependency
licenses remain in the package; this repository does not assign them a new
blanket license. This is a custom repository, separate from the official Dalamud
plugin repository. Feed format reference:
[Dalamud custom repositories](https://dalamud.dev/plugin-publishing/custom-repositories/).

The feed service uses Node 24's built-in HTTP server and has no npm dependencies.
Run `node server.mjs` locally; `PORT` defaults to 8080. Run its route checks with
`node --test test/server.test.mjs`. Railway builds the root Dockerfile and checks
`/healthz`; the service serves only fixed public documents/feed routes and fixed
GitHub release redirects.

## Native tablet

One persistent native tablet contains Home, Venue, Games, Music, Cinema, Lights
and Settings with shared navigation and Back. Pages keep the same size and
position. Home returns to the profile; the top rocker locks position and the
side rocker enables Do Not Disturb. Page changes preserve music, sessions,
game state and Cinema drafts, while releasing captured input. Original feature
controls and explicit Exit, Leave and Stop actions remain available.

## Games library

Games uses full-width rows of title-and-description cards in the native ANARCHY
theme, with up to four columns. The grid reduces its column count when space
or text size requires it. Existing game routes, venue and role checks, controls,
music and running sessions are retained; the tablet keeps its size and position.

## Menu layout

Tablet menus share green title-and-description cards with feature icons and
responsive rows of up to four columns. Home contains quick apps; venue, owner
and staff controls remain under Venue. Existing game routes, role checks,
playback, queues, forms and game controls are retained inside the same tablet.

## Tablet preview styling

The native tablet follows the approved green preview more closely, with a
compact stacked icon rail, clearer title and eyebrow headings, jade-gradient
surfaces and refined menu-card typography. Existing feature controls and the
persistent tablet's stable outer geometry are retained.

## ANARCHY watermark

The Slot Bank watermark uses ANARCHY's shared geometric logo with low opacity,
replacing the letter placeholder. The existing tablet, controls, balances and
feature behavior are retained.

## Room Lighting

Authorized venue staff can synchronize room brightness, chandelier colors and
intensity, slow effects, projection cues, fades and presets. The local follow
setting, exact room binding and original-value restoration keep the new room
controls independent of stage rigs and background music. The native ANARCHY
tablet, current games, controls, artwork and existing features are retained.

## Chandelier detection

This update improves indoor ceiling-data acquisition and reports precise native
readiness failures. Existing Room Lighting controls, room binding, original-value
restoration, stage rigs, background music and native tablet behavior are retained.
Source-linked native regression fixtures and strict compiled preservation are
verified separately from physical FFXIV acceptance; live color and projection
acceptance remain pending.

## Room Lighting recovery

Loaded-house ceiling capture accepts proven current dynamic layouts and uses
applied floor metadata, valid embedded metadata, or strictly catalog-owned
active-house fixtures when floor metadata is unavailable. Successful custom
Apply replies now advance the matching unchanged draft; failed, conflicted or
newer edits remain intact. Existing room controls, original-value restoration,
stage rigs, background music and native tablet behavior are retained. Physical
color and projection acceptance remain pending a separate in-game retest.

## Independent game windows

Games now open in independent resizable ANARCHY windows, while the tablet keeps venue tools and game launchers. Pool receives gunmetal rails, jade felt and an ANARCHY watermark. Blackjack receives the HOUSE / 21 table, ANARCHY card backs and coordinated player/dealer views. Existing gameplay, controls, sessions, music and managed arcade assets remain available.
Physical in-game visual acceptance is separate from native renderer and lifecycle fixtures.

## Independent game windows

Repairs native Bingo and Roulette compatibility, shared table-dressing texture lookup, Stagehand pool dressing and arcade startup recovery. Restores six clearly numbered Blackjack seats, completes jade Darts and Hold'em windows, fits standalone games to the screen, and keeps Lava host controls fully visible. Existing gameplay, bank records and arcade assets are retained.
Physical in-game visual acceptance is separate from native renderer and lifecycle fixtures.

## Target-card theme

Updates the floating player target card to ANARCHY's jade and black theme, with readable mint text, emerald action surfaces and the original ANARCHY logo fallback. Retains targeting, roles, payment and trade controls, confirmation steps, placement and minimize behavior, plus all previous game repairs.
Physical in-game acceptance remains separate from native UI checks.

Fresh verification for this exact client: all 28 current game regression groups and 48 eligible current feature executions passed. The native reconnect soak passed 913 checks over 45.17 minutes. Historical/superseded snapshot harnesses are recorded separately and are not counted as passing current tests. Physical FFXIV and actual separate-client acceptance remain separate.

## Books reporting

Fixes Books credential refresh for the same venue and character. Saves unsent observations in a persistent, credential-free local outbox before sending; reloads retain original IDs and frozen report contents, with server duplicate protection and acknowledgement-based cleanup. Preserves the ANARCHY theme, all gameplay and existing controls.
Physical in-game acceptance remains separate from native UI checks.
