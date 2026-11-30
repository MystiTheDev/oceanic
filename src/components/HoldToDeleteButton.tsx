/**
 * Destructive action that completes only after a press-and-hold.
 * Releasing early rolls the fill back; sliding off the button cancels it.
 * Enter / Space work for keyboard users and reduced motion skips the fill.
 */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

type HoldStatus = "idle" | "holding" | "confirmed";

export function HoldToDeleteButton({
  onConfirm,
  children = "Hold to delete",
  confirmedContent = "Deleted",
  duration = 1600,
  resetAfter = 1200,
  className = "",
  disabled,
  title,
  "aria-label": ariaLabel,
}: {
  onConfirm: () => void;
  children?: ReactNode;
  confirmedContent?: ReactNode;
  duration?: number;
  resetAfter?: number;
  className?: string;
  disabled?: boolean;
  title?: string;
  "aria-label"?: string;
}) {
  const [status, setStatus] = useState<HoldStatus>("idle");
  const [keyboard, setKeyboard] = useState(false);
  const holding = useRef(false);
  const pointerId = useRef<number | null>(null);
  const confirmTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const clearConfirm = useCallback(() => {
    if (confirmTimer.current !== null) {
      window.clearTimeout(confirmTimer.current);
      confirmTimer.current = null;
    }
  }, []);
  const cancel = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    pointerId.current = null;
    clearConfirm();
    setStatus("idle");
  }, [clearConfirm]);
  const complete = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    pointerId.current = null;
    clearConfirm();
    setStatus("confirmed");
    onConfirm();
    if (resetAfter > 0) {
      resetTimer.current = window.setTimeout(() => {
        setStatus("idle");
        resetTimer.current = null;
      }, resetAfter);
    }
  }, [clearConfirm, onConfirm, resetAfter]);
  const start = useCallback(() => {
    if (disabled || holding.current || status === "confirmed") return;
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }
    holding.current = true;
    setStatus("holding");
    confirmTimer.current = window.setTimeout(complete, duration);
  }, [complete, disabled, duration, status]);

  useEffect(() => () => {
    clearConfirm();
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
  }, [clearConfirm]);
  useEffect(() => {
    if (disabled) cancel();
  }, [disabled, cancel]);

  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (!e.isPrimary || e.button !== 0 || disabled) return;
    pointerId.current = e.pointerId;
    setKeyboard(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    start();
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (!holding.current || pointerId.current !== e.pointerId) return;
    const r = e.currentTarget.getBoundingClientRect();
    const pad = 8;
    if (e.clientX < r.left - pad || e.clientX > r.right + pad || e.clientY < r.top - pad || e.clientY > r.bottom + pad) {
      cancel();
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  const end = (e: PointerEvent<HTMLButtonElement>) => {
    if (pointerId.current !== e.pointerId) return;
    cancel();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const keyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    setKeyboard(true);
    start();
  };
  const keyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    cancel();
  };

  const fillStyle = {
    clipPath: status === "holding" ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
    transitionProperty: "clip-path",
    transitionDuration: reduced || keyboard ? "0ms" : status === "holding" ? `${duration}ms` : "180ms",
    transitionTimingFunction: status === "holding" ? "linear" : "cubic-bezier(0.23, 1, 0.32, 1)",
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={ariaLabel}
      aria-busy={status === "holding"}
      disabled={disabled}
      className={`oc-hold${status === "confirmed" ? " done" : ""}${className ? ` ${className}` : ""}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={cancel}
      onBlur={cancel}
      onKeyDown={keyDown}
      onKeyUp={keyUp}
    >
      <span className="oc-hold-label">{status === "confirmed" ? confirmedContent : children}</span>
      <span className="oc-hold-fill" aria-hidden style={fillStyle}>{children}</span>
    </button>
  );
}
