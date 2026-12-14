# Fair Share — Bill Splitter

**An accessible, precise and offline-first mobile bill splitter.**

![React Native](https://img.shields.io/badge/React_Native-0.88.2-20232A?logo=react)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?logo=expo)
![Workora checks](https://img.shields.io/badge/Workora_checks-26%2F26_passed-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)

**Author:** Jeevan V · **Milestone:** Workora App Development — Task 2

[Watch the Android demo](demo/FairShare-Demo.mp4) · [Test results](docs/check-results.txt) · [Run locally](#getting-started)

## Overview

Fair Share helps friends calculate individual restaurant bill payments without manual arithmetic. Enter a bill amount, select a tip and adjust the group size to see the updated result immediately. Exact integer-paisa calculations prevent money from being lost through rounding.

## Key features

| Capability | Implementation |
| --- | --- |
| Live calculation | Updates directly from controlled input state |
| Flexible tipping | 0%, 5%, 10% and 15% |
| Group size | 1–50 people, with numeric input and step controls |
| Currency | Indian rupee formatting; ₹0.01–₹1,00,000 |
| Fair allocation | Exact paisa distribution or optional whole-rupee round-up |
| Validation | Clear feedback for empty, negative, nonnumeric or out-of-range inputs |
| Accessibility | Radio semantics, accessible fields and live result announcements |
| Responsive design | Scrollable layout, adaptive result typography and 480-point form width limit |
| Privacy | Local calculations; no account, API keys or backend |

## Demonstration

The repository includes the [actual Android screen recording](demo/FairShare-Demo.mp4) captured using scrcpy. Download the MP4 from GitHub if inline playback is unavailable.

## Getting started

**Prerequisites:** Git, npm, a compatible Node.js LTS release, and an Expo Go version compatible with SDK 58 or a development build. Android Studio is optional for emulator testing.

```bash
git clone https://github.com/jeevankag2006-tech/fair-share-jeevan-20261215-020054.git
cd fair-share-jeevan-20261215-020054
npm ci
npm test
npm start
```

Scan the Expo QR code from your phone on the same network, or start an Android emulator and press `a` in the Expo terminal. On macOS, an iOS simulator can be launched with `i` when configured. Expo Go uses its own launcher icon; native builds use the identity configured in `app.json`.

## Example calculations

| Bill | Tip | People | Expected result |
| --- | --- | --- | --- |
| ₹1,200 | 10% | 4 | ₹330.00 each |
| ₹1,200 | 15% | 4 | ₹345.00 each |
| ₹1,000 | 0% | 3 | Two pay ₹333.33; one pays ₹333.34 |
| ₹1,000 | 0% | 3 (round up) | ₹334.00 each; ₹2.00 surplus |
| ₹0 | 10% | 2 | Validation message |

## Architecture

```mermaid
flowchart TD
    A[Bill, tip, people and rounding inputs] --> B[React state]
    B --> C[Input validation]
    C -->|Valid| D[Integer-paisa calculation]
    C -->|Invalid| E[Validation message]
    D --> F[Formatted result card]
```

Money is converted to integer paise before arithmetic. The tip is rounded to the nearest paisa. Exact mode distributes any remainder one paisa at a time; round-up mode displays the surplus explicitly. Results are derived during rendering, avoiding duplicate state.

## Project structure

```text
.
├── App.js                     Screen and state
├── index.js                   Expo entry point
├── app.json                   Application identity
├── package.json               Dependencies and commands
├── package-lock.json          Reproducible dependency versions
├── src/
│   ├── logic/money.js         Validation and calculations
│   └── components/            Field, TipPicker and ResultCard
├── assets/                    App icon and assets
├── check.mjs                  Original Workora checker
├── docs/check-results.txt     Automated test evidence
├── demo/FairShare-Demo.mp4     Android screen recording
├── scripts/                   Recording and publishing helpers
└── .github/workflows/         Automated checker
```

## Quality assurance

**26/26 original Workora checks passed**, including 2,000 generated bill calculations. The original checker remains unchanged. See the [test output](docs/check-results.txt).

| Verification | Status |
| --- | --- |
| Eight implementation TODOs | Completed |
| Automated source and logic checks | 26/26 passed |
| Currency allocation stress test | 2,000 bills passed |
| Dependency lockfile | Included |
| Android demo recording | Uploaded |
| Visual review of recording and physical-device coverage | Not independently verified |

Run `npm test` to reproduce the checker results. For manual verification, change the bill, tip and group size; test invalid inputs; toggle round-up and check the result on narrow and wide screens.

## Recording and publication

With the app open on an unlocked Android device or emulator and ADB and scrcpy available, run:

```bash
bash scripts/record-demo.sh
bash scripts/publish.sh
```

The publishing helper includes the demo link in the README. The repository and demo are public. A separate recording URL on Google Drive or YouTube may still be required by the Workora submission form.

## Learning outcomes

- Controlled React Native inputs and state-driven rendering.
- Input validation and useful error feedback.
- Exact currency calculations and remainder handling.
- Responsive mobile layouts and accessibility semantics.
- Reproducible testing, documentation and Git-based delivery.

## Acknowledgements

Built by **Jeevan V** using the Workora App Development Task 2 starter kit. The original automated checker is preserved. The implementation, app identity, documentation and demo complete the milestone deliverables.

