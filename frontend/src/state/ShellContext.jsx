import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { fetchApps, fetchGames, fetchPreferences } from "@/lib/api";

const ShellContext = createContext(null);

export const MODES = {
  ANDROID: "android",
  LINUX: "linux",
  GAME: "game",
  FOCUS: "focus",
};

export const ORIENTATIONS = {
  VERTICAL: "vertical",
  BOOK: "book",
};

export const LID = {
  OPEN: "open",
  CLOSED: "closed",
};

export function ShellProvider({ children }) {
  // Core shell state
  const [mode, setMode] = useState(MODES.ANDROID);
  const [orientation, setOrientation] = useState(ORIENTATIONS.VERTICAL);
  const [lidState, setLidState] = useState(LID.OPEN);
  const [selectHeld, setSelectHeld] = useState(false);

  // Focused screen + input
  const [focusedScreen, setFocusedScreen] = useState(null); // 'A' | 'B' | null
  const [focusedInputId, setFocusedInputId] = useState(null);
  const [inputValues, setInputValues] = useState({}); // id -> string

  // Mode-specific state
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [openAppId, setOpenAppId] = useState(null); // currently launched Android app
  const [selectedGameId, setSelectedGameId] = useState(null);
  const [focusActiveScreen, setFocusActiveScreen] = useState("B");
  const [focusAppId, setFocusAppId] = useState("app-aero");

  // Linux terminal histories
  const [terminalA, setTerminalA] = useState([
    "Termux:X11 v1.03.04 (RK3568) — Display :0",
    "dualshell@rgds:~$ uname -a",
    "Linux rgds 5.10.66 #1 SMP PREEMPT aarch64 GNU/Linux",
    "dualshell@rgds:~$ _",
  ]);
  const [terminalB, setTerminalB] = useState([
    "Termux:X11 v1.03.04 (RK3568) — Display :1",
    "dualshell@rgds:~$ xfce4-panel --version",
    "xfce4-panel 4.18.4 (Xfce 4.18)",
    "dualshell@rgds:~$ _",
  ]);

  // Catalog from backend
  const [apps, setApps] = useState([]);
  const [games, setGames] = useState([]);
  const [prefs, setPrefs] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Notifications (contextual surface on Screen A in Android mode)
  const [notifications, setNotifications] = useState([
    { id: "n1", app: "Mail", title: "3 new messages", time: "09:42", color: "#4a90d9" },
    { id: "n2", app: "Chat", title: "Leo: 'sim ready?'", time: "09:38", color: "#5fb86a" },
    { id: "n3", app: "Devilish Store", title: "DualShell update available", time: "09:31", color: "#c25e7b" },
  ]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [a, g, p] = await Promise.all([fetchApps(), fetchGames(), fetchPreferences()]);
        if (!mounted) return;
        setApps(a);
        setGames(g);
        setPrefs(p);
        setSelectedGameId(g?.[0]?.id ?? null);
        setSelectedAppId(a?.[0]?.id ?? null);
      } catch (e) {
        console.error("Failed to bootstrap shell", e);
      } finally {
        if (mounted) setLoaded(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Keyboard routing rule: keyboard appears on screen OPPOSITE to focused input
  const keyboardScreen = useMemo(() => {
    if (!focusedInputId || !focusedScreen) return null;
    return focusedScreen === "A" ? "B" : "A";
  }, [focusedInputId, focusedScreen]);

  const requestModeChange = useCallback(
    (nextMode) => {
      // Must hold Select to change mode (per spec)
      if (!selectHeld) {
        // visual feedback handled in ModeStrip via shake animation
        return false;
      }
      setMode(nextMode);
      return true;
    },
    [selectHeld]
  );

  const toggleOrientation = useCallback(() => {
    setOrientation((o) => (o === ORIENTATIONS.VERTICAL ? ORIENTATIONS.BOOK : ORIENTATIONS.VERTICAL));
  }, []);

  const toggleLid = useCallback(() => {
    setLidState((l) => (l === LID.OPEN ? LID.CLOSED : LID.OPEN));
  }, []);

  const focusInput = useCallback((screen, inputId) => {
    setFocusedScreen(screen);
    setFocusedInputId(inputId);
  }, []);

  const blurInput = useCallback(() => {
    setFocusedInputId(null);
    setFocusedScreen(null);
  }, []);

  const typeKey = useCallback(
    (key) => {
      if (!focusedInputId) return;
      setInputValues((v) => {
        const current = v[focusedInputId] ?? "";
        let next = current;
        if (key === "BACKSPACE") next = current.slice(0, -1);
        else if (key === "ENTER") next = current + "\n";
        else if (key === "SPACE") next = current + " ";
        else next = current + key;
        return { ...v, [focusedInputId]: next };
      });
    },
    [focusedInputId]
  );

  const setInputValue = useCallback((id, val) => {
    setInputValues((v) => ({ ...v, [id]: val }));
  }, []);

  const pushTerminal = useCallback((which, line) => {
    if (which === "A") setTerminalA((t) => [...t.slice(-200), line]);
    else setTerminalB((t) => [...t.slice(-200), line]);
  }, []);

  const snapshot = useCallback(
    () => ({
      mode,
      orientation,
      lid_state: lidState,
      focused_screen: focusedScreen,
      focus_active_screen: focusActiveScreen,
      selected_game_id: selectedGameId,
      selected_app_id: selectedAppId,
      terminal_a_history: terminalA,
      terminal_b_history: terminalB,
      notes: inputValues["notes-main"] ?? "",
    }),
    [mode, orientation, lidState, focusedScreen, focusActiveScreen, selectedGameId, selectedAppId, terminalA, terminalB, inputValues]
  );

  const loadFromSession = useCallback((s) => {
    if (!s) return;
    setMode(s.mode || MODES.ANDROID);
    setOrientation(s.orientation || ORIENTATIONS.VERTICAL);
    setLidState(s.lid_state || LID.OPEN);
    setFocusedScreen(s.focused_screen || null);
    setFocusActiveScreen(s.focus_active_screen || "B");
    setSelectedGameId(s.selected_game_id || null);
    setSelectedAppId(s.selected_app_id || null);
    if (Array.isArray(s.terminal_a_history) && s.terminal_a_history.length) setTerminalA(s.terminal_a_history);
    if (Array.isArray(s.terminal_b_history) && s.terminal_b_history.length) setTerminalB(s.terminal_b_history);
    if (s.notes) setInputValues((v) => ({ ...v, "notes-main": s.notes }));
  }, []);

  const value = {
    // state
    mode, orientation, lidState, selectHeld,
    focusedScreen, focusedInputId, inputValues,
    selectedAppId, openAppId, selectedGameId,
    focusActiveScreen, focusAppId,
    terminalA, terminalB,
    apps, games, prefs, notifications, loaded,
    keyboardScreen,
    // setters / actions
    setMode, setOrientation, setLidState, setSelectHeld,
    setFocusedScreen, setFocusedInputId, setInputValue,
    setSelectedAppId, setOpenAppId, setSelectedGameId,
    setFocusActiveScreen, setFocusAppId,
    setTerminalA, setTerminalB, pushTerminal,
    requestModeChange, toggleOrientation, toggleLid,
    focusInput, blurInput, typeKey,
    snapshot, loadFromSession,
  };

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used within ShellProvider");
  return ctx;
}
