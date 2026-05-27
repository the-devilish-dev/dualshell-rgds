# DualShell — Android Source Scaffold

**Devilish Labs™ — Internal Project**

This directory contains the Kotlin / Jetpack Compose source scaffold for **DualShell**, a custom Android 14 (GammaOS Lite) system shell targeting the **Anbernic RG DS** rooted handheld.

The scaffold is **source-only** — it was generated in a web sandbox without the Android SDK present.  
Open it in **Android Studio Iguana (2024.1.1) or newer** on your dev machine to build, sign, and deploy to the device.

---

## Project layout

```
android-scaffold/dualshell/
├── settings.gradle.kts
├── build.gradle.kts          # top-level
├── gradle.properties
└── app/
    ├── build.gradle.kts      # Compose + androidx.window 1.3 + libsu
    └── src/main/
        ├── AndroidManifest.xml         # launcher activity + IME service + Lid receiver
        ├── res/xml/method.xml          # IME subtype descriptor
        ├── res/layout/keyboard_layout.xml
        └── java/com/devilishlabs/dualshell/
            ├── core/DualShellApp.kt        # Application; bootstraps RootBridge
            ├── state/                      # MVVM + StateFlow
            │   ├── Mode.kt                 # ShellState data class
            │   └── ShellViewModel.kt
            ├── display/
            │   ├── HingeDisplayManager.kt  # WindowInfoTracker + FoldingFeature.Type.HINGE
            │   └── OrientationTracker.kt   # OrientationEventListener (Vertical ↔ Book)
            ├── ime/
            │   ├── DualShellIME.kt         # InputMethodService
            │   └── KeyboardRouter.kt       # opposite-display routing via View.getDisplay()
            ├── modes/
            │   ├── AndroidMode.kt
            │   ├── LinuxMode.kt            # Termux:X11 intent bridge
            │   ├── GameMode.kt             # Daijishō / EmulationStation intent
            │   └── FocusMode.kt
            ├── hardware/
            │   ├── LidReceiver.kt          # Hall Switch broadcast handling
            │   └── ButtonInputManager.kt   # SELECT-held detection for mode switching
            ├── root/
            │   └── RootBridge.kt           # libsu wrapper; hidden displayId field + dumpsys query
            └── ui/
                ├── ShellActivity.kt        # HOME / launcher activity
                ├── ShellRoot.kt            # Compose root (vertical ↔ book layout)
                ├── components/HingeBezel.kt
                ├── components/ModeStrip.kt # Vista-taskbar style mode strip
                └── theme/AeroTheme.kt
```

---

## Build instructions

1. Install Android Studio Iguana+ and Android SDK Platform 34.
2. Open `android-scaffold/dualshell/` in Android Studio.
3. Let Gradle sync (first sync downloads Compose BOM 2024.06, AGP 8.5, Kotlin 1.9.24 + Compose plugin 2.0.0, libsu 5.2.2).
4. Plug the RG DS over USB or fastboot; enable ADB.
5. Run `assembleDebug` and `adb install -r app/build/outputs/apk/debug/app-debug.apk`.
6. Set DualShell as default launcher:  
   `Settings → Apps → Default apps → Home app → DualShell`.
7. Enable the IME:  
   `Settings → System → Languages & input → On-screen keyboard → DualShell IME`.
8. Grant root (Magisk prompt) on first launch — required for the cross-display IME placement.

---

## Device-specific TODOs (confirm on hardware)

| Component | Action |
|---|---|
| `hardware/LidReceiver.kt` | Confirm the exact Hall Switch broadcast action string GammaOS Lite emits (`logcat -s -v time` while opening/closing the lid). |
| `root/RootBridge.kt::queryFocusedDisplayId` | Verify `dumpsys window | grep mFocusedDisplayId` output format on Android 14. |
| `ime/KeyboardRouter.kt::setLayoutParamDisplayId` | Hidden `displayId` field exists on AOSP `WindowManager.LayoutParams`; confirm via reflection on the OEM build. |
| `display/HingeDisplayManager.kt::isHinge` | Confirm Jetpack WindowManager reports `FoldingFeature.Type.HINGE` on the RG DS (not `FOLD`). |
| `modes/LinuxMode.kt` | Verify the Termux:X11 build supports the `display` intent extra; otherwise pass via env var on a wrapper script invoked by `RootBridge.exec`. |
| `modes/GameMode.kt` | Confirm package names of Daijishō and ES installed on the device. |

---

## Notes & limitations

- This source tree was authored in a non-Android sandbox; **no compilation was performed here**. Expect minor Gradle / Kotlin DSL adjustments on first sync.
- All four operational modes (Android / Linux / Game / Focus) are scaffolded with concrete entry points but the *full* mode UIs (app grid, terminal embeds, game list) are intended to be ported from the **DualShell Web Simulator** that ships alongside this scaffold (see the repo root `README.md`).
- Cross-display IME routing is the most device-specific area — the brief notes that the stock Anbernic OS exhibits the failure mode this shell is built to fix.
