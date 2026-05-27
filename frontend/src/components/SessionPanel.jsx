import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useShell } from "@/state/ShellContext";
import { listSessions, createSession, getSession, deleteSession } from "@/lib/api";
import { X, Save, Folder, Trash2, Plus } from "lucide-react";

export default function SessionPanel({ open, onClose }) {
  const shell = useShell();
  const [sessions, setSessions] = useState([]);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const refresh = async () => {
    try {
      const list = await listSessions();
      setSessions(list);
    } catch (e) {
      console.error(e);
      setErr("Failed to load sessions.");
    }
  };
  useEffect(() => { if (open) refresh(); }, [open]);

  const handleSave = async () => {
    setBusy(true); setErr("");
    try {
      const snap = shell.snapshot();
      const payload = { name: name?.trim() || `Session @ ${new Date().toLocaleString()}`, ...snap };
      await createSession(payload);
      setName("");
      await refresh();
    } catch (e) {
      console.error(e); setErr("Save failed.");
    } finally { setBusy(false); }
  };

  const handleLoad = async (id) => {
    setBusy(true); setErr("");
    try {
      const s = await getSession(id);
      shell.loadFromSession(s);
      onClose();
    } catch (e) {
      console.error(e); setErr("Load failed.");
    } finally { setBusy(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete session?")) return;
    setBusy(true);
    try { await deleteSession(id); await refresh(); }
    catch (e) { console.error(e); }
    finally { setBusy(false); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,5,15,0.65)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
          data-testid="sessions-modal"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="aero-glass rounded-2xl w-[640px] max-w-[92vw] max-h-[80vh] flex flex-col aero-glow-strong"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aero-titlebar px-4 py-2 rounded-t-2xl flex items-center gap-2">
              <Folder size={16}/>
              <span className="aero-title text-sm">Sessions — Save & Restore</span>
              <button className="ml-auto p-1 rounded hover:bg-black/10" onClick={onClose} data-testid="sessions-close">
                <X size={14}/>
              </button>
            </div>
            <div className="p-4 flex items-center gap-2 border-b border-white/10">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Session name (e.g., 'Linux + Mario open')"
                className="flex-1 px-3 py-2 rounded-md bg-white/10 border border-white/20 text-sm placeholder:text-white/50 focus:outline-none focus:border-sky-300/70"
                data-testid="session-name-input"
              />
              <button className="aero-btn" onClick={handleSave} disabled={busy} data-testid="session-save">
                <Save size={14}/> Save current state
              </button>
            </div>
            <div className="flex-1 overflow-auto aero-scroll px-2 py-2">
              {sessions.length === 0 ? (
                <div className="text-center opacity-60 py-10 text-sm">No saved sessions yet. Save your current shell state above.</div>
              ) : (
                <ul className="space-y-1">
                  {sessions.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/8" data-testid={`session-row-${s.id}`}>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{s.name}</div>
                        <div className="text-[11px] opacity-60">
                          {s.mode.toUpperCase()} · {s.orientation} · lid {s.lid_state} · {new Date(s.updated_at).toLocaleString()}
                        </div>
                      </div>
                      <button className="aero-btn" onClick={() => handleLoad(s.id)} data-testid={`session-load-${s.id}`}>
                        <Plus size={14}/> Load
                      </button>
                      <button className="aero-btn aero-btn-ghost" onClick={() => handleDelete(s.id)} data-testid={`session-delete-${s.id}`}>
                        <Trash2 size={14}/>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {err && <div className="text-red-300 text-xs px-3 py-2">{err}</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
