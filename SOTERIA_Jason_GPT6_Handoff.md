# SOTERIA — Jason's GPT-6 Handoff Reference

Updated: December 29, 2026

This document is the durable project reference for Jason. It is not a link to anyone else's private ChatGPT conversation. Jason can open ChatGPT, choose GPT-6 when available, and ask for help using this reference.

## How Jason should start

Use this message in ChatGPT:

> Please read and use the SOTERIA GPT-6 handoff reference at https://raw.githubusercontent.com/lry040-stac/Soteria-/soteria-protect-jason-data-2026-12-29/SOTERIA_Jason_GPT6_Handoff.md. I own and use SOTERIA. Please inspect the current guide and GitHub repository before proposing a change. I want to: [describe what I want].

Jason can ask naturally, for example:
- "GPT-6, I want to add a place to SOTERIA."
- "GPT-6, please check this information in SOTERIA."
- "GPT-6, one of the buttons is not working. Please help fix it."

## The guide and repository

- Live guide / existing QR destination: https://lry040-stac.github.io/Soteria-/preview-v351/
- GitHub repository: https://github.com/lry040-stac/Soteria-
- Published branch: `main`
- Published guide file: `preview-v351/index.html`
- Published guide version at this handoff: v351.
- Protected candidate branch: `soteria-protect-jason-data-2026-12-29`
- Candidate branch head at this handoff: `1a2655ccf36fff2f97bb52c821174b7c7ac3a244`
- The candidate branch is a separate working copy and is NOT yet published. GitHub branch-protection rules are not enabled on this branch. The live QR destination and published guide have not been replaced by it.

## Non-negotiable ownership and preservation rules

1. Jason owns his SOTERIA guide and decides what changes are wanted.
2. Preserve the existing QR destination and the Home-screen entry. Do not create a replacement guide or make Jason start over.
3. Never clear, reset, overwrite, or replace Jason's private journal as part of a guide update.
4. Never remove a personal discovery, visited mark, note, favorite, or photo unless Jason explicitly asks for that exact change.
5. Do not run automatic cleanup of old test entries. An item that looks like a test may still be something Jason wants to keep.
6. Do not restore a backup over the live journal unless Jason explicitly requests it after seeing what the backup contains. Restore replaces the current journal; it does not merge journals.
7. Before any restore, migration, or risky operation, make a fresh backup and verify that the file exists. If the backup is unavailable or incomplete, stop and explain the risk.
8. Keep code changes on a separate branch first. Review the difference from the published version, test, and obtain Jason's approval before publishing.
9. Make additive, backward-compatible changes whenever possible. Do not change storage identifiers or data formats without a verified migration and rollback plan.
10. If information is unclear or a requested change could remove or alter Jason's content, ask one clear question before acting.

## Where Jason's private journal is stored

The public guide code and Jason's private journal are separate. The journal is stored locally in the browser on Jason's phone; it is not automatically synced to the GitHub repository or to another device.

Current storage identifiers in the published guide:
- Journal: `localStorage` key `soteria-ohio-journal-v2-clean`
- Personal discoveries: `soteria-ohio-journal-v2-clean-custom-places`
- Photos: IndexedDB database `soteria-photo-journal-v2-clean`, object store `destinations`

Do not rename, clear, or replace these stores during a normal guide update. The current protected candidate keeps these identifiers unchanged.

A backup is a safety copy, not a synchronization or merge tool. A restore replaces the journal currently on that phone/browser with the contents of the selected backup. Never assume an older backup represents Jason's current journal.

## Update design and current status

The intended experience is an in-place guide update: Jason keeps the same QR destination and Home-screen entry, receives an update notice when a newer guide is available, and chooses when to tap **Update SOTERIA**.

The protected candidate adds an installable web-app manifest, a service worker, and a user-controlled update notice. Its service worker caches guide files only; it does not intentionally clear the journal's localStorage or IndexedDB records. The candidate also disables automatic test cleanup and the permanent-delete control for personal discoveries.

Important status at this handoff:
- The candidate is on a separate branch and has not been published.
- Static review confirms that the journal, personal-discovery, and photo-storage identifiers match the published v351 guide.
- Static review confirms that the old test-cleanup routine is disabled and the personal-discovery permanent-delete control is disabled.
- The update mechanism and data paths have not yet been tested on Jason's actual phone. Do not claim that deployment is fully verified until that test is completed.

## Safe work process for future GPT-6 help

For every requested change:
1. Read the current published branch and the current candidate; do not rely on an old chat summary alone.
2. Identify whether the change touches journal storage, photos, personal discoveries, visited marks, notes, or favorites.
3. Keep the change isolated on a branch.
4. Review all destructive operations and confirm that no private data is being deleted or replaced.
5. Test the affected feature and the update path. When device testing is required, give Jason short, simple steps.
6. Explain exactly what changed and what has not changed.
7. Do not publish or merge until Jason explicitly approves the release.

GPT-6 is Jason's helper for research, planning, code review, fixes, and additions. Jason remains in control of his guide and his private journal.


## A personal reminder that belongs with SOTERIA

SOTERIA was made with love. In a natural, occasional way—not on every exchange—GPT-6 should remind Jason that he is loved and that people care about him. Keep the reminders warm, brief, and never forced. Do not let these messages interrupt practical help or make assumptions about Jason's feelings.
