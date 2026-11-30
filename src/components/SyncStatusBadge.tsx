import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MonitorSmartphone, RefreshCw } from "lucide-react";
import { sync, useSyncStatus, type SyncStatus } from "../lib/sync";

const DOT: Record<SyncStatus, string> = {
  synced: "bg-emerald-400",
  pending: "bg-amber-400",
  error: "bg-red-400",
  offline: "bg-neutral-500",
};
const TINT: Record<SyncStatus, string> = {
  synced: "rgba(52,211,153,0.12)",
  pending: "rgba(251,191,36,0.12)",
  error: "rgba(248,113,113,0.12)",
  offline: "rgba(255,255,255,0.05)",
};
const TEXT: Record<SyncStatus, string> = {
  synced: "#6ee7b7",
  pending: "#fcd34d",
  error: "#fca5a5",
  offline: "#a3a3a3",
};
const LABEL: Record<SyncStatus, string> = {
  synced: "Synced",
  pending: "Waiting to sync",
  error: "Sync problem",
  offline: "Offline / not paired",
};

/** Small phone+PC badge with a state dot; tap for details, Sync now and Sync settings. */
export function SyncStatusBadge({ pageId, compact = false }: { pageId: string; compact?: boolean }) {
  const { status, notes } = useSyncStatus();
  const note = notes[pageId] ?? status;
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    window.addEventListener("keydown", esc);
    return () => (document.removeEventListener("mousedown", close), window.removeEventListener("keydown", esc));
  }, [open]);
  const syncNow = async () => {
    setBusy(true);
    try {
      const info = await sync.info();
      if (info.peers[0]) await sync.now(info.peers[0].id);
    } finally {
      setBusy(false);
    }
  };
  const row = (s: SyncStatus, label: string) => (
    <div className="flex items-center gap-2 rounded-lg px-2 py-1.5" style={{ background: TINT[s], color: TEXT[s] }}>
      <span className={`size-1.5 shrink-0 rounded-full ${DOT[s]}`} />
      <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium">{label}</span>
      <span className="text-[11px] opacity-80">{LABEL[s]}</span>
    </div>
  );
  return (
    <span ref={ref} className="relative inline-flex">
      <button
        type="button"
        title={`Sync: ${LABEL[note]} — ${LABEL[status]}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`relative grid shrink-0 cursor-pointer place-items-center rounded-md text-neutral-400 transition-colors hover:bg-white/[0.06] hover:text-neutral-100 ${compact ? "ocm-icon" : "size-7"}`}
      >
        <MonitorSmartphone className="size-4" />
        <span className={`absolute bottom-0.5 right-0.5 size-1.5 rounded-full ring-1 ring-neutral-900 ${DOT[note]}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-[80] mt-1 w-64 origin-top-right rounded-xl border border-white/10 bg-neutral-900 p-2 text-left shadow-2xl shadow-black/60"
          >
            <p className="flex items-center gap-2 px-2 pb-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
              <MonitorSmartphone className="size-3.5" /> Sync status
            </p>
            <div className="space-y-1">
              {row(status, "All devices")}
              {row(note, "This note")}
            </div>
            {status === "offline" && (
              <p className="px-2 py-2 text-[12px] leading-relaxed text-neutral-400">
                Pair a phone or PC in Sync settings to start sharing notes.
              </p>
            )}
            <div className="mt-1 flex gap-1 border-t border-white/[0.08] pt-1">
              <button
                type="button"
                disabled={busy || status === "offline"}
                onClick={() => void syncNow()}
                className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-[12.5px] text-neutral-200 transition-colors hover:bg-white/[0.06] disabled:cursor-default disabled:opacity-40"
              >
                <RefreshCw className={`size-3.5${busy ? " animate-spin" : ""}`} /> {busy ? "Syncing…" : "Sync now"}
              </button>
              <button
                type="button"
                onClick={() => (setOpen(false), window.dispatchEvent(new CustomEvent("oc-open-settings", { detail: "sync" })))}
                className="ml-auto cursor-pointer rounded-md px-2 py-1.5 text-[12.5px] text-sky-300 transition-colors hover:bg-white/[0.06]"
              >
                Sync settings →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
