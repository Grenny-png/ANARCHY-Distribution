# ANARCHY public distribution

Client assembly SHA256:
`84d4056318c008facbfb059ce98f7abc4add8f3f2b76ad9217629be511458b4b`.

The native client is version `0.1.334.0`, listed under author **ANARCHY**.
Its Description and Punchline retain the exact values from the previous release.

This client release adds automatic server-delivered NEON cabinet preparation,
with bounded downloads, pinned archive/file verification, atomic installation,
progress and cancellation. The persistent cache survives plugin updates without
replacing character saves or other installed games. Original game controls,
artwork, rules, layout and the ANARCHY theme are unchanged. Live-audio transport
fixes from the previous release are retained unchanged. Backend asset routes are
deployed separately from the plugin ZIP.

The hosted configuration continues to select `https://aportal.grenny.lol` for the
API/portal and `https://anarchgith.grenny.lol/repo.json` for the install/update feed.
It contains no account credentials or private service tokens.

Public packaging excludes debug symbols, private native Deck source and unused
PsyDoom demo/map/audio extras. Component licenses and applicable corresponding
source archives remain supplied. PsyDoom source is in
`arcade-psydoom-runtime/PsyDoom-native-source.zip`; Doorstop and the Liminascent
adapter source are in `arcade-liminascent-runtime/corresponding-source/`.
Browser adapter source and complete Chromium notices are in `arcade-web-runtime/`.
Cinema source/build locations remain in its notices and public `SOURCES.md`.
The private application source is not a public source offer. Original
proprietary status and dependency terms remain; no blanket license is assigned.

Original NEON game/JRE files prepare from the server when opening the cabinet.
The Liminascent game and PsyDoom disc data remain separate local requirements.
Browser games stay author-hosted. No profiles, saves,
imported music, backend state or account credentials are packaged.

Final package hashes and verification status belong to the prepared release
manifest/checksum file. Metadata preparation alone does not verify a new binary
or establish physical FFXIV acceptance.
