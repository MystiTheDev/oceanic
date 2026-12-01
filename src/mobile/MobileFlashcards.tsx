/** Phone flashcards: swipe review, browse and a quick Question/Answer form. */
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, Layers3, Plus } from "lucide-react";
import SlideCommit from "../components/ui/SlideCommit";
import { dueCards, grade, GRADES, previewLabel, useSrs, type Grade } from "../lib/srs";
import type { PageMeta } from "../data/workspace";
import "./mobile-flashcards.css";

export function FlashcardForm({ pages, onSave, onClose }: { pages: PageMeta[]; onSave: (q: string, a: string, pageId?: string) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const [dest, setDest] = useState("");
  const [pick, setPick] = useState(false);
  const notes = pages.filter((p) => !p.trashedAt);
  const target = notes.find((p) => p.id === dest);
  return (
    <motion.div className="ocf-form-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="ocf-form" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.22 }} onClick={(e) => e.stopPropagation()}>
        <div className="ocf-grab" />
        <h2>New flashcard</h2>
        <label className="ocf-field">
          <span>Question</span>
          <textarea autoFocus value={q} rows={2} placeholder="e.g. What is osmosis?" onChange={(e) => setQ(e.target.value)} />
        </label>
        <label className="ocf-field">
          <span>Answer</span>
          <textarea value={a} rows={2} placeholder="Water moving across a membrane" onChange={(e) => setA(e.target.value)} />
        </label>
        <button type="button" className="ocf-dest" onClick={() => setPick((v) => !v)}>
          <Layers3 size={18} />
          <span>{target ? target.title || "Untitled" : "Flashcards note"}</span>
          <small>Change</small>
        </button>
        {pick && (
          <div className="ocf-dests">
            <button className={!dest ? "on" : ""} onClick={() => (setDest(""), setPick(false))}>Flashcards note</button>
            {notes.map((p) => (
              <button key={p.id} className={dest === p.id ? "on" : ""} onClick={() => (setDest(p.id), setPick(false))}>
                {p.icon || "📄"} {p.title || "Untitled"}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="ocf-save" disabled={!q.trim() || !a.trim()} onClick={() => onSave(q.trim(), a.trim(), dest || undefined)}>
          Add card
        </button>
      </motion.div>
    </motion.div>
  );
}

export function MobileFlashcards({ pages, onClose, onCreateCard }: { pages: PageMeta[]; onClose: () => void; onCreateCard: (q: string, a: string, pageId?: string) => void }) {
  const { cards } = useSrs();
  const due = useMemo(() => dueCards(cards), [cards]);
  const [mode, setMode] = useState<"review" | "browse">("review");
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [form, setForm] = useState(false);
  const card = due[index];
  const all = Object.values(cards);
  const next = (g: Grade) => {
    if (!card) return;
    grade(card, g);
    setShown(false);
    setIndex((v) => v + 1);
  };
  return (
    <motion.div className="ocs ocf" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.2 }}>
      <header className="ocs-bar">
        <button className="ocs-back" aria-label="Back" onClick={onClose}><ChevronLeft size={24} /></button>
        <h1>Flashcards</h1>
        <button className="ocf-add" aria-label="New flashcard" onClick={() => setForm(true)}><Plus size={22} /></button>
      </header>
      <div className="ocf-tabs">
        <button className={mode === "review" ? "on" : ""} onClick={() => setMode("review")}>Review <em>{due.length}</em></button>
        <button className={mode === "browse" ? "on" : ""} onClick={() => setMode("browse")}>All cards <em>{all.length}</em></button>
      </div>
      {mode === "review" ? (
        <div className="ocf-review">
          {card ? (
            <>
              <p className="ocf-progress">{index + 1} of {due.length} due</p>
              <div className="ocf-progressbar"><span style={{ width: `${((index + 1) / due.length) * 100}%` }} /></div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={card.id}
                  className="ocf-flip-wrap"
                  initial={{ rotateY: -180, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 180, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => info.offset.x > 90 ? next(3) : info.offset.x < -90 ? next(1) : undefined}
                >
                  <motion.div className="ocf-flip-inner" animate={{ rotateY: shown ? 180 : 0 }} transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}>
                    <div className="ocf-face ocf-front">
                      <span className="ocf-page"><Layers3 size={13} /> {(() => { const p = pages.find((x) => x.id === card.pageId); return p?.title || "Note"; })()}</span>
                      <strong>{card.q}</strong>
                      <small>Slide below to reveal</small>
                    </div>
                    <div className="ocf-face ocf-back">
                      <span className="ocf-page"><Layers3 size={13} /> {(() => { const p = pages.find((x) => x.id === card.pageId); return p?.title || "Note"; })()}</span>
                      <strong>{card.a}</strong>
                      <small>Answer</small>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              {shown && (
                <div className="ocf-grades">
                  {GRADES.map(({ g, label }) => (
                    <button key={g} onClick={() => next(g)} data-g={g}>
                      <span>{label}</span>
                      <small>{previewLabel(card, g)}</small>
                    </button>
                  ))}
                </div>
              )}
              <div className="ocf-slide-wrap">
                <SlideCommit
                  key={card.id}
                  className={`ocf-slide${shown ? " hidden" : ""}`}
                  label="Slide to reveal"
                  doneLabel="Answer shown"
                  width={260}
                  height={44}
                  onConfirm={() => setShown(true)}
                />
              </div>
            </>
          ) : (
            <div className="ocf-empty"><Layers3 size={30} /><p>All caught up</p><small>No cards due right now.</small></div>
          )}
        </div>
      ) : (
        <div className="ocf-list">
          {all.length ? all.map((c) => (
            <div key={c.id} className="ocf-row">
              <strong>{c.q}</strong>
              <span>{c.a}</span>
              <small>{pages.find((p) => p.id === c.pageId)?.title || "Note"} · due {c.due}</small>
            </div>
          )) : <p className="ocf-none">No cards yet. Add one with + or type “Question :: Answer” in a note.</p>}
        </div>
      )}
      <AnimatePresence>
        {form && <FlashcardForm pages={pages} onClose={() => setForm(false)} onSave={(q, a, id) => { onCreateCard(q, a, id); setForm(false); }} />}
      </AnimatePresence>
    </motion.div>
  );
}
