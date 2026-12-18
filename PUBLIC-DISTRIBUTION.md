# ANARCHY public distribution

This release retains the verified native-layout `ANARCHY.dll` version
`0.1.330.0`, SHA256
`24d7c7b2bc84c9f0b4a0bd2761119f29f5bdb8c6b566ee71f73ed61f7feac8ae`.
Runtime assemblies, executable tools, original plugin artwork and the adapter
JAR are unchanged from the verified local package.

Public packaging omits debug symbols, the private native Deck source bundle and
PsyDoom's unused upstream demo/map/audio extras. The retained PsyDoom
engine/dependency/build/bridge source is unchanged. Packaged runtime file maps
were updated for those removals, and build-machine destination/timestamp
metadata was removed from the Cinema provenance file. The authorized server
configuration now selects `https://aportal.grenny.lol` for the API/portal and
`https://anarchgith.grenny.lol/repo.json` for the update feed. These are distribution
and endpoint changes; gameplay, controls and runtime binary code are unchanged.

Component licenses and applicable corresponding source archives remain supplied.
PsyDoom engine source is in `arcade-psydoom-runtime/PsyDoom-native-source.zip`;
Doorstop and the Liminascent adapter source are in
`arcade-liminascent-runtime/corresponding-source/`. Browser adapter source and
complete Chromium notices are in `arcade-web-runtime/`. Exact Cinema source/build
locations remain in its component notices and public `SOURCES.md`.
The private ANARCHY application source is not a public source offer. Original
author/dependency notices retain their terms; no new blanket license is assigned.

The original NEON game/JRE package, Liminascent game and PsyDoom disc data must be
installed separately. Author-hosted browser games are not rehosted. No profiles,
saves, imported music, backend state or account credentials are packaged.
`ANARCHY.server.json` contains only public ANARCHY service addresses. The separate
backend/feed deployments must be reachable; the configuration contains no
account credentials or private service tokens.
