# ANARCHY public distribution

Client assembly SHA256:
`15fbae804f79b12c117032f955f875a4932dcb8a272f667864ba7dc942cf6a8f`.

The native client is version `0.1.333.0`, listed under author **ANARCHY**.
Its Description and Punchline retain the exact values from the previous release.

This client release updates live-audio ICE discovery and refreshes non-trickle
SDP after candidate gathering for the sender and listener. It also bounds session
cleanup and rejects unsafe session URL origins/automatic redirects. Game rules,
artwork, input controls, layout and the ANARCHY theme are unchanged. Backend and
relay fixes are separate deployments, not changes certified by this client ZIP.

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

Original NEON game/JRE files, the Liminascent game and PsyDoom disc data must be
installed separately. Browser games stay author-hosted. No profiles, saves,
imported music, backend state or account credentials are packaged.

Final package hashes and verification status belong to the prepared release
manifest/checksum file. Metadata preparation alone does not verify a new binary
or establish physical FFXIV acceptance.
