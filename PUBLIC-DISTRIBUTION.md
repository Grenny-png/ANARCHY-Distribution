# ANARCHY public distribution

The native client is version `0.1.331.0`, listed under author **ANARCHY**.
Its assembly SHA256 is
`697c232653430dd286f9addec1edd4b5c09876b58ffa86b0fc20d5c6ea968cbb`.
This release updates the author listing, version metadata and the built-in API
fallback address to the hosted venue backend. Other runtime helper/tool binaries
and game assets are carried forward unchanged. Gameplay, features, controls and
the ANARCHY window theme remain unchanged.

The authorized server configuration continues to select
`https://aportal.grenny.lol` for the API/portal and
`https://anarchgith.grenny.lol/repo.json` for the install/update feed.
The built-in API fallback now also uses `https://aportal.grenny.lol` when no
configured or environment-provided API URL is available.
The configuration contains no account credentials or private service tokens.

Public packaging excludes debug symbols, the private native Deck source bundle
and unused PsyDoom demo/map/audio extras. Component licenses and applicable
corresponding source archives remain supplied. PsyDoom engine source is in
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

Package hashes and final verification status belong to the prepared release
manifest/checksum file. Metadata preparation alone does not verify a new binary
or establish physical FFXIV acceptance.
