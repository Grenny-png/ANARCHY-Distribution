# Component source access

The private ANARCHY application repository is separate from the source access
provided for independently licensed components. The public release ZIP retains:

| Component | Source and notices supplied with the release |
| --- | --- |
| Modified PsyDoom 1.1.1 | `arcade-psydoom-runtime/PsyDoom-native-source.zip`: complete selected engine/dependency/build/bridge source, pinned upstream commit `2c50690b6e0ae26cbb83ad9039d24748f76275f8`; GPL text and toolchain notices in `licenses/` |
| UnityDoorstop 4.6.0 | `arcade-liminascent-runtime/corresponding-source/UnityDoorstop-v4.6.0-source.zip`; LGPL-2.1 text in `licenses/` |
| Liminascent adapter | `arcade-liminascent-runtime/corresponding-source/ANARCHY-Liminascent-adapter-source.zip`; original Unity game excluded |
| Browser adapter | `arcade-web-runtime/ArcadeWebHost-source.zip`; CEF/CefSharp license files and complete Chromium credits in `licenses/` |

PsyDoom's upstream `extras/` demo/map/audio collection is omitted from the source
bundle. It is not an input to the selected engine build. Every remaining source
entry, its dependency licenses, Windows compile resources and the modified
transport/build scripts are retained unchanged. Original disc/game data is not
part of the engine source offer.

The proprietary native Deck validation source and the main application source
are not a public source offer. Their removal from this public package does not
alter the helper assemblies. MIT dependency license texts remain supplied.

The unchanged Cinema tools retain their exact pinned upstream source/build
provenance:

- libmpv build: [mpv-winbuild `2026-12-13-55de5f1627`](https://github.com/zhongfly/mpv-winbuild/tree/2026-12-13-55de5f1627),
  [mpv source](https://github.com/mpv-player/mpv) and the packaged
  `cinema-tools/CINEMA-THIRD-PARTY-NOTICES.txt`. This is the dynamically loaded
  LGPL build and keeps compatible-library replacement available.
- [yt-dlp `2026.12.12` source/licensing](https://github.com/yt-dlp/yt-dlp/tree/2026.12.12#license).
  The standalone executable has bundled dependency terms in addition to the
  upstream source's Unlicense; the package retains its GPL text and notices.
- [Deno `v2.9.9`](https://github.com/denoland/deno/tree/v2.9.9) and the packaged
  MIT/license notices.

These are recorded provenance/source-access locations, not a claim that generic
upstream links alone establish a complete matching source distribution for every
transitive binary component. The release manifest distinguishes verified local
source archives from external source locations. No new blanket application
license or private-core source offer is created here.
