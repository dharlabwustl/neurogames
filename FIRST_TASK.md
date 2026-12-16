# First assignment for Codex

Implement Missing Link as a new playable mode. Read AGENTS.md and README.md, run the baseline tests, then work through implementation and verification in this session.

1. Use data/brachial-plexus.json as the source for the new mode. Create a small reproducible Node script to export browser-ready data into docs/ so the game also works offline. Add a test that detects stale exports. Keep the existing puzzles intact.
2. Add a relative link from the main page to docs/missing-link.html and a return link. Reuse the visual style and study diagram positions from the existing puzzle. Provide core and expanded options.
3. Show all correct names in place. Randomly hide 1, 3 or 5 unique directed edges. The player selects an origin and a destination to restore each missing connection. Support keyboard, mouse and touch. Reject self-links and duplicates. Allow undo and a fresh round.
4. Check the answer against the original graph. Report correct, incorrect and missing edges. Explain incorrect choices and identify the expected origin after revealing. Show answer and Resume must preserve the attempt. Award completion only for an exact directed match.
5. Test every edge individually, multiple missing links, reversed arrows, wrong connections, the two median inputs and three long thoracic inputs. Verify the existing games and flashcards remain accessible. Document how to run and summarize changed files and test results.

Keep the scope to this mode. Leave clinical simulation, new flashcards, framework migration and publication for later.
