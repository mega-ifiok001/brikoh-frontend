# (storefront) route group

Public, subdomain-routed merchant storefronts (e.g. `mystore.oja.app`).
Empty shell — populated starting Phase 6/7 per the execution playbook.
Subdomain -> tenant resolution will be handled in middleware.ts (root of
the app), which rewrites incoming requests into this group.
