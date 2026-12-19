# ANARCHY

Install and update the ANARCHY venue plugin through this custom Dalamud feed:

```text
https://anarchgith.grenny.lol/repo.json
```

1. Start FFXIV through XIVLauncher with Dalamud enabled.
2. Open `/xlsettings`, select **Experimental**, add the URL under **Custom Plugin Repositories**, and save.
3. Open `/xlplugins`, find **ANARCHY**, and install it. Open the plugin with `/anarchy`.

The release targets Windows x64, Dalamud API 15 and version `0.1.334.0`.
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

Opening the NEON cabinet prepares its four original games automatically from the
ANARCHY server. There are no manual game ZIP, script or folder-selection steps.
The verified cache and character saves remain outside versioned plugin folders.
PsyDoom disc data and Liminascent remain separate game dependencies; browser
titles stay author-hosted. No personal saves, music or credentials are packaged.

Version `0.1.334.0` adds managed NEON asset preparation with progress and safe
cancellation. Author **ANARCHY**, Description/Punchline, original game rules,
controls, artwork and the native theme are unchanged. Use `ANARCHY.zip` from
`v0.1.334.0`; previous release assets are not overwritten. Backend asset delivery
is deployed separately from this client release.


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
