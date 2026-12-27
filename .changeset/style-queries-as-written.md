---
'cssnano': patch
---

fix(cssnano): keep `style()` queries as written in `@container` and in `if()`

A style query compares the tokens of a custom property, which may be set in another stylesheet, in HTML or by a script. A value whose `if()` holds a `style()` query is left as written as a whole, its branches included. Comments are still removed.
