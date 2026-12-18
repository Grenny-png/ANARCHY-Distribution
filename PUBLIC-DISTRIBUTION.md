# ANARCHY public distribution

Client assembly SHA256:
`d171e19f83b5047f68daf4b69168ad5bb74ad649def49b2e7bf576327142c387`.

The native client is version `0.1.332.0`, listed under author **ANARCHY**.
This release corrects the packaged description and punchline to match the feed:

- Description: Bring your venue to life with games, music, cinema, lighting and shared activities. Manage your venue through the ANARCHY portal.
- Punchline: Games, music and venue tools for FFXIV.

Runtime code, gameplay, features, controls and the ANARCHY window theme remain
unchanged. Other runtime helper/tool binaries and game assets are carried forward
unchanged. The authorized hosted configuration continues to select
`https://aportal.grenny.lol` for the API/portal and
`https://anarchgith.grenny.lol/repo.json` for the install/update feed.
The configuration contains no account credentials or private service tokens.

Public packaging excludes debug symbols, private native Deck source and unused
PsyDoom demo/map/audio extras. Component licenses and applicable corresponding
source archives remain supplied. PsyDoom engine source is in
`arcade-psydoom-runtime/PsyDoom-native-source.zip`; Doorstop and the Liminascent
adapter source are in `arcade-liminascent-runtime/corresponding-source/`.
Browser adapter source and complete Chromium notices are in `arcade-web-runtime/`.
Exact Cinema source/build locations remain in its component notices and public
`SOURCES.md`. The private ANARCHY application source is not a public source offer.
Original author/dependency notices retain their terms; no new blanket license is
assigned.

The original NEON game/JRE package, Liminascent game and PsyDoom disc data must be
installed separately. Author-hosted browser games are not rehosted. No profiles,
saves, imported music, backend state or account credentials are packaged.

Final package hashes and verification status belong to the prepared release
manifest/checksum file. Metadata preparation alone does not verify a new binary
or establish physical FFXIV acceptance.
