# ANARCHY

Install and update the ANARCHY venue plugin through this custom Dalamud feed:

```text
https://anarchgith.grenny.lol/repo.json
```

1. Start FFXIV through XIVLauncher with Dalamud enabled.
2. Open `/xlsettings`, select **Experimental**, add the URL under **Custom Plugin Repositories**, and save.
3. Open `/xlplugins`, find **ANARCHY**, and install it. Open the plugin with `/anarchy`.

The release targets Windows x64, Dalamud API 15 and version `0.1.330.0`.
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

The four original NEON games, PsyDoom disc data and Liminascent's original Unity
game require separate local assets. The two browser games stay author-hosted.
Game downloads, ROMs, imported music, personal profiles and saves are not supplied
by this release. Keep your configuration and saves when updating.

The first feed release has the same `0.1.330.0` version as the current local
development build; an equal version is not a newer update. Later releases must
increment the assembly and feed version together.
If you installed the earlier package with the incorrect domain, use the corrected
`ANARCHY-grenny.zip` release or update only `ANARCHY.server.json` to the
addresses documented here. An equal-version feed entry does not automatically
replace an existing installation's endpoint configuration.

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
