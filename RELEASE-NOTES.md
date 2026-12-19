ANARCHY **0.1.335.0** · Windows x64 · Dalamud API 15

PsyDoom and Liminascent now use the same automatic first-use setup as NEON.
Players open the cabinet and press Play; no separate game ZIP, installer script
or path selection is required. The approved packages are downloaded with progress,
verified against pinned archive and original-file identities, and activated only
when complete. Interrupted preparation can be retried safely.

All managed game packages coordinate updates to the same installation map, so
concurrent preparation preserves every game entry. The existing NEON worker is
unchanged. Game caches persist across client updates, while character saves,
rebindings and other installed games remain separate and preserved.

Arcade helpers reuse XIVLauncher's existing .NET runtime on standard installations;
the child process receives the runtime location without changing global settings.
Vampire: No Survivors and Hollow Knight continue to load their original
author-hosted browser builds. Original controls, mouse capture/Shift+F1 release,
gameplay, artwork and the ANARCHY theme are unchanged.

PsyDoom first use prepares about 414 MB; Liminascent about 167 MB; NEON about 32 MB.
Subsequent native-game launches reuse the verified cache. The user confirmed
distribution permission for the exact original packages, including GEC/Doom game
data. Their component notices and original authorship remain intact.

Venue API/portal: https://aportal.grenny.lol
Player feed: https://anarchgith.grenny.lol/repo.json

Use `ANARCHY.zip` under tag `v0.1.335.0`. Earlier assets remain immutable.
Physical FFXIV acceptance remains separate from software and production download
verification. Backend asset endpoints are deployed separately from this ZIP.
