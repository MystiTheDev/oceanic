import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Layers } from "lucide-react";

export type ParentOption = { id: string; title: string; icon?: string };

/** Dark, roomy replacement for the native "Top level / page" selects. */
export function ParentPicker({ value, onChange, options, className = "", topLabel = "Top level" }: {
  value: string;
  onChange: (id: string) => void;
  options: ParentOption[];
  className?: string;
  topLabel?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });
  const btn = useRef<HTMLButtonElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    setPos({ top: r.bottom + 4, left: r.left, width: r.width });
    const close = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!wrap.current?.contains(t) && !menu.current?.contains(t)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const dismiss = () => setOpen(false);
    document.addEventListener("mousedown", close);
    window.addEventListener("keydown", esc);
    addEventListener("scroll", dismiss, true);
    addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", esc);
      removeEventListener("scroll", dismiss, true);
      removeEventListener("resize", dismiss);
    };
  }, [open]);
  const current = options.find((o) => o.id === value);
  const row = "flex h-10 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-[13.5px] text-[color:var(--oc-text)] hover:bg-white/[0.08]";
  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button ref={btn} type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 text-left text-[13px] text-[color:var(--oc-text)] hover:bg-white/[0.07]">
        {current ? <span className="w-5 shrink-0 text-center">{current.icon}</span> : <Layers className="size-4 shrink-0 opacity-60" />}
        <span className="min-w-0 flex-1 truncate">{current?.title || "Top level"}</span>
        <ChevronDown className={`size-4 shrink-0 opacity-50 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && createPortal(<div ref={menu} style={{ top: pos.top, left: pos.left, width: pos.width }}
        className="scrollbar-thin fixed z-[80] max-h-52 overflow-y-auto rounded-lg border border-white/10 bg-[var(--oc-surface)] p-1 shadow-2xl shadow-black/50">
        {topLabel && <button type="button" onClick={() => (onChange(""), setOpen(false))} className={row}>
          <Layers className="size-4 shrink-0 opacity-60" />
          <span className="min-w-0 flex-1 truncate">{topLabel}</span>
          {!value && <Check className="size-4 shrink-0 text-sky-400" />}
        </button>}
        {options.map((o) => <button key={o.id} type="button" onClick={() => (onChange(o.id), setOpen(false))} className={row}>
          <span className="w-5 shrink-0 text-center">{o.icon}</span>
          <span className="min-w-0 flex-1 truncate">{o.title || "Untitled"}</span>
          {value === o.id && <Check className="size-4 shrink-0 text-sky-400" />}
        </button>)}
      </div>, document.body)}
    </div>
  );
}
