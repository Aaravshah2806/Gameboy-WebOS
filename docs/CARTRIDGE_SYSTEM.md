# 🎮 GameBoy WebOS — App Cartridge System

> A complete guide to how apps work as cartridges in GameBoy WebOS — from structure to launch behavior.

---

## 📖 Overview

In GameBoy WebOS, every app is a **cartridge**. Just like physical Game Boy cartridges, each app is a self-contained unit with its own label, icon, logic, and save data. The cartridge system is the heart of the OS — it defines how apps are discovered, launched, displayed, and closed.

---

## 🧱 Cartridge Structure

Every cartridge is a folder inside `src/apps/` with the following structure:

```
src/apps/
└── calculator/
    ├── cartridge.json       # Cartridge metadata (required)
    ├── index.js             # App entry point (required)
    ├── App.jsx              # UI component (required)
    ├── styles.css           # App-specific styles (optional)
    ├── icon.png             # 16x16 pixel art icon (required)
    ├── label.png            # 48x64 cartridge label art (optional)
    └── saves/               # Save state data folder (auto-generated)
        ├── slot1.json
        ├── slot2.json
        └── slot3.json
```

---

## 📋 cartridge.json — Metadata File

Every cartridge must have a `cartridge.json` file. This is the manifest that tells the OS everything it needs to know about the app.

```json
{
  "id": "calculator",
  "name": "Calculator",
  "version": "1.0.0",
  "description": "A retro pixel-style calculator app",
  "author": "GameBoy WebOS Team",
  "category": "tools",
  "icon": "icon.png",
  "label": "label.png",
  "entryPoint": "index.js",
  "windowSize": {
    "width": 240,
    "height": 280
  },
  "resizable": false,
  "singleInstance": true,
  "saveSlots": 1,
  "sounds": {
    "launch": "cartridge_insert",
    "close": "cartridge_remove"
  },
  "permissions": [],
  "tags": ["calculator", "math", "tools"]
}
```

### Field Reference

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | ✅ | Unique app identifier (lowercase, no spaces) |
| `name` | string | ✅ | Display name shown on cartridge label |
| `version` | string | ✅ | Semantic version (e.g. 1.0.0) |
| `description` | string | ✅ | Short description shown in app info |
| `author` | string | ✅ | Creator name |
| `category` | string | ✅ | One of: `system`, `tools`, `games`, `media`, `custom` |
| `icon` | string | ✅ | Path to 16x16 pixel icon |
| `label` | string | ❌ | Path to 48x64 cartridge label art |
| `entryPoint` | string | ✅ | Main JS file to load |
| `windowSize` | object | ✅ | Default width & height of app window |
| `resizable` | boolean | ❌ | Whether window can be resized (default: false) |
| `singleInstance` | boolean | ❌ | Only allow one instance at a time (default: true) |
| `saveSlots` | number | ❌ | Number of save slots (0–3, default: 0) |
| `sounds` | object | ❌ | Custom sound overrides for launch/close |
| `permissions` | array | ❌ | Required permissions (e.g. `filesystem`, `network`) |
| `tags` | array | ❌ | Searchable tags |

---

## 🗂️ App Categories

| Category | Icon | Description |
|---|---|---|
| `system` | ⚙️ | Core OS apps (Settings, File Manager) |
| `tools` | 🔧 | Utility apps (Calculator, Text Editor, Terminal) |
| `games` | 🕹️ | Games (Snake, Tetris, etc.) |
| `media` | 🎵 | Media apps (Music Player, Paint) |
| `custom` | 📦 | User-installed custom cartridges |

---

## 🚀 Cartridge Launch Lifecycle

When a user selects and launches a cartridge, the OS follows this sequence:

```
1. USER SELECTS CARTRIDGE
        ↓
2. PERMISSION CHECK
   (Does app need filesystem / network access?)
        ↓
3. SINGLE INSTANCE CHECK
   (Is it already running? If yes → focus existing window)
        ↓
4. LOAD SAVE STATE (if saveSlots > 0)
   (Load last used save slot data)
        ↓
5. PLAY LAUNCH SOUND
   (cartridge_insert blip)
        ↓
6. RUN BOOT ANIMATION
   (Cartridge insert animation + screen flash)
        ↓
7. MOUNT APP COMPONENT
   (Render App.jsx inside a Pixel Window)
        ↓
8. APP IS RUNNING ✅
```

---

## 🪟 Cartridge Window Behavior

Each cartridge runs inside a **Pixel Window**. The window inherits size from `cartridge.json → windowSize` but can be overridden.

### Window Title Bar
```
┌─────────────────────────────────┐
│ [icon] APP NAME        [_] [X]  │
└─────────────────────────────────┘
```
- Icon: 8x8 scaled pixel icon
- Title: App name in `Press Start 2P` 8px font
- `[_]` : Minimize button
- `[X]` : Close button (triggers save prompt if unsaved data)

### Close Behavior
```
USER CLICKS [X]
      ↓
Has unsaved data?
  YES → Show "SAVE BEFORE QUIT?" dialog (Yes / No / Cancel)
  NO  → Close immediately
      ↓
Play close sound (cartridge_remove)
      ↓
Unmount app component
      ↓
Return focus to cartridge shelf
```

---

## 💾 Save State Integration

Apps with `saveSlots > 0` get access to the Save State API.

### Save Slot UI
```
┌─────────────────────────────────┐
│ 💾 SAVE STATE                   │
├──────────┬──────────┬───────────┤
│  SLOT 1  │  SLOT 2  │  SLOT 3   │
│ [thumb]  │ [thumb]  │  EMPTY    │
│ 12/03/26 │ 10/03/26 │    ---    │
└──────────┴──────────┴───────────┘
```

### Save API (available to all apps)

```javascript
// Save current state to a slot (1, 2, or 3)
GameBoyOS.saves.save(slotNumber, stateObject);

// Load state from a slot
const state = GameBoyOS.saves.load(slotNumber);

// Check if a slot has data
const hasData = GameBoyOS.saves.exists(slotNumber);

// Delete a save slot
GameBoyOS.saves.delete(slotNumber);

// Get metadata for a slot (timestamp, thumbnail)
const meta = GameBoyOS.saves.getMeta(slotNumber);
```

---

## 🎨 Cartridge Label Design Guide

The cartridge label (`label.png`) is displayed on the cartridge card in the shelf. Follow these rules:

| Property | Value |
|---|---|
| Size | 48 × 64 px |
| Format | PNG with transparency |
| Style | Pixel art, max 16 colors |
| Required elements | App name, icon/illustration |
| Font | Press Start 2P or pixel bitmap font |
| Color | Must work on all shell color backgrounds |

### Label Layout Reference
```
┌──────────┐
│ ╔══════╗ │  ← Top band (app category color)
│ ║ ICON ║ │  ← 16x16 pixel icon centered
│ ╚══════╝ │
│          │  ← Illustration area (pixel art)
│  ~~~~~~  │
│          │
│ APP NAME │  ← App name in 6px font
└──────────┘
```

---

## 📦 Built-in Cartridges

These cartridges come pre-installed with GameBoy WebOS:

| Cartridge | ID | Category | Save Slots |
|---|---|---|---|
| ⚙️ Settings | `settings` | system | 0 |
| 📁 File Manager | `filemanager` | system | 0 |
| 💬 Terminal | `terminal` | tools | 1 |
| 📝 Text Editor | `texteditor` | tools | 3 |
| 🖩 Calculator | `calculator` | tools | 0 |
| 🎨 Paint | `paint` | media | 3 |
| 🐍 Snake | `snake` | games | 1 |

---

## 🧩 Custom Cartridge Installation

Users can install custom cartridges in two ways:

### Method 1 — Drag & Drop
1. Package your app as a `.gbc` file (zipped cartridge folder)
2. Drag and drop the `.gbc` file onto the OS screen
3. OS validates `cartridge.json` and installs the app
4. New cartridge appears in the shelf under `custom` category

### Method 2 — Terminal Install
```bash
# Inside the GameBoy WebOS Terminal app
install cartridge ./my-app.gbc

# List installed cartridges
list cartridges

# Remove a cartridge
remove cartridge my-app
```

### `.gbc` File Format
A `.gbc` file is simply a **renamed `.zip`** containing the full cartridge folder:
```
my-app.gbc (zip)
└── my-app/
    ├── cartridge.json
    ├── index.js
    ├── App.jsx
    └── icon.png
```

---

## 🔐 Permissions System

Some apps may request special permissions. Users are prompted to approve on first launch.

| Permission | Description |
|---|---|
| `filesystem` | Read/write files in the virtual filesystem |
| `network` | Make external HTTP requests |
| `clipboard` | Access system clipboard |
| `notifications` | Send system notifications |
| `audio` | Play custom audio (beyond default chiptune) |
| `fullscreen` | Request fullscreen mode |

### Permission Prompt UI
```
┌──────────────────────────────────┐
│ ⚠️  PERMISSION REQUEST           │
│                                  │
│ "My App" wants access to:        │
│  • filesystem                    │
│  • network                       │
│                                  │
│  [ALLOW]            [DENY]       │
└──────────────────────────────────┘
```

---

## 🛠️ Cartridge Development Quickstart

```javascript
// App.jsx — Minimal cartridge template

import { useState } from 'react';
import { useCartridge } from '@gameboyos/core';

export default function MyApp() {
  const { save, load, close } = useCartridge();
  const [count, setCount] = useState(() => load(1)?.count || 0);

  const handleSave = () => {
    save(1, { count });
  };

  return (
    <div className="pixel-window-content">
      <p>Count: {count}</p>
      <button className="pixel-btn" onClick={() => setCount(c => c + 1)}>
        A BUTTON
      </button>
      <button className="pixel-btn" onClick={handleSave}>
        SAVE
      </button>
      <button className="pixel-btn" onClick={close}>
        CLOSE
      </button>
    </div>
  );
}
```

---

## 📚 Cartridge API Reference

```javascript
// Available via useCartridge() hook or GameBoyOS global

GameBoyOS.cartridge.launch(id)         // Launch a cartridge by ID
GameBoyOS.cartridge.close(id)          // Close a running cartridge
GameBoyOS.cartridge.focus(id)          // Bring cartridge window to front
GameBoyOS.cartridge.isRunning(id)      // Check if cartridge is running
GameBoyOS.cartridge.getAll()           // Get list of all installed cartridges
GameBoyOS.cartridge.getRunning()       // Get list of currently running apps
GameBoyOS.cartridge.install(file)      // Install a .gbc file
GameBoyOS.cartridge.uninstall(id)      // Remove an installed cartridge
```

---

*Last updated: 2026 — GameBoy WebOS Cartridge System v1.0*
