# Must See TV Comedies — Trivia Challenge

A 430-question trivia quiz combining four iconic sitcoms: **Seinfeld**, **Friends**, **The Office**, and **Parks & Rec**. Each round draws 30 random questions with two layers of balance — equal show representation and difficulty distribution — so every playthrough feels fair across all four shows.

Built as a single-page HTML app — no build step, no dependencies — drop it on GitHub Pages and play.

## Files

- **`index.html`** — the full quiz app (HTML, CSS, and JS all in one file)
- **`questions.js`** — the merged 430-question bank, with a `show` tag on each question

The episode source for each question is shown to the player inline, right after they answer it.

## Each round

| Difficulty | Points each | Per round | Max per round |
|------------|-------------|-----------|---------------|
| Easy       | 1           | 10        | 10            |
| Medium     | 3           | 12        | 36            |
| Hard       | 5           | 8         | 40            |
| **Total**  |             | **30**    | **86**        |

### Show balance

Every round contains 30 questions split across the four shows as **8 / 8 / 7 / 7** — which two shows get 8 and which two get 7 is randomized each round. Over many rounds, each show averages exactly 7.5 questions per round (25% of the total).

Each show's allocation is further split by difficulty:
- **Shows getting 8 questions** → 3 Easy + 3 Medium + 2 Hard
- **Shows getting 7 questions** → 2 Easy + 3 Medium + 2 Hard

This guarantees every round hits exactly 10 Easy / 12 Medium / 8 Hard regardless of which shows drew the extra question.

### Underlying bank

| Show           | Questions | Easy | Medium | Hard |
|----------------|-----------|------|--------|------|
| Seinfeld       | 150       | 50   | 60     | 40   |
| Friends        | 150       | 50   | 60     | 40   |
| The Office     | 65        | 20   | 25     | 20   |
| Parks & Rec    | 65        | 20   | 25     | 20   |
| **Combined**   | **430**   | 140  | 170    | 120  |

### Choice randomization

Multiple-choice answers are shuffled at runtime, so the correct answer's letter position (A/B/C/D) is randomized for every question. Replay a question and the choices appear in a different order.

## How to put this on GitHub Pages

1. **Create a new GitHub repo** (e.g. `must-see-tv-trivia`). Keep it public.
2. **Upload these three files** to the root of the repo (`index.html`, `questions.js`, `README.md`).
3. **Enable GitHub Pages**: Settings → Pages, Source = Deploy from a branch, branch = `main`, folder = `/ (root)`, Save.
4. **Wait ~30 seconds**, then visit `https://<your-username>.github.io/must-see-tv-trivia/`.

## Editing the questions

Open `questions.js`. Each entry has this shape:

```js
{
  "id": 1,
  "show": "seinfeld",
  "showLabel": "Seinfeld",
  "difficulty": "easy",
  "points": 1,
  "q": "What is Kramer's first name?",
  "choices": ["Cosmo", "Kenny", "Clayton", "Carl"],
  "answer": 0,
  "episode": "Revealed in S6E11 — \"The Switch\""
}
```

To add questions, just append more entries. The `id` should be unique. The round-draw logic adapts automatically as long as each `show` has enough questions in each difficulty tier (minimums: 3 Easy / 3 Medium / 2 Hard per show).

---

*No affiliation with NBC, Sony Pictures Television, Warner Bros., Universal, or any rights holder. Trivia only — all character names and episode references belong to their respective owners.*
