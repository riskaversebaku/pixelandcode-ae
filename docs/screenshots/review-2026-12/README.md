# Portfolio review captures

These captures document the Home → Work → project → demo pass at 390px and
1440px.

## Page captures

- `home-1440.png`, `home-390.png`
- `work-1440.png`, `work-390.png`
- `work-pandora-1440.png`, `work-pandora-390.png`
- `pandora-top-1440.png`, `pandora-top-390.png`
- `pandora-1440.png`, `pandora-390.png`
- `questerland-top-1440.png`, `questerland-top-390.png`
- `questerland-1440.png`, `questerland-390.png`
- `home-ar-1440.png`, `home-ar-390.png`
- `work-ar-1440.png`, `work-ar-390.png`
- `pandora-ar-1440.png`, `pandora-ar-390.png`
- `questerland-ar-1440.png`, `questerland-ar-390.png`

The Top captures show the shared media frame and project context. The demo
captures show the local task controls and results.

## Motion evidence

`motion-start-*` and `motion-after-2s-*` are two-second interval captures.
Computed transforms during the run measured:

- 1440px: square moved 14.88px / 9.84px; code glyph moved 15.19px / 10.90px.
- 390px: square moved 15.00px / 9.75px; code glyph moved 15.13px / 10.85px.

Pause stops both transforms. The preference survives refresh, and reduced
motion keeps the field static.

## Interaction checks

- Questerland and Pandora tasks and resets pass in English and Arabic.
- Questerland was completed by keyboard at 390px in both languages.
- Pandora keeps the bracelet and selected-piece tray above the picker on phones.
- All 13 demos were re-exercised in both languages.
- All 13 detail pages render a 16:9 media frame without horizontal overflow at
  390px or 1440px.
- Filtered Back navigation, language switching and `#demo` anchors retain the
  relevant project state.
