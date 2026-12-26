---
'cssnano': patch
---

fix(cssnano): preserve what `revert-rule` rolls back to

`revert-rule` ignores the declarations of its own rule, so moving a declaration into or out of that rule can change the result. cssnano no longer merges rules, removes duplicates or discards nested rules and at-rules when doing so would change the value that `revert-rule` gives.
