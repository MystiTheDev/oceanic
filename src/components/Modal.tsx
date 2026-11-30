import { useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { useEscape, useFocusTrap } from "../lib/overlay";

/** Centered dialog over a dimmed backdrop; Escape or a backdrop click closes it. Tab stays inside; focus returns on close. */
export function Modal({
  children,
  onClose,
  className = "w-[400px]",
  label,
  sheet,
  glass,
  animated = false,
}: {
  children: ReactNode;
  onClose?: () => void;
  className?: string;
  /** Accessible name when the dialog has no visible heading. */
  label?: string;
  /** Phones: a bottom sheet instead of a centered dialog. */
  sheet?: boolean;
  /** Liquid glass shell (frosted, rimmed) over a blurred backdrop. */
  glass?: boolean;
  /** Animate in/out when wrapped in AnimatePresence (used by Settings). */
  animated?: boolean;
}) {
  if (sheet) className += " oc-sheet";
  const box = useRef<HTMLDivElement>(null);
  useEscape(onClose);
  useFocusTrap(box);

  return createPortal(
    <motion.div
      data-oc-modal
      initial={animated ? { opacity: 0 } : false}
      animate={animated ? { opacity: 1 } : undefined}
      exit={animated ? { opacity: 0 } : undefined}
      transition={{ duration: 0.18 }}
      className={`${animated ? "" : "oc-fade-in"} fixed inset-0 z-[60] grid place-items-center ${glass ? "bg-black/40 backdrop-blur-[14px] backdrop-saturate-150" : "bg-black/50"}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        initial={animated ? { opacity: 0, scale: 0.96, y: 10 } : false}
        animate={animated ? { opacity: 1, scale: 1, y: 0 } : undefined}
        exit={animated ? { opacity: 0, scale: 0.97, y: 6 } : undefined}
        transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
        className={`${animated ? "" : "oc-pop-in "}oc-dialog max-h-[85vh] overflow-hidden outline-none ${glass ? "oc-glass-panel oc-glass-text relative" : "border border-white/[0.08] bg-[var(--oc-surface)]"} ${className}`}
      >
        {children}
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export function ModalButton({
  children,
  onClick,
  variant = "plain",
  disabled,
  autoFocus,
}: {
  children: ReactNode;
  onClick: () => void;
  variant?: "plain" | "primary" | "danger";
  disabled?: boolean;
  autoFocus?: boolean;
}) {
  const look = {
    plain: "text-neutral-300 hover:bg-white/[0.08]",
    primary: "bg-sky-600 text-[#fff] hover:bg-sky-500",
    danger: "bg-red-500/80 text-[#fff] hover:bg-red-500",
  }[variant];
  return (
    <button
      type="button"
      autoFocus={autoFocus}
      disabled={disabled}
      onClick={onClick}
      className={`oc-btn h-8 cursor-pointer px-3 text-[13px] font-medium disabled:cursor-default disabled:opacity-40 ${look}`}
    >
      {children}
    </button>
  );
}

/** Square icon-only button with a required label (screen readers + hover tooltip). */
export function IconButton({
  label,
  onClick,
  children,
  className = "",
  size = "size-7",
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  size?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      data-tip={label}
      onClick={onClick}
      className={`oc-btn grid ${size} shrink-0 cursor-pointer place-items-center text-neutral-500 hover:bg-white/[0.08] hover:text-neutral-200 ${className}`}
    >
      {children}
    </button>
  );
}
