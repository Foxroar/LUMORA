# LUMORA — The Living Architecture of Knowledge
Independent product incubated in Autonomia; no runtime dependency on Autonomia. Worldroots README reviewed: regional discovery and saved listings, not a general personal knowledge graph.

## Product
Capture, connect, understand, create. Archive, Constellation, Laboratory, Timeline, Muse. Accessible list alternatives to graph. Dark teal/gold visual language, responsive iPad-first. Primary initial audience: curious multidisciplinary creators and researchers.
## V0
Local-only non-sensitive prototype, no credentials or AI needed. Create/edit/delete text notes and URL references, search title/body/tags, manually link nodes with typed relationship and explanation, navigate graph and list, chronological view, JSON export/import with validation and explicit replacement confirmation. Delete node removes incident edges. Demo data clearly marked. No background ingestion, external URL fetching, or cloud sync. Browser storage is not encrypted or durable backup; disclose this. 
## Model
Versioned workspace with nodes (id, title, body, kind, tags, source URL optional, createdAt, updatedAt, evidence status) and edges (id, from, to, relation, explanation, status, createdAt). Status distinguishes sourced claim, personal association and hypothesis; sourced does not mean independently verified. Future asset references use Continuum manifest. Never silently infer factual links.
## Later
Laboratory collections and synthesis drafts; optional Muse with citations to selected nodes, explicit consent before sending data, suggestions accepted/rejected by user. Cloud auth and tenant isolation before private hosted data. Cross-app explicit import/export before sync. No subscription lock-in for export. Proposed pricing free/$12/$24 monthly, unvalidated.
## Acceptance
Create two nodes, connect, reload, search, export/import round trip, delete with edge cleanup; invalid import preserves existing state; accessible keyboard and touch controls; no external requests in local mode. Test on mobile Safari and desktop. Keep prototype separate from existing Autonomia UI and public bundles. Standalone repository approved; deployment requires review.
