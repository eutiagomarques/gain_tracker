<h1><img src="assets/images/icon.png" alt="" width="40" align="top">&nbsp; Gain Tracker</h1>

[![CI](https://github.com/eutiagomarques/gain_tracker/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/eutiagomarques/gain_tracker/actions/workflows/ci.yml)

A strength training app for Android and iOS that works without an internet connection. Plan your routines today; workout logging and personal records come next.

![Three screens of the app: the list of routines, a routine being edited with load and reps for each set, and the exercise search in dark mode](docs/cover.png)

<sub>The interface is in Brazilian Portuguese. Screenshots from the iOS simulator, with sample data.</sub>

`React Native` `Expo` `TypeScript` `SQLite` `Drizzle` `Zustand`

Personal project, started in December 2026. Sole developer. In development, not published on the stores.

## What works today

- **Exercises.** A catalog of 89 exercises, with search and filters by muscle and equipment. You can also add your own.
- **Routines.** Create, edit, reorder and duplicate. Each set has its target load and reps.
- **Offline by design.** Everything is stored on the device. No account, no server.
- **Light and dark themes**, following the system.

**Next:** logging a workout set by set, with a rest timer. Then history, personal records and progress charts. The full plan is in the [roadmap](docs/ROADMAP.md).

## The problem

At the gym, the phone is in one hand, the signal is often poor and the rest between sets is short. The app has to respond at once, never lose a set and keep years of history that can be compared later.

## The solution

The code is split by feature. Inside each one, the business rules know nothing about React, Expo or the database.

```mermaid
flowchart LR
    ui["<b>ui</b><br/>screens"] --> application["<b>application</b><br/>use cases"]
    application --> domain["<b>domain</b><br/>rules, plain TypeScript"]
    data["<b>data</b><br/>SQLite repositories"] --> domain
```

- **The linter guards the architecture.** An import in the wrong direction fails the lint, and [a test](tests/architecture.test.ts) proves that the rule really rejects it.
- **SQLite is the source of truth.** History and records are relational queries, so they run on the device. A cloud copy can be added later without replacing the local database.
- **Loads are whole grams.** `97.5 kg` is stored as `97500`, which avoids rounding errors. Kilograms exist only on screen.
- **Buttons instead of drag and drop.** Reordering takes one hand and no dragging, and each button has a label for screen readers.

More detail in [architecture](docs/ARCHITECTURE.md) and [design system](docs/DESIGN.md), both in Portuguese.

## Quality

Every push runs formatting, lint, strict types, tests, dead code and dependency checks, and then bundles the app for both platforms.

There are 145 automated tests. The database tests run the same migrations as the app on a real SQLite database, not on a mock.

## Use of AI

I build this project with Claude Code, and the commits say so.

- **The agent did:** the code, the tests and the documentation, one stage at a time.
- **I decided:** the product, the scope of each stage and what gets merged. No stage starts before I approve the previous one.
- **How it was checked:** the automated checks above, plus the app running on an iOS simulator and an Android emulator.

The rules the agent follows are in [CLAUDE.md](CLAUDE.md).

## Running it

You need Node 26, plus Xcode with CocoaPods or Android Studio.

```bash
npm install
npm run ios      # or: npm run android
```

`npm run check` runs every quality check.

<details>
<summary>Android setup and database changes</summary>

Android needs `JAVA_HOME` and `ANDROID_HOME`. On macOS, with Android Studio installed:

```bash
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
```

To change the database, edit `src/core/db/schema.ts` and generate a migration. Never edit one that has been released:

```bash
npm run db:generate -- --name describe_the_change
```

Babel embeds the `.sql` files and does not notice when only they change. After generating one, start Metro with `npx expo start --dev-client -c`.

</details>

## Limits

- Workouts cannot be logged yet. The History and Progress tabs are still empty.
- Not tested on physical devices. The accessibility review is planned, not done.
- Portuguese only.

## License

All rights reserved. The code is public for reading, not for reuse.
