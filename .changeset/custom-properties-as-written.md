---
'cssnano': minor
---

fix(cssnano): keep the values of custom properties as written

A style query or a script compares the value of a custom property as text, so `@container style(--theme:black)` stopped matching when `--theme:black` became `--theme:#000`. `minifyGradients`, `calc`, `normalizeString` and `normalizeUrl` now leave custom properties and the `initial-value` of an `@property` alone, and `colormin` leaves custom properties alone by default. Pass `colormin: { transformCustomProperties: true }` to minify their colors again. Comments are still removed, `convertValues` still shortens an `initial-value`, and the arguments and results of an `@function` are still minified.
