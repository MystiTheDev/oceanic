# 🌊 Oceanic v3.3.2: Flashcards, clearer menus and safer updates

## 🖥️ Desktop

- 🎴 Hold-to-delete confirmations, settings toggles and sync controls now use smoother animated controls.
- 🗂️ The Import dialog's Workspace and "Put inside" pickers, and the Embed-in-note "Place inside" picker, are now custom dark menus with roomier rows, page icons and a checkmark on the current choice — no more white native popups.

## 📱 Mobile

- 🃏 Flashcards: review, browse and quick-add cards from a dedicated mobile view.
- 🛡️ If the app can't start, you now get an on-screen diagnostic with your Android System WebView version and a Retry button instead of a black screen; app errors show their message on screen too.

## 🐛 Fixes

- The phone self-updater no longer sits at "Downloading… 0%" forever: stalled connections time out with a clear error, and there's an Open in browser escape hatch.
- Fixed the white, cramped dropdown menus in the Import and Embed dialogs.

# 🌊 Oceanic v3.3.1: Mobile polish and sync details

## 🖥️ Desktop

- ✨ Settings screens animate smoothly, and the sync badge's details popover is cleaner and easier to read.
- 📝 Release drafts now pick up their notes automatically when a version tag is pushed.

## 📱 Mobile

- 🗑️ Trash has a fresh design with hold-to-delete confirmation, so pages can't be removed by accident.
- 🏗️ Workspace creation is simpler, toasts appear at the top centre, and the image viewer adapts to any screen.

## 🐛 Fixes

- The dependency audit no longer fails on a nightly-only curve25519-dalek advisory; stable builds are unaffected.

# 🌊 Oceanic v3.3.0: Smarter sync, calmer Nerida and mobile polish

## 🖥️ Desktop

- 🔁 LAN sync now runs automatically every 2 minutes when changes are waiting, so paired devices stay current without pressing **Sync now**.
- 🟢 A new phone+PC badge on every note shows sync state: green synced, amber waiting/syncing, red problem, grey offline or unpaired. Tap it for details.
- ⚡ Nerida waits for slow models before declaring a timeout, stops after 2 minutes of silence, and shows attached notes as chips on sent messages.
- 🎨 Nerida's chat list and settings got a visual refresh; the graphics-card dropdown now opens above neighbouring cards.
- 🛡️ Closing the startup splash from the taskbar now quits instead of opening the app. The unsigned installer is less likely to trip antivirus heuristics, and release checksums are published with each build.
- 🔔 Timers notify on time-up, early stop, reset and dismiss, with a short tick and vibration on phones and tablets.

## 📱 Mobile

- 🧭 The bottom pill is decluttered: Apps moved into the animated profile popover, Trash has its own tab and full-screen view, and the same sync badge appears in the note bar.
- 🔄 Phone and tablet share the improved sync and timer behavior.

## 🐛 Fixes

- Fixed the GPU dropdown being overlapped by other settings cards.
- Fixed the splash screen reopening the app when closed from the taskbar.

# 🌊 Oceanic v3.2.0: Timers, Atlas lenses and a calmer Nerida

## 🖥️ Desktop

- ⏱️ Timers: countdowns, Pomodoro, stopwatch with laps and alarms (once or on chosen days). A floating widget you can drag shows every running timer, with Snooze and +1 min when one rings.
- 🔔 Pick a chime or upload your own sound, set the volume, and get a system notification when a timer ends.
- 📚 Study mode: tag a timer as General or Subject study to fill your daily goal, streak and 7-day chart. The Student dashboard Focus timer now runs on Timers.
- 🗺️ Atlas lenses: Study shows what to review next, Exam map gathers an exam's notes with tag-based recommendations, Suggest finds notes that should be linked, and Cleanup lists unlinked, untagged and stale notes.
- ✨ Nerida in Atlas: explain how two notes relate, or ask for more link ideas. Nothing changes until you approve it.
- 🧭 Get to Atlas faster: Show in Atlas or Find links under every note title, an Atlas chip on Home, and a nudge after new notes.
- 💬 Nerida chat polish: cleaner replies, better maths, a bigger composer, smart auto-scroll, and a chat list with pins and Undo on delete. Nerida is out of beta.
- 🧱 Collapsed sidebar: New page, view switcher and favourite pages right on the rail, and tooltips that read well in light mode.
- 🏠 Home and Trash polish: smoother cards and empty states, and Trash shows how long until each page is deleted.
- 🔒 Security: Android updates only install Oceanic's own GitHub releases, synced attachments are checked and virus-scanned, and the maths renderer is updated.

## 📱 Android

- ⏱️ Timers in the menu.
- 📱 Tablet polish: a wider list beside the page, a full-width Home and a labelled side rail.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v3.1.0: Polish everywhere

## 🖥️ Desktop

- 🧭 New setup wizard: a glass split-panel with a live preview, theme cards and Enter to continue. Skip it any time and rerun it from Help & About.
- 🌊 New app-switch animation: the app's icon flies to the centre, plays a short themed animation, then ripples into the app.
- ✨ Smoother sidebar: a sliding highlight, springy folders, new pages pop in, and icons animate on hover and click. Trash and Import moved above More apps.
- ⚙️ Polished Settings.
- 🎨 Sketch revamp: Paint-style tabs, better text boxes, select and lasso with handles, custom colours, brush opacity and hardness, stickers.
- 🧬 New Biology template in Mindmap.
- 🛟 The installer asks you to close Oceanic before updating.
- 🔄 Fixed sync showing an error after a successful sync.

## 📱 Android

- 🎨 Oceanic Sketch comes to Android, with a touch-friendly dock.
- 📱 Tablets get a reworked layout in both portrait and landscape.
- 👤 Your profile moved to a "You" tab in the bottom dock.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v3.0.0: Sync between your devices

## 🖥️ Desktop

- 🔄 LAN sync: pair a phone or PC by QR, then sync notes, attachments and version history over Wi-Fi. Background sync on trusted networks.
- 🧭 First-run setup wizard and a guided tour.
- 🖼️ Nerida reads pictures, so images work in chat, search and study.
- ✏️ Sketch: pen pressure, eraser button, palm rejection and lasso.
- ⚡ Nerida's engine starts on first use and stops when idle.
- 🐛 Fixed bugs, plus lots of smaller polish.

## 📱 Android

- 🔄 LAN sync with your PC, paired by QR.
- 🏠 New Home, editor tools, Pages sort and filter, and a new splash.
- 📤 Export to .ocean, Markdown or web page.
- 📱 Tablets use the desktop layout in landscape.
- ⬆️ Updates now come from the main release. Outdated versions ask you to upgrade.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.9: Desktop and Android in one release

## 🖥️ Desktop

- 🛡️ Fixed ordinary files (PDFs, pasted images) being wrongly blocked as malware when another antivirus, such as Norton, is active.
- 📋 Pasting text copied from another app now pastes the text, not a picture of it.
- 💬 Nerida's reply appears in its card while it's still writing, so nothing jumps when it finishes.

## 📱 Android

- 📅 New Calendar tab with month and week views, plus a week strip on Home.
- 🏷️ Page properties as chips, with sheets and long-press actions.
- 📤 Export to .ocean, a new Import button, and a share fix.
- 🫧 Liquid-glass tab bar with a sliding highlight and a + menu to create notes.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.8: A smarter, faster Nerida

- 🎨 Shared UI groundwork and polish across every area of the app.
- 📝 Nerida understands your notes better, with smarter note context.
- ✍️ New AI actions right inside the editor.
- 🤖 Nerida Agent mode can use tools to search and edit your notes.
- 📚 Study AI: new ways to learn from your notes, including mind maps and science mode.
- ⚡ Faster replies: shorter chat history with a recap, a warmed-up built-in engine and a quicker first word.
- 🔧 More reliable tool calls with the built-in model.
- 📋 Copy button under your messages in Nerida chat.
- 🔍 Search other notes while a note is open.
- 🐛 Fixed bugs, plus lots of smaller polish.
# 🌊 Oceanic v2.0.6: Trace and filter in Atlas

- 🧭 Trace a path between two ideas: right-click a card, choose Trace to…, then click another card. Atlas lights up the shortest route and opens any collapsed groups along the way.
- 🔍 A new Filter menu in Atlas: show cards by tag (all or any), learning state or group. Cards that don't match fade out.
- 🔗 Hide relationship types from the same Filter menu.
- 💾 Atlas remembers your filters between sessions.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.5: Safer imports and a stronger Nerida

- 🛡️ On Windows, imported notes and zip files are checked by your antivirus first. If it flags something, the import stops and Oceanic warns you.
- 🔒 Oceanic can now only open the folders and files you picked yourself. Clear folder access anytime in Settings.
- 🐚 Nerida ignores hidden instructions inside your notes, PDFs and web results, and cites which source each fact came from.
- 🧱 Tighter app security, so content inside Oceanic can't load outside scripts.
- 📖 A refreshed README with system requirements, a safety section and a FAQ.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.4: Atlas sections and note cards

- 🗂️ Atlas groups are now sections: boxed areas you can move, resize, collapse and colour.
- 🖱️ Drag a card into a section to add it, or right-click a card and choose Add to group.
- 📝 Notes can join groups too, and their cards show the note's text. Scroll to read it, or open it to edit.
- 🎨 Pick your own colours for Atlas cards.
- 🔍 New Atlas buttons to zoom, reset to 100%, fit to screen and tidy up the layout.
- 💬 Nerida's chat list has New chat and Search chats buttons.
- 🔄 After a Nerida download, Oceanic asks you to restart to finish the upgrade.
- ⏳ Nerida downloads now wait for the current reply to finish, so answers are never cut off.
- 🖼️ Drop pictures on the sidebar to add them to the open page.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.3: Atlas groups and scanned PDFs

- 🗺️ Send to Atlas: turn a note's headings or a mind map's topics into Atlas concepts, connected the way you choose.
- 📦 Group concepts in Atlas. Collapse a group into one card, or rename and delete it.
- 🏷️ Give concepts tags and a learning state: New, Learning, Got it, Mastered or Review.
- 📍 Attach a single section of a note to a concept, not just the whole page.
- 🧭 A getting-started checklist for Atlas. Bring it back in Settings → Atlas tutorial.
- 💾 Atlas remembers your view for each workspace, even after a restart.
- 🔎 Search now finds Atlas concepts by title, description and tags.
- 👁️ Nerida can read scanned PDFs with the optional vision add-on in Settings → Nerida AI.
- 📄 "Summarize" now reads every page of a PDF, so nothing is skipped.
- ✍️ Step through Nerida's suggested edits one at a time, and accept or reject each from a small bar.
- ✅ Ask Nerida to mark open to-dos as done, and they're ticked in one go.
- 💬 Choose Nerida's reply style, and get a desktop notification when an answer finishes in the background.
- 🧩 Nerida's optional add-ons now show their size, with Download and Delete buttons.
- ⚠️ A clear message, with a fix, when your graphics card runs out of memory.
- 📊 Nerida can now edit tables in your notes: cells, rows and columns.
- 🛠️ Fixed Nerida saying it couldn't edit a note when asked, and it now edits the whole note when no part is named.
- 💬 Nerida understands more ways of asking for edits, like "simplify it" or "make this shorter".
- 🗣️ Nerida understands casual slang in chat.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.2: Faster, smarter Nerida

- 🧠 Pick how hard Nerida thinks: Fast, Balanced or Deep. Deep shows its reasoning in a collapsible "Thought for Xs" line.
- ✍️ Ask Nerida to edit your note. Changes appear as highlighted suggestions you can accept or reject one by one, or all at once.
- ❓ If your request doesn't say where to edit, Nerida asks instead of guessing.
- ⚡ Nerida now uses your graphics card. Choose a GPU in Settings → Nerida AI.
- 🟩 NVIDIA PCs can add an optional NVIDIA engine (~680 MB) for extra speed.
- 🎯 Fewer made-up facts and repeated loops in answers.
- 🗂️ A compact sidebar with icon tooltips, and Home opens in the mode you choose.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.1: A smarter Atlas and a smoother Nerida

- 🗺️ Atlas zooms smartly: dots when far out, cards in the middle, and note previews up close.
- 🔎 Click a concept to see its details, relationships and linked pages, docs and mind maps in a new side panel.
- 🎯 Focus View highlights a concept and its neighbours, and "What should I understand first?" shows the path of prerequisites.
- 🎨 A color key for Atlas, plus a filter to hide relationship types.
- ✨ Nerida's answers now fade in word by word as they arrive.
- 🧠 A redesigned model picker with status badges and keyboard controls.
- 💬 Type "/" in Nerida's chat for quick commands, and attach notes with @. Each chat keeps its own attachments.
- ⬇️ A download pill shows model download progress while Settings is closed.
- 🧹 Nerida Lite is retired and its files are removed automatically. Nerida AI is now the built-in model.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v2.0.0: Meet Nerida, your study AI

- ✨ Meet Nerida, Oceanic's built-in AI. Chat about your notes from any page or from the new Nerida view on Home.
- 🔒 Nerida runs privately on your own computer. The model downloads once, on first use. Cloud models are optional, and they send your note text to an outside company.
- 🧠 Pick your model: Nerida Lite, Nerida Plus, Ollama models on your PC, or your own provider. Manage them in Settings → Nerida AI.
- ✍️ Select text to improve it, fix grammar or give your own instruction. Type /continue or /outline in Docs to keep writing or plan an essay.
- 🃏 Nerida makes flashcards from your notes or PDFs, summarizes PDFs into a new note, and turns a topic into a mindmap.
- 📅 Ask Nerida to add a task or deadline. You check it on a card before anything is saved.
- 🔁 Flashcards with spaced review: write "Question :: Answer" or a {{cloze}} bullet, or right-click any block and choose Make flashcard.
- 📝 Practice tests: pick classes or notes, question count, types and a timer, then see your score and every mistake. Missed cards come back in review.
- 📎 Embed a live preview of a Doc or Sketch inside a note. Press Ctrl+Shift+M to add the open item to a note.
- 🗺️ Atlas: link related ideas on the spatial canvas.
- 🎨 A refreshed sidebar, home screen and splash screen.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v1.0.3: PDFs, spellcheck and page banners

- 📄 Import PDFs into your notes. Each one shows as a preview card that opens a full PDF reader.
- 🖍️ Annotate PDFs with highlights, underlines, pens, shapes, text boxes and sticky notes, with undo and redo.
- 🔖 Quote from a PDF straight into your note. A "p. N" chip jumps back to that exact page.
- 📤 Export a PDF with all your annotations drawn on, and search now finds text inside your PDFs.
- ✍️ Offline spellcheck in Notes and Docs: click an underlined word for suggestions, with autocorrect as you type.
- 📚 Add your own words, custom replacements and subject word packs in Settings → Spelling.
- 🖼️ Page banners: add a cover image or gradient to any page, then reposition or change it.
- ✏️ Draw on pictures in your notes. The marks stay editable, and copied pictures paste into any app.
- 🧠 Mindmap: name and pick a logo for new maps, zoom controls, topic search, and smoother undo.
- 🎨 Sketch: smoother freehand lines.
- 📦 A redesigned Export window. Exported .ocean files now carry their banners, PDFs, tags and dates.
- 📥 Importing .ocean notes asks whether to keep their dates, status and tags.
- 🐛 Fixed bugs, plus lots of smaller polish.

# 🌊 Oceanic v1.0.2: Smoother updates

- Fixed a bug where checking for updates could get stuck on "Checking for updates…" forever.
- Update checks now give up after 15 seconds instead of hanging.
- If an update fails, Oceanic now explains what went wrong in plain words.
- Added a Retry button and a link to the Releases page when an update fails.
- On v1.0.1 and stuck on "Checking for updates…"? Download v1.0.2 once from the Releases page. Future updates will work normally.

# 🌊 Oceanic v1.0.0: Hello, world!

Hey there 👋

Oceanic is finally here! We built it because studying shouldn't mean juggling five apps, a messy notebook and a dozen browser tabs. Your notes, docs, sketches, mind maps and deadlines now live in one calm place.

This is our very first release. Here's what you get.

---

## 📝 Take notes your way
Just start typing. Add headings, bullet lists, numbered lists, to-dos, toggles, quotes and code blocks whenever you need them. You can drag blocks around to reorder your thoughts, and **Turn into** changes any block into a different kind.

Pages can also hold **tables**, **audio** clips and **mind maps**, so your lecture recording can sit right next to the notes you took during it.

## 🎒 Organised by subject, the way school is
Maths, Physics, Chemistry, Biology, History, Geography, Economics, Computing, Art, Music, Languages… Give each subject its own home, add **tags**, and give your pages emoji icons so you can spot them instantly.

## 🔗 Connect the dots
Link your pages together. **Backlinks** show you every page that mentions the one you're on, and **Peek** lets you look at a linked page without losing your place. Long notes get an **outline** so you can jump straight to the right section.

## 👀 See your work differently
- **Document view** for reading and writing
- **Calendar view** for deadlines, exams and study sessions
- **Spatial canvas** to spread your ideas out like sticky notes on a desk

## 🧠 Mind maps
Got a topic that just won't click? Map it out. Every map you make is kept in your mind map gallery.

## ✏️ Oceanic Sketch
A space for doodles, diagrams, graphs and the "let me just draw it" moments.

## 📄 Oceanic Docs
A clean writing space for essays, reports and assignments.

## 🔍 Find anything, fast
Search through everything you've written in seconds, so you're not hunting through folders the night before an exam.

## 📤 Share and submit
Export any page as a **PDF**, **Markdown** or **HTML** file. Handy for submitting work or sending notes to a friend.

## 💾 Your notes stay yours
Everything is saved in a folder you choose on your own computer. Deleted something by accident? It goes to the **Trash** first, so you can bring it back.

## 🎨 Make it feel like home
Choose your theme, fonts and appearance in Settings. Oceanic will also let you know when a new update is ready.

---

## 💙 One last thing
This is just the beginning. If something feels off, or you've got an idea that would make studying easier, we'd genuinely love to hear it.

Now go ace those exams. 📚✨

*The Oceanic Team*
