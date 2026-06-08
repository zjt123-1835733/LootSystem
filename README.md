# Dungeon Loot Tracker — CA10 (Event-Driven Programming)

A browser-based loot system. The user enters a loot name and value, clicks
**Add Loot**, and the item is stored in an array of objects. The list and the
running total update on the page each time an item is added.

This is the web version of the earlier terminal loot program. The data
structure (array of objects) and the logic (loops, dot notation) are the same.
The only change is that a **button click event** starts the process instead of
a `while` loop.

## File structure

```
loot-system/
├── index.html        # semantic, ADA-friendly page + metatags
├── css/
│   └── styles.css    # provisional layout (refactored to grid next week)
├── js/
│   └── app.js        # event-driven logic + debugging reflection
├── images/
│   └── validation.png   # ADD THIS: screenshot of W3 validator results
└── README.md
```

## How it works (requirement mapping)

- **getElementById** — every element is cached once at the top of `app.js`.
- **addEventListener** — the Add Loot button listens for `click`.
- **State persists** — `lootItems` is declared at top level, so data survives
  across clicks.
- **One array of objects** — each item is `{ name, value }`.
- **Loops** — one loop renders the list, a separate loop sums the total.
- **Dot notation** — `currentItem.name`, `lootItems[i].value`.
- **Validation (if statements)** — empty name, empty/non-numeric value, and
  negative value are all rejected; invalid data is never pushed to the array.
- **On-page output only** — no `alert`, `prompt`, `console.log`, or
  `document.write`. Messages and results are written into the DOM.

## Run locally

Open `index.html` in a browser, or use a local server (e.g. the VS Code Live
Server extension). No build step or dependencies.

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files to the default branch.
2. Repo **Settings → Pages → Build and deployment**: deploy from the branch
   root (the folder that contains `index.html`).
3. Wait for the published URL, then confirm the deployed page works with no
   console errors or warnings.

## Submission checklist

- [ ] URL to the GitHub repository
- [ ] URL to the gh-pages deployment (works with no errors/warnings)
- [ ] Replace `name="Your Name"` in `index.html` and `app.js`/README as needed
- [ ] Run the page through the [W3 HTML validator](https://validator.w3.org/)
      and save the screenshot to `images/validation.png`
- [ ] Confirm keyboard focus is visible and labels are associated (ADA)
- [ ] No broken file paths (css/, js/, images/ all resolve)
