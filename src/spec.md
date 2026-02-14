# Specification

## Summary
**Goal:** Build a single-page romantic Valentine prompt that nudges the user to choose “Yes” by making the “No” button evasive, then reveals a meme confirmation.

**Planned changes:**
- Create a centered, single-purpose UI with the question “Will you be my Valentine?” and exactly two buttons: “Yes” and “No”.
- Implement an evasive “No” button that repositions on hover (desktop) and touch interaction (iPad), staying visible and within the viewport.
- Implement the “Yes” confirmation state that replaces/overlays the prompt with a meme image and the text “Good choice”, and remains persistent.
- Apply a consistent romantic pink-and-white theme with clean layout, romantic typography/accents, and touch-friendly responsive sizing for iPad Chrome.
- Add and reference a static meme image asset from `frontend/public/assets/generated`.

**User-visible outcome:** On iPad or desktop, the user sees the Valentine question with “Yes/No”; “No” dodges interaction, and tapping “Yes” shows a “Good choice” meme confirmation that stays on screen.
