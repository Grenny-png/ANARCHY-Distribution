# ANARCHY

Install and update the ANARCHY venue plugin through this custom Dalamud feed:

```text
https://anarchgith.grenny.lol/repo.json
```

1. Start FFXIV through XIVLauncher with Dalamud enabled.
2. Open `/xlsettings`, select **Experimental**, add the URL under **Custom Plugin Repositories**, and save.
3. Open `/xlplugins`, find **ANARCHY**, and install it. Open the plugin with `/anarchy`.

The release targets Windows x64, Dalamud API 15 and version `0.1.353.0`.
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

The client also reuses the running XIVLauncher/Dalamud .NET runtime for
isolated arcade helpers where its standard layout is present. Original controls,
captured-mouse release, original artwork and game rules are retained.
Author **ANARCHY** and Description/Punchline retain their exact values.
Use `ANARCHY.zip` from `v0.1.353.0`; earlier release assets are immutable.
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

## Native management and independent games

The management tablet has horizontal Home, Venue, Games, Music, Cinema, Lights
and Settings navigation, wrapping when needed. Its outer size and position stay
stable; Home, Back, position lock and DND retain their existing behavior. Home
keeps the real venue pass, balances and independent station switch, with venue
tasks and workspaces beside one another. The complete role-filtered venue index
opens the original forms and tools.

Games launch into their own native windows with independent placement, input
and lifecycle. Pool places the browser and turn strip above its original board
and the original spin/shot controls below. Blackjack keeps six indexed stations
and a Round/Bank/Payouts console with complete recovery controls. All ten Hold'em
stations remain. Arcade keeps its original center display and controls, with a
compact eight-title shelf and foldable player/guide panels.

Original gameplay, role gates, artwork, credits, sessions, audio and managed
assets remain. Current native window, callback, seat and shared-frame checks
are separate from physical FFXIV acceptance.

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

## Recovery update 0.1.350.0

Fixes Roulette launch feedback, authorized Bingo caller setup and DJ Deck clipping. Preserves all controls, six Blackjack seats, ten Hold'em seats, independent game windows and the ANARCHY theme.

Games retain their original venue, role and furniture requirements. Failed Roulette launches now show the exact reason in Games with Retry; authorized Bingo callers can use the original explicit setup/claim flow before private desk data arrives. No round is opened automatically. Focused isolated tests remain separate from physical FFXIV acceptance.

## App Home update 0.1.351.0

Introduces the ANARCHY app Home screen with six native apps and center Home navigation. Keeps tablet placement stable, all features and controls, independent game windows, six Blackjack seats, ten Hold'em seats and the 350 recovery fixes.

Six native apps replace the permanent top navigation strip. The center Home button returns to the app grid; Back, position lock and Do Not Disturb remain available. Original venue tools and role checks, background music and page/session state are retained. Games keep their independent windows and original venue/furniture gates. The 350 recovery fixes remain intact. Native fixtures remain separate from physical FFXIV acceptance.

## Owner sign-in and Home update 0.1.352.0

Adds owner sign-in before the tablet when no verified owner session is available, with Continue as guest and Home after login. Refines Home to the approved six-app design with sharp native vector icons, matching Segoe UI typography, compact venue access and a full-width independent radio switch. Retains all venue controls, standalone games, six Blackjack seats, ten Hold'em seats and previous recovery fixes.

Owner sign-in is presented before Home with an explicit guest route and unchanged owner authority. The approved jade Home uses six sharp native mint vector glyphs, native Segoe typography, a compact venue chip and a full-width responsive app grid. The center Home button returns to the apps; Back, position lock and Do Not Disturb remain available. Original venue tools and role checks, background music and page/session state are retained. Games keep their independent windows and original venue/furniture gates. The 351 Home and 350 recovery behavior remain intact. Native fixtures remain separate from physical FFXIV acceptance.

## Independent branding update 0.1.353.0

Removes retired radio-provider and venue branding from setup examples, URLs, fallback hosts and legacy default lists. Preserves custom radio settings, all controls, owner sign-in, the approved Home design and Segoe UI typography, and every independent game.

Legacy radio examples and obsolete diagnostic identifiers are removed from the active client. Relay hints follow the configured backend; custom independent servers remain supported. Native owner sign-in, jade Home and fonts, original controls, music, independent games and existing recovery behavior remain intact. Component licenses, notices and source archives stay unchanged. Payload/embedded-resource scans and native regressions are separate from physical FFXIV acceptance.
