# DualShell (Option C) — Development Plan

## 1) Objectives
- Deliver **two artifacts** in one repo:
  - **Android/Kotlin source scaffold** for DualShell (Compose + `androidx.window:window 1.3+`, IME routing skeleton w/ libsu hooks).
  - **Interactive web simulator** (FastAPI + React + Mongo) with **Vista/7 Aero** UI that demonstrates the core behaviors.
- Prove the **core workflow** in the simulator: **mode switching + orientation reflow + lid close/restore + opposite-screen keyboard rule**.
- End with **end-to-end tests** (US-S1..US-S11) and repo readiness for **GitHub export/push**.

---

## 2) Implementation Steps

### Phase 1 — Core POC (Isolated) (must be rock-solid before full build)
**Core to prove:** opposite-screen keyboard routing + state persistence across orientation/lid.

User stories:
1. As a user, when I focus an input on Screen A, I see the on-screen keyboard appear on Screen B.
2. As a user, when I switch focus to Screen B, the keyboard relocates to Screen A.
3. As a user, when I toggle Vertical ↔ Book orientation, both screens reflow without losing focused input.
4. As a user, when I close/open the lid, the simulator restores the exact prior state.
5. As a user, I can hold Select and tap a mode icon to switch modes.

Steps:
- Build minimal React page with:
  - Two fixed-aspect 640×480 “screens” + hinge bezel.
  - Two input fields (one on each screen) + `<VirtualKeyboard>` that renders on the **opposite** screen.
  - Global state model: `{mode, orientation, lidState, focusedScreen, keyboardVisible, selectHeld}`.
- Implement session persistence POC:
  - FastAPI endpoints: create/load session (UUID), store in Mongo.
- (Light websearch) Confirm best practices for: CSS `backdrop-filter` fallback + framer-motion layout transitions.
- POC test pass criteria: US above works on preview URL with stable behavior.

---

### Phase 2 — V1 App Development (Simulator + Android Scaffold)

#### 2A) Web Simulator (FastAPI + Mongo + React)
User stories:
1. As a user, I see a handheld chassis with **two 640×480 screens** separated by a dark hinge bezel.
2. As a user, I can toggle **Vertical/Book** orientation with smooth animation and no state loss.
3. As a user, I can switch **Android/Linux/Game/Focus** modes only when Select is held.
4. As a user, in **Game** mode, selecting a game on Screen B updates artwork/metadata on Screen A.
5. As a user, I can save/load sessions and resume exactly where I left off.

Backend steps (FastAPI):
- Implement collections + seeders: `apps`, `games`.
- Implement endpoints:
  - `POST /api/sessions`, `GET /api/sessions/{id}`, `GET /api/sessions`, `DELETE /api/sessions/{id}`
  - `GET /api/apps`, `GET /api/games`
  - `GET/POST /api/preferences`
- Use UUIDs, ISO datetimes, minimal validation via Pydantic.

Frontend steps (React):
- Establish **Vista Aero design system** (Tailwind + shadcn):
  - Glass panels (`backdrop-blur`, translucent gradients), Aero blue titlebars, glow borders, orb buttons, drop shadows.
  - Dark desktop background with subtle aurora gradients.
- Implement core components:
  - `DeviceFrame`, `DualScreen`, `ScreenA/ScreenB`, `ModeStrip` (Vista taskbar look), `TopBar`.
  - Mode views: `AndroidMode`, `LinuxMode`, `GameMode`, `FocusMode`.
  - `VirtualKeyboard` enforcing opposite-screen rule.
  - `LidOverlay`, `OrientationToggle`, `ControlsOverlay` (Select hold).
  - `SessionPanel` for save/load.
- Wire data flow:
  - Fetch apps/games, keep terminals and selections persistent across orientation/mode changes.

Conclude Phase 2:
- Run testing_agent_v3 against **US-S1..US-S11** and fix until green.

#### 2B) Kotlin/Android Source Scaffold (source-only)
User stories:
1. As a developer, I can open `android-scaffold/dualshell/` in Android Studio and sync Gradle.
2. As a developer, I see a launcher Activity and a declared IME service in the manifest.
3. As a developer, I see MVVM + StateFlow wiring for the four modes and orientation/lid state.
4. As a developer, I see hinge detection via `WindowInfoTracker` + `FoldingFeature.Type.HINGE`.
5. As a developer, I see a non-trivial keyboard routing implementation path (View display detection + root bridge hooks).

Scaffold steps:
- Create Gradle project (minSdk 30, targetSdk 34) with Compose + lifecycle + nav + `androidx.window:window:1.3+` + libsu.
- Add `AndroidManifest.xml` with launcher activity + `InputMethodService`.
- Implement packages and key classes:
  - `state/` (`ShellViewModel`, `Mode`, `Orientation`, `LidState`, `ShellState`)
  - `display/` (`HingeDisplayManager`, `OrientationTracker` w/ `OrientationEventListener`)
  - `ime/` (`DualShellIME`, `KeyboardRouter`)
  - `modes/` (`AndroidMode`, `LinuxMode` w/ Termux:X11 intents, `GameMode` w/ Daijishō intent, `FocusMode`)
  - `hardware/` (`LidReceiver`, `ButtonInputManager`)
  - `root/` (`RootBridge` wrapper around libsu)
  - `ui/` Compose scaffolding (dual-screen layout + mode strip)
- Write `android-scaffold/README.md` with build/install notes + where to plug device-specific broadcasts.

---

### Phase 3 — Polish, Docs, Repo Packaging, GitHub
User stories:
1. As a user, the simulator feels consistently Vista-Aero (glass, gradients, glow, taskbar strip) across all modes.
2. As a user, orientation/mode transitions feel smooth and predictable.
3. As a user, lid close/open is fast and reliably restores.
4. As a developer, I can understand repo layout and how simulator + scaffold relate.
5. As a developer, I can export/push the repo to GitHub with minimal steps.

Steps:
- Polish UI spacing, hover/active states, keyboard look, and animations.
- Add repo-root `README.md` with:
  - How to run simulator, how sessions work.
  - How to open/build Android scaffold.
  - Known limitations (no device runtime validation in sandbox).
- Prepare GitHub push:
  - Ensure clean folder layout and consistent naming.
  - Provide exact instructions for using Emergent “Save to GitHub” to push.

---

## 3) Next Actions (Immediate)
1. Implement Phase 1 POC in React (dual screens + opposite keyboard + lid/orientation + select-to-mode).
2. Add minimal FastAPI session persistence (create/load) + Mongo wiring.
3. Once POC passes, expand to full simulator modes + endpoints.
4. Generate Android scaffold project files in `/app/android-scaffold/dualshell/`.
5. Run testing_agent_v3 for US-S1..US-S11; fix issues.
6. Final docs + instruct GitHub export/push.

---

## 4) Success Criteria
- Simulator meets **US-S1..US-S11** and passes a full end-to-end test run.
- Vista Aero styling is clearly present (glass blur, blue gradients, glow borders, orb buttons, taskbar-like mode strip).
- Sessions save/load reliably; lid close/open restores exact state.
- Android scaffold includes required Kotlin/Compose structure, manifest declarations, window/hinge tracking, IME + routing hooks, and intent bridges.
- Repo is organized, documented, and ready to push to GitHub.