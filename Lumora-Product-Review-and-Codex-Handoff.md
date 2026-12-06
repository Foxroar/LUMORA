# LUMORA | Product critique and Codex handoff

**Recommendation:** Build Lumora as a research studio for one creative project at a time, not as a vault for everything a person knows. Make it easy to pick up a project weeks later and recover **what you found, why it mattered, and what you wanted to try next**.

- [Lumora repository](https://github.com/Foxroar/LUMORA)
- [Original design references and discussion](https://chatgpt.com/c/6b14a4a0-d018-83ea-a7a6-0c76f00b6d65?messageId=02096dd0-692c-4c1a-b65c-6f8d6c52fbaf)
- [Product spec](https://github.com/Foxroar/LUMORA/blob/main/PRODUCT.md) and [release checklist](https://github.com/Foxroar/LUMORA/blob/main/RELEASE-CHECKLIST.md)

This brief is based on the chat, the four visual references, and a source review. It is **not** a claim that the app or its data-recovery workflow passed on an iPad. Use current repository state, not an old ZIP. This brief is for consideration and review; it is not authorization to merge or deploy.

## What to keep

- **Recoverable, traceable, user-controlled memory.** Keep source links, typed relationships, snapshots, and portable exports. Keep a source’s claim distinct from a personal association or a hypothesis; even a sourced claim is not automatically verified.
- **The visual identity.** The dark library with floating blueprints is the best mood reference; the gold-and-teal orbital image is the strongest guide for the map. Use that atmosphere in the shell and focused map, without sacrificing the text or control contrast on iPad.
- **Source-linked synthesis.** Let someone turn two or three references into an original idea card with working links back to each input. That’s more useful than another pile of saved links or a graph without explanations. Keep suggested connections optional and explain the reason for each; shared tags do not prove a relationship.
- **A standalone app.** Grab It helps you find something; Lumora helps you use it. No direct integration is needed to test the distinction.

## What to change, and why

| What I saw in the prototype | Recommended change |
| --- | --- |
| One long page puts capture, classifications, links, suggestions, synthesis, timeline, and recovery in the same workflow. | Make **Continue project** and **Quick capture** the obvious entry points. Keep recovery and portability accessible in workspace settings rather than at the end of the writing flow. |
| Capture shows tags and evidence classification before a user has had a chance to think. | Allow a note or URL with an optional **Why I saved this** line. Let title refinement, tags, classifications, and links happen later. Do not silently classify new notes as facts. |
| The dense reference graphs are striking, but it’s hard to tell where to tap. | Start the **Constellation** at the selected idea with a few labeled, direct connections. Use a readable list with the same links and actions. Tap to inspect; don’t rely on hover or make zooming a prerequisite. The all-project view can come later. |
| Engine names explain the architecture but not what a first-time user can do. | Keep Mnemosyne, Ideara, Aurelia and other module names internal. Prefer plain labels such as **Recent work**, **Related notes**, **New idea**, and **Export backup**. |
| Good prototype safeguards aren’t evidence of reliable everyday storage. | Distinguish **saved in this browser** from **backup exported to Files**. Keep the current workspace intact if import fails, and warn before replacing it. Clarify what the export includes and how local recovery history differs from a portable backup. Use non-sensitive material while prototype storage is unencrypted. |

## First milestone: one project, from discovery to return

**Start with one named workspace.** Reuse the current note, linking, synthesis, and backup capabilities before adding schema changes or a new multi-project system.

1. **Continue:** The home screen shows the current project question, recent work, and a short editable next step. Make it obvious where to resume.
2. **Capture and connect:** From iPad Safari, save five non-sensitive references for one real question. Add context to at least one and link two. The project, source, and relationship should be reachable without opening the full graph.
3. **Create:** Turn two references into one idea card. Example: a Chladni plate demonstration and a cathedral floor plan inspire a RESONANCE visual experiment. The links should show where the inspiration came from, not imply a historical or scientific connection.
4. **Export and reopen:** Save an editable workspace backup to Files and reopen it in a clean test workspace. Verify the idea card, source URLs, relationships, and “why I saved this” text survive. Verify invalid import leaves existing notes intact. Keep a backup before testing any destructive flow.
5. **Return after a week:** Without reading this brief, find the original sources, recover why they were useful, and identify the next step. Compare the time and hesitation against doing the same with Notes or bookmarks. The point is a clearer return to the work, not a longer session or more nodes.

**Acceptance:** Quick capture works by touch without mandatory tagging or classification; an idea card opens each original source; the focused map and list reach the same notes; save/reload and export/import preserve the test project; and the user can resume without reconstructing their reasoning from scratch. Record exact build, browser/device, and first failing step. Desktop or automated passes are useful but do not count as a Safari touch or Files pass.

## Codex starting instructions

1. Inspect current `main`, `AGENTS.md`, README, release checklist, tests, and any active branch before changing code. Confirm the existing flow before replacing it. Resolve documentation commands against the actual standalone repo layout; the reviewed release checklist still referenced the old `observatory/mnemosyne/` path.
2. Propose the smallest reviewable change that improves capture and resuming work while preserving existing data and export compatibility. Prefer finishing this loop to adding additional engines, immersive navigation, AI, cloud sync, or wider Foxroar integration.
3. Test the data path before polishing visuals: save, reload, stale-tab refusal, bad import, export and reopen. Report automated, desktop, and physical iPad checks separately. If a device check remains pending, say so explicitly.
4. Keep the current main branch, Autonomia history, and existing files intact. Work on a review branch if implementation is requested. No merge, deployment, live data transfer, or publication from this brief alone.

**Decision rule:** If someone doesn’t reliably get back to an idea faster, simplify capture and retrieval before making the constellation bigger.
