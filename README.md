# DualShell — RGDS System Shell

**Devilish Labs™ • Internal Project**

DualShell is a custom Android 14 system shell (launcher + IME + display manager) built exclusively for the **Anbernic RG DS** running **GammaOS Lite**. It is not a traditional launcher. It is a full operating environment that intelligently orchestrates two independent 4″ 640×480 touchscreens, physical game controls, and an optional rooted Linux desktop layer — across four operational modes (Android / Linux / Game / Focus) and two physical orientations (Vertical / Book).

This repository contains **two artifacts**:

| Directory | Purpose | Tech |
|---|---|---|
| `frontend/` + `backend/` | **Web Simulator** — interactive Vista/Aero prototype that demonstrates DualShell behavior in a browser. Use this to evaluate UX, share with stakeholders, and validate flows before flashing the device. | React 19, FastAPI, MongoDB, Tailwind, framer-motion |
| `android-scaffold/dualshell/` | **Android Source Scaffold** — full Kotlin/Compose project skeleton ready to open in Android Studio and deploy to a real RG DS. | Kotlin, Jetpack Compose, androidx.window 1.3, libsu, MVVM + StateFlow |

---

## 1) Web Simulator

A high-fidelity, in-browser simulation of the dual-screen DualShell shell. Captures every key behavior from the brief:

- Two 640×480 screen canvases joined by a **dark hinge bezel** (FoldingFeature dead zone)
- **Vertical ↔ Book** orientation with animated reflow (no state loss)
- **Four modes**: Android, Linux, Game, Focus — switched via the Vista-taskbar mode strip on Screen B
- **Hold SELECT + tap a mode icon** to switch modes (locked tiles shake otherwise)
- **Opposite-screen keyboard routing**: focus an input on Screen A → keyboard renders on Screen B (and vice versa). This is the marquee fix from the brief — stock Anbernic OS renders the keyboard on the same screen as the focused input, eating most of the visible context. DualShell flips it.
- **Lid close/open** via the Hall Switch hooks — both screens go dark with state persisted; lid open restores the exact prior state
- **Session save/restore** persisted in MongoDB so you can resume a particular shell configuration later
- **Visual physical controls** (D-pad, ABXY, SELECT/START) rendered along the Screen-B edge

### Visual style — Windows Vista / 7 Aero
- Frosted glass panels with `backdrop-filter: blur()` + saturation
- Aero blue gradient titlebars (`#e8f1fc → #b9d4ef → #7daad8 → #4a7fc1`)
- Glowing borders (multi-layer box-shadow)
- Vista orb-style buttons (radial gradients with inner highlights)
- Vista taskbar mode strip with hover glow and active-tile illumination
- Dark deep-blue / charcoal desktop with subtle aurora gradients and starfield speckles
- Dark hinge bezel rendered as a recessed bar between screens

### API endpoints (FastAPI, all under `/api`)
- `GET /api/apps` — seeded mock Android app catalog
- `GET /api/games` — seeded retro game library (Daijishō-style)
- `GET|POST /api/preferences` — UI preferences singleton
- `POST /api/sessions` — save current shell state
- `GET /api/sessions`, `GET /api/sessions/{id}`, `PUT /api/sessions/{id}`, `DELETE /api/sessions/{id}`

---

## 2) Android Source Scaffold

See **[android-scaffold/README.md](./android-scaffold/README.md)** for build / install / device-pairing instructions.

Implements the full DualShell architecture from the brief:

- **Tech contract**: Kotlin, Jetpack Compose, `androidx.window:window:1.3.0` with `FoldingFeature.Type.HINGE`, `OrientationEventListener`, custom `InputMethodService` subclass, `libsu` (topjohnwu) for root, Termux:X11 Intent API, Daijishō / EmulationStation intent bridges. minSdk 30, targetSdk 34.
- **Architecture**: MVVM + `StateFlow` (`ShellViewModel`). All four modes and the IME observe one canonical `ShellState`.
- **Display orchestration**: `HingeDisplayManager` (Jetpack WindowManager, not `DisplayManager + Presentation`).
- **IME**: `DualShellIME` + `KeyboardRouter` resolve the focused View's display via `View.getDisplay()` and place the keyboard window on the opposite display using `WindowManager.LayoutParams` with the hidden `displayId` field (set via reflection, root-enforced).
- **Lid**: `LidReceiver` listens for `com.anbernic.hall.LID_*`, `DOCK_EVENT`, and `SCREEN_OFF/ON` as candidate Hall Switch broadcasts. Confirm the exact action string on device (`logcat -s` while toggling the lid) and prune unused filters.
- **Controls**: `ButtonInputManager` maps `KEYCODE_BUTTON_SELECT` to `vm.setSelectHeld()` so the mode strip unlocks on hold.

Source-only — no Gradle build is performed in this sandbox. Open in **Android Studio Iguana+** to compile.

---

## 3) Repo layout

```
/
├── README.md                      # this file
├── frontend/                      # React simulator
├── backend/                       # FastAPI + Motor + MongoDB
└── android-scaffold/
    ├── README.md
    └── dualshell/                 # Android Studio project (Kotlin / Compose)
```

---

## 4) Push to GitHub

This sandbox cannot push directly. Use **Emergent → Save to GitHub** (top-right of the IDE) to push the entire `/app/` workspace to a GitHub repo of your choice. Both the simulator (`backend/`, `frontend/`) and the Android scaffold (`android-scaffold/`) will go up in one commit.

— Devilish Labs™
