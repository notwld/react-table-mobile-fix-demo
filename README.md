# React admin table: mobile fix demo

> **Independent demonstration, synthetic data, not client work.**

A small Next.js admin table whose Edit and Delete buttons could not be reached on a phone, shown before and after the fix.

![Before and after at 375px](docs/before-after-mobile.png)

[Watch the 40 second recording](docs/demo-recording.mp4) · Live demo: [before](https://react-table-mobile-fix-demo-notwlds-projects.vercel.app/before), [after](https://react-table-mobile-fix-demo-notwlds-projects.vercel.app/after)

## The problem

At 375px wide, the Actions column was off the screen. The table had a fixed minimum width of 920px, and its wrapper used `overflow: hidden`. The extra width was cut off, and touch users had no way to scroll to it.

## The fix

| | Before | After |
| --- | --- | --- |
| Phone layout | 920px table, cut off | One card per person below 768px |
| Desktop layout | Table | Table, which scrolls instead of being cut off if it ever runs out of room |
| Button height | 31px | 44px |
| Button names for screen readers | "Edit" on every row | "Edit Sara Khan", "Delete Sara Khan" |
| Keyboard focus | Browser default | Clear 3px outline |

Only one layout is active at a time. The other uses `display: none`, so screen readers and the Tab key skip it.

- Broken version: [`components/UsersTableBefore.tsx`](components/UsersTableBefore.tsx)
- Fixed version: [`components/UsersTableAfter.tsx`](components/UsersTableAfter.tsx)
- Styles for both: [`app/globals.css`](app/globals.css)

## The test

[`tests/mobile-actions.spec.ts`](tests/mobile-actions.spec.ts) opens the page at 375px and checks that all 16 buttons are fully on screen, that each one works when clicked, and that the page does not scroll sideways.

| Version | Result |
| --- | --- |
| After | **1 passed** |
| Before | **1 failed**, as expected: 16 of 16 buttons were outside the screen |

Full output: [`docs/test-result.txt`](docs/test-result.txt)

## Screenshots

| | Before | After |
| --- | --- | --- |
| Desktop, 1280px | ![Before, desktop](docs/before-desktop.png) | ![After, desktop](docs/after-desktop.png) |
| Phone, 375px | ![Before, phone](docs/before-mobile.png) | ![After, phone](docs/after-mobile.png) |

## Run it

```bash
npm install
npx playwright install chromium
npm run dev            # http://localhost:3000/before and /after
npm test               # tests the fixed version, passes
npm run test:before    # tests the broken version, fails on purpose
```

## Credits

- Built with AI assistance (Claude)
- Human review: pending
- All names and emails are invented. `example.com` is a reserved domain.
