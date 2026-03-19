# 🗺️ GameBoy WebOS — Roadmap & Phases

> A structured development roadmap broken into phases, milestones, and deliverables.

---

## 📊 Status Legend

| Symbol | Meaning |
|---|---|
| ✅ | Completed |
| 🔨 | In Progress |
| 📋 | Planned |
| 💡 | Future / Stretch Goal |
| ❌ | Blocked |

---

## 🏁 Phase Overview

```
Phase 1 — Foundation         ██████████  (Core setup, boot, shell)
Phase 2 — Navigation         ██████████  (Input, D-pad, focus)
Phase 3 — Apps               ██████████  (Cartridge system, core apps)
Phase 4 — Polish             ██████████  (Sound, animations, themes)
Phase 5 — Extras             ██████████  (Mobile, PWA, user system)
Phase 6 — Community          ██████████  (Custom cartridges, sharing)
```

---

## 🔵 Phase 1 — Foundation

> Goal: Get the project skeleton running with a visible boot screen and basic shell layout.

### Milestone 1.1 — Project Setup
| Task | Status |
|---|---|
| Initialize Vite + React project | 📋 |
| Install & configure Press Start 2P font | 📋 |
| Set up CSS variables & design tokens | 📋 |
| Configure folder structure per `FOLDER_STRUCTURE.md` | 📋 |
| Set up Git & `.gitignore` | 📋 |

### Milestone 1.2 — Boot Screen
| Task | Status |
|---|---|
| Create boot animation component | 📋 |
| Implement step-by-step boot sequence timing | 📋 |
| Add screen flash transition to shell | 📋 |
| Trigger boot jingle on first interaction | 📋 |

### Milestone 1.3 — Shell Layout
| Task | Status |
|---|---|
| Build main shell layout (status bar, screen, shelf, controls) | 📋 |
| Implement pixel status bar (clock, battery, wifi icons) | 📋 |
| Build static cartridge shelf (no interactivity yet) | 📋 |
| Build D-pad + A/B/Start/Select button layout | 📋 |
| Apply DMG Green default screen palette | 📋 |

**Phase 1 Deliverable:** A running browser app with boot animation → static shell layout.

---

## 🟢 Phase 2 — Navigation & Input

> Goal: Make the OS fully navigable via keyboard and mouse/touch.

### Milestone 2.1 — Keyboard Input
| Task | Status |
|---|---|
| Set up global `KeyboardManager` | 📋 |
| Map arrow keys → D-pad directions | 📋 |
| Map Z → A button, X → B button | 📋 |
| Map Enter → Start, Shift → Select | 📋 |
| Implement `useKeyboard` hook for components | 📋 |

### Milestone 2.2 — D-Pad & Button Interaction
| Task | Status |
|---|---|
| D-pad buttons respond to click + keyboard | 📋 |
| Button press animation (inset shadow + translate) | 📋 |
| D-pad navigates focus between cartridge cards | 📋 |
| A button = confirm/select, B button = back/close | 📋 |

### Milestone 2.3 — Focus System
| Task | Status |
|---|---|
| Implement pixel-art focus outline on all elements | 📋 |
| Focus cycles through interactive elements in order | 📋 |
| Focus resets to cartridge shelf when no window is open | 📋 |
| Mouse click sets focus on clicked element | 📋 |

**Phase 2 Deliverable:** Full keyboard + mouse navigation across the shell.

---

## 🟡 Phase 3 — Cartridge System & Core Apps

> Goal: Launch apps as cartridges and have 3+ working built-in apps.

### Milestone 3.1 — Cartridge System
| Task | Status |
|---|---|
| Build `CartridgeRegistry` — auto-discovers all apps | 📋 |
| Build `CartridgeLoader` — mounts app component | 📋 |
| Implement `cartridge.json` validation | 📋 |
| Build `CartridgeCard` component with label art | 📋 |
| Implement cartridge insert animation on launch | 📋 |
| Implement single-instance check | 📋 |

### Milestone 3.2 — Window Manager
| Task | Status |
|---|---|
| Build `PixelWindow` component (title bar, content, buttons) | 📋 |
| Implement window open/close animations | 📋 |
| Implement drag-to-move windows | 📋 |
| Implement minimize & maximize | 📋 |
| Implement multi-window z-index stacking | 📋 |

### Milestone 3.3 — Core Apps
| Task | Status |
|---|---|
| ⚙️ Settings app (theme, sound, display panels) | 📋 |
| 🖩 Calculator app | 📋 |
| 💬 Terminal app (basic commands) | 📋 |
| 📝 Text Editor app | 📋 |

### Milestone 3.4 — Save State System
| Task | Status |
|---|---|
| Build `SaveManager` with IndexedDB persistence | 📋 |
| Implement 3-slot save UI | 📋 |
| Implement auto-save on app close | 📋 |
| Implement save slot thumbnails | 📋 |

**Phase 3 Deliverable:** Launchable cartridge apps, working window management, 4 core apps, save states.

---

## 🟠 Phase 4 — Polish

> Goal: Make the OS feel alive with sound, animations, and full theme support.

### Milestone 4.1 — Sound Engine
| Task | Status |
|---|---|
| Build `SoundEngine` with Web Audio API | 📋 |
| Implement all UI sound effects | 📋 |
| Implement boot jingle | 📋 |
| Implement notification sounds | 📋 |
| Add sound settings panel | 📋 |
| Handle browser autoplay policy | 📋 |

### Milestone 4.2 — Animations
| Task | Status |
|---|---|
| All window transitions use `steps()` easing | 📋 |
| Cartridge hover lift effect | 📋 |
| Screen on/off scanline animation | 📋 |
| Boot sequence full animation pass | 📋 |
| Button press tactile animation | 📋 |

### Milestone 4.3 — Theme System
| Task | Status |
|---|---|
| Build `ThemeManager` — applies CSS variables at runtime | 📋 |
| Implement all 4 shell colors | 📋 |
| Implement all 3 screen palettes + custom RGB | 📋 |
| Build theme picker UI in Settings | 📋 |
| Persist selected theme in localStorage | 📋 |
| Add CRT scanline effect toggle | 📋 |

### Milestone 4.4 — More Apps
| Task | Status |
|---|---|
| 📁 File Manager app | 📋 |
| 🎨 Paint (pixel art drawing) app | 📋 |
| 🐍 Snake game cartridge | 📋 |

**Phase 4 Deliverable:** A fully polished, animated, themed OS with sound.

---

## 🔴 Phase 5 — Extras & Mobile

> Goal: Make the OS accessible on mobile devices and installable as a PWA.

### Milestone 5.1 — Mobile Support
| Task | Status |
|---|---|
| Responsive shell layout for portrait mobile | 📋 |
| Touch events for D-pad and buttons | 📋 |
| Touch drag support for windows | 📋 |
| Swipe gestures for app switching | 💡 |

### Milestone 5.2 — PWA
| Task | Status |
|---|---|
| Add `manifest.json` for PWA install | 💡 |
| Implement service worker for offline support | 💡 |
| App icon set for all device sizes | 💡 |

### Milestone 5.3 — User System
| Task | Status |
|---|---|
| Username + pixel avatar setup screen | 💡 |
| Pixel-art login screen | 💡 |
| Multiple user profiles with separate saves | 💡 |

**Phase 5 Deliverable:** Mobile-ready, installable WebOS.

---

## 🟣 Phase 6 — Community & Custom Cartridges

> Goal: Let users build and share their own cartridge apps.

### Milestone 6.1 — Custom Cartridge Support
| Task | Status |
|---|---|
| `.gbc` file format specification | 💡 |
| Drag & drop cartridge installation | 💡 |
| Terminal `install cartridge` command | 💡 |
| Cartridge validation & sandboxing | 💡 |

### Milestone 6.2 — Cartridge Marketplace
| Task | Status |
|---|---|
| Online cartridge gallery / store | 💡 |
| Submit & share custom cartridges | 💡 |
| Rating & download counts | 💡 |

### Milestone 6.3 — Developer Tools
| Task | Status |
|---|---|
| Cartridge dev kit & CLI scaffolding tool | 💡 |
| Live reload for cartridge development | 💡 |
| Cartridge docs & examples site | 💡 |

**Phase 6 Deliverable:** A community-driven ecosystem of custom cartridge apps.

---

## 📅 Suggested Timeline

| Phase | Estimated Duration | Focus |
|---|---|---|
| Phase 1 | 1–2 weeks | Setup + boot + shell skeleton |
| Phase 2 | 1 week | Navigation + input |
| Phase 3 | 3–4 weeks | Cartridge system + core apps |
| Phase 4 | 2–3 weeks | Sound + animations + themes |
| Phase 5 | 2 weeks | Mobile + PWA |
| Phase 6 | Ongoing | Community + custom cartridges |

> ⏱️ Total estimated time to Phase 5: **~10–12 weeks** of focused development.

---

## 🏆 Version Milestones

| Version | Description | Phase |
|---|---|---|
| `v0.1.0` | Boot screen + static shell | Phase 1 |
| `v0.2.0` | Full navigation + input | Phase 2 |
| `v0.5.0` | Cartridge system + 4 core apps | Phase 3 |
| `v0.8.0` | Sound + animations + themes | Phase 4 |
| `v1.0.0` | 🎉 First stable release — mobile ready | Phase 5 |
| `v2.0.0` | 🌐 Community cartridges + marketplace | Phase 6 |

---

## 📝 Notes

- Phases are sequential — don't start Phase 3 before Phase 2 is stable
- Each phase should end with a working, demo-able build
- Keep a `CHANGELOG.md` as you complete tasks
- Use GitHub Issues to track individual tasks from this roadmap
- Tag each release with its version number in Git

---

*Last updated: 2026 — GameBoy WebOS Roadmap v1.0*
