ANARCHY **0.1.333.0** · Windows x64 · Dalamud API 15

This client update improves live-audio connections on public networks. Sender
and listener setup discover the relay's advertised ICE services and refresh the
non-trickle SDP after candidate gathering, so the offer includes the newly
collected network candidates rather than an earlier snapshot.

Listening-session cleanup uses a bounded timeout. Automatic HTTP redirects are
disabled, and returned session URLs must retain the streaming endpoint's origin
before the client uses them for cleanup. These changes address live-audio
connection/reconnect handling; game rules, artwork, controls, layout and the
ANARCHY theme are unchanged. Author **ANARCHY**, Description and Punchline retain
their current values.

Backend and relay fixes are deployed separately. This client release does not
claim that backend changes are part of its assembly or package verification.

Hosted endpoint defaults remain:

- Venue API and portal: **https://aportal.grenny.lol**
- Install/update feed: **https://anarchgith.grenny.lol/repo.json**

Use `ANARCHY.zip` under tag `v0.1.333.0`. Keep your configuration and saves when
updating; all earlier release assets remain unchanged.

Manual feed fallback:

```text
https://raw.githubusercontent.com/Grenny-png/ANARCHY-Distribution/refs/heads/codex/initial-release/repo.json
```

Original external game assets remain separately installed or author-hosted.
Component credits, license texts and applicable corresponding source remain
supplied. Profiles, saves, imported music and account credentials are excluded.

Final package hashes and verification status are recorded in
`release-manifest.json` and `SHA256SUMS.txt` when the verified package is prepared.
Protocol checks do not establish two physical FFXIV clients or live in-game
listening acceptance.
