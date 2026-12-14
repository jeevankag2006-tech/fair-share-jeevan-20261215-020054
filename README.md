# Fair Share — Bill Splitter

**Workora App Development · Task 2** | **Author: Jeevan V**

Fair Share is an offline, single-screen React Native application that calculates restaurant bill shares as friends enter the bill, select a tip, and adjust the number of people. It handles Indian rupee amounts precisely and displays clear validation messages instead of invalid results.

**Screen recording:** Pending a real Android device or emulator recording. Run `bash scripts/record-demo.sh` while the app is open, then `bash scripts/publish.sh` to upload it.

## Features

- Live bill splitting with 0%, 5%, 10% and 15% tip choices.
- Bill amounts from ₹0.01 to ₹1,00,000 and groups of 1–50 people.
- Decimal keypad for money and numeric keypad for group size, with +/- controls.
- Exact paisa allocation and optional rounding up to whole rupees, with the excess explicitly displayed.
- Input validation for missing, negative, nonnumeric, fractional people and out-of-range values.
- Indian digit grouping, accessible tip controls, live result announcements and responsive scrollable layout.
- Custom app icon and identity; no account, API key or server required.

## Technology

React Native, Expo SDK 58 (matching the previous Workora app environment), JavaScript, React state hooks and Safe Area Context.

## Getting started

Use a Node.js LTS version compatible with the selected Expo SDK, npm and a matching Expo Go version (or a development build).

```bash
npm install
npm test
npx expo start
```

Scan the QR code in Expo Go on Android or use an Android Studio emulator (`a` in the Expo terminal). Keep the phone and computer on the same network. Native launcher branding is configured in `app.json`; Expo Go itself retains its own icon.

## Example calculations

| Bill | Tip | People | Result |
| --- | --- | --- | --- |
| ₹1,200 | 10% | 4 | ₹330.00 each |
| ₹1,000 | 0% | 3 | Two pay ₹333.33, one pays ₹333.34 |
| ₹1,000 | 0% | 3 (round up) | ₹334.00 each; ₹2.00 extra |
| ₹0 | 10% | 2 | Clear validation message |

## Calculation design

Amounts are parsed into integer paise to avoid floating-point currency errors. The tip is rounded to the nearest paisa; the total is divided using integer arithmetic. In exact mode the remainder determines how many people pay one additional paisa. In round-up mode each share is rounded to the next whole rupee and any surplus is shown separately. The result is derived from the current input state on every render rather than stored independently.

## Project structure

```text
App.js                     Screen, input state and derived result
app.json                   Expo app identity
src/logic/money.js         Validation, splitting and formatting
src/components/Field.js    Accessible input field
src/components/TipPicker.js Tip options
src/components/ResultCard.js Result and validation messages
assets/icon.png            Custom app icon
check.mjs                  Original Workora checker (unchanged)
docs/check-results.txt     Actual automated test output
scripts/                   Publishing and Android recording helpers
.github/workflows/         Automated checker on GitHub
```

## Verification

**26/26 original Workora checks passed** under Node.js 22.16.0, including 2,000 generated bill calculations. [View the original test output](docs/check-results.txt). The checks verify the calculation logic and required source patterns. Dependency installation, native runtime testing and visual verification on small and large physical screens have not yet been performed for this project.

Manual verification plan: enter 1200 with a 10% tip and four people; verify ₹330.00; select another tip; change the number of people; test zero, empty and invalid values; enable rounding; check a narrow phone and a larger screen; record actual interactions.

## Recording and publishing

The helper scripts support an Android phone connected by ADB (or emulator), macOS and the GitHub CLI. With the running app visible and unlocked, execute `bash scripts/record-demo.sh`. It records via scrcpy; confirm the resulting video shows valid interactions. `bash scripts/publish.sh` adds the video link when the MP4 exists and creates or updates a public repository. Workora may require a Google Drive or unlisted YouTube link separately even if the video is included in GitHub.

## Learning focus

Controlled inputs, derived state, validation, exact currency arithmetic, accessible controls and responsive layouts.

## Credits

Based on Workora's App Development Task 2 starter kit. The supplied components and original checker are retained; all eight implementation TODOs are completed. Custom app icon and project documentation are included.
