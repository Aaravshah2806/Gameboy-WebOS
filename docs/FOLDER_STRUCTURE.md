# 📁 GameBoy WebOS — Folder Structure

> A complete guide to the project directory layout, file naming conventions, and organization rules.

---

## 🗂️ Root Structure

```
gameboyos/
├── public/                  # Static assets served as-is
├── src/                     # All source code
├── docs/                    # Project documentation (.md files)
├── tests/                   # Unit & integration tests
├── scripts/                 # Build & utility scripts
├── .env                     # Environment variables
├── .gitignore               # Git ignore rules
├── index.html               # App entry HTML
├── package.json             # Dependencies & scripts
├── vite.config.js           # Vite build config
├── README.md                # Project overview
└── LICENSE                  # License file
```

---

## 📂 /public — Static Assets

```
public/
├── fonts/
│   ├── PressStart2P.woff2   # Primary pixel font
│   └── VT323.woff2          # Secondary terminal font
├── favicon.ico              # OS favicon (pixel Game Boy icon)
├── manifest.json            # PWA manifest
└── robots.txt               # SEO robots file
```

> ⚠️ Do NOT put app icons or cartridge art here. Those live inside each app's folder under `src/apps/`.

---

## 📂 /src — Source Code

```
src/
├── main.jsx                 # App root — mounts React tree
├── index.css                # Global base styles & CSS variables
│
├── boot/                    # Boot sequence
├── shell/                   # OS shell (main layout)
├── apps/                    # All cartridge apps
├── core/                    # Core OS logic & APIs
├── sound/                   # Chiptune sound engine
├── themes/                  # Theme & palette definitions
├── components/              # Shared reusable UI components
├── hooks/                   # Shared custom React hooks
├── utils/                   # Utility/helper functions
└── constants/               # App-wide constants
```

---

## 📂 /src/boot — Boot Sequence

```
src/boot/
├── BootScreen.jsx           # Boot animation component
├── BootScreen.css           # Boot screen styles
├── bootSequence.js          # Step-by-step boot timing logic
└── bootSounds.js            # Boot jingle definitions
```

**Responsibilities:**
- Display the "GAME BOY" style startup animation
- Play the boot chiptune jingle
- Transition from boot screen to OS shell
- Handle first-run setup if needed

---

## 📂 /src/shell — OS Shell

```
src/shell/
├── Shell.jsx                # Main shell layout component
├── Shell.css                # Shell layout styles
│
├── statusbar/
│   ├── StatusBar.jsx        # Top status bar component
│   ├── StatusBar.css
│   ├── BatteryIcon.jsx      # Pixel battery indicator
│   ├── WifiIcon.jsx         # Pixel WiFi signal bars
│   └── Clock.jsx            # Pixel clock display
│
├── screen/
│   ├── Screen.jsx           # Main screen/content area
│   ├── Screen.css
│   └── Wallpaper.jsx        # Screen background/wallpaper
│
├── shelf/
│   ├── CartridgeShelf.jsx   # Horizontal app launcher shelf
│   ├── CartridgeShelf.css
│   ├── CartridgeCard.jsx    # Individual cartridge card
│   └── CartridgeCard.css
│
├── controls/
│   ├── Controls.jsx         # D-pad + buttons layout
│   ├── Controls.css
│   ├── DPad.jsx             # D-pad component
│   ├── DPad.css
│   ├── ActionButtons.jsx    # A, B, Start, Select buttons
│   └── ActionButtons.css
│
└── windows/
    ├── WindowManager.jsx    # Manages all open windows
    ├── WindowManager.css
    ├── PixelWindow.jsx      # Individual app window frame
    ├── PixelWindow.css
    └── WindowTitleBar.jsx   # Window title bar with controls
```

---

## 📂 /src/apps — Cartridge Apps

```
src/apps/
│
├── _template/               # ⬅ Copy this to create a new app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   └── icon.png
│
├── settings/                # ⚙️ Settings app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   ├── label.png
│   └── panels/
│       ├── ThemePanel.jsx
│       ├── SoundPanel.jsx
│       ├── DisplayPanel.jsx
│       └── ShortcutsPanel.jsx
│
├── filemanager/             # 📁 File Manager app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   └── label.png
│
├── terminal/                # 💬 Terminal app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   ├── label.png
│   └── commands/            # Individual terminal commands
│       ├── help.js
│       ├── list.js
│       ├── install.js
│       └── clear.js
│
├── texteditor/              # 📝 Text Editor app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   └── label.png
│
├── calculator/              # 🖩 Calculator app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   └── label.png
│
├── paint/                   # 🎨 Paint app
│   ├── cartridge.json
│   ├── index.js
│   ├── App.jsx
│   ├── styles.css
│   ├── icon.png
│   └── label.png
│
└── snake/                   # 🐍 Snake game
    ├── cartridge.json
    ├── index.js
    ├── App.jsx
    ├── styles.css
    ├── icon.png
    └── label.png
```

---

## 📂 /src/core — Core OS Logic

```
src/core/
├── index.js                 # Core API exports
│
├── cartridge/
│   ├── CartridgeRegistry.js # Discovers & registers all apps
│   ├── CartridgeLoader.js   # Loads & launches cartridges
│   └── CartridgeAPI.js      # Public cartridge API
│
├── saves/
│   ├── SaveManager.js       # Read/write save slot data
│   ├── SaveAPI.js           # Public save state API
│   └── SaveMigration.js     # Handle save format upgrades
│
├── filesystem/
│   ├── VirtualFS.js         # In-browser virtual filesystem
│   ├── FSDriver.js          # IndexedDB persistence driver
│   └── FSAPI.js             # Public filesystem API
│
├── permissions/
│   ├── PermissionManager.js # Handle permission requests
│   └── PermissionPrompt.jsx # Permission dialog UI
│
├── notifications/
│   ├── NotificationManager.js
│   └── NotificationBar.jsx
│
└── events/
    ├── EventBus.js          # Global OS event bus
    └── KeyboardManager.js   # Global keyboard input handler
```

---

## 📂 /src/sound — Chiptune Sound Engine

```
src/sound/
├── SoundEngine.js           # Core Web Audio API engine
├── SoundAPI.js              # Public sound API
├── chiptune/
│   ├── tones.js             # Basic tone generators (square, triangle)
│   ├── sequences.js         # Multi-note sequences (jingles)
│   └── effects.js           # Sound effect definitions
└── presets/
    ├── boot.js              # Boot jingle preset
    ├── ui.js                # UI sound effects preset
    └── notifications.js     # Notification sounds preset
```

---

## 📂 /src/themes — Themes & Palettes

```
src/themes/
├── ThemeManager.js          # Apply & switch themes at runtime
├── defaultTheme.js          # Default DMG Green theme
├── palettes/
│   ├── dmg-green.js         # Original Game Boy green
│   ├── pocket-white.js      # Game Boy Pocket white
│   ├── gbc-blue.js          # GBC inspired blue
│   └── custom.js            # User-defined custom palette
└── shells/
    ├── classic-grey.js      # Classic grey shell
    ├── atomic-purple.js     # Atomic purple shell
    ├── pikachu-yellow.js    # Pikachu yellow shell
    └── midnight-black.js    # Midnight black shell
```

---

## 📂 /src/components — Shared UI Components

```
src/components/
├── PixelButton/
│   ├── PixelButton.jsx
│   └── PixelButton.css
├── PixelInput/
│   ├── PixelInput.jsx
│   └── PixelInput.css
├── PixelSelect/
│   ├── PixelSelect.jsx
│   └── PixelSelect.css
├── PixelDialog/
│   ├── PixelDialog.jsx
│   └── PixelDialog.css
├── PixelScrollbar/
│   ├── PixelScrollbar.jsx
│   └── PixelScrollbar.css
├── PixelProgressBar/
│   ├── PixelProgressBar.jsx
│   └── PixelProgressBar.css
└── PixelTooltip/
    ├── PixelTooltip.jsx
    └── PixelTooltip.css
```

---

## 📂 /src/hooks — Custom React Hooks

```
src/hooks/
├── useCartridge.js          # Access cartridge API inside apps
├── useSave.js               # Access save state API
├── useSound.js              # Play sounds from any component
├── useTheme.js              # Read & update current theme
├── useKeyboard.js           # Listen for keyboard/D-pad input
├── useNotification.js       # Send OS notifications
└── useFileSystem.js         # Access virtual filesystem
```

---

## 📂 /src/utils — Utility Functions

```
src/utils/
├── pixelMath.js             # Pixel grid snapping helpers
├── colorUtils.js            # Color manipulation & palette tools
├── storage.js               # LocalStorage / IndexedDB wrappers
├── formatters.js            # Date, time, file size formatters
└── validators.js            # Cartridge.json validation helpers
```

---

## 📂 /src/constants — App-Wide Constants

```
src/constants/
├── keyCodes.js              # Keyboard key mappings
├── categories.js            # App category definitions
├── windowSizes.js           # Default window size presets
├── soundNames.js            # Sound effect name constants
└── osConfig.js              # Global OS configuration defaults
```

---

## 📂 /docs — Documentation

```
docs/
├── README.md                # Project overview
├── FEATURES.md              # Full feature list
├── DESIGN_SYSTEM.md         # UI & design system guide
├── CARTRIDGE_SYSTEM.md      # Cartridge system docs
├── FOLDER_STRUCTURE.md      # This file
├── SOUND_ENGINE.md          # Sound engine docs (coming soon)
└── ROADMAP.md               # Development roadmap (coming soon)
```

---

## 📂 /tests — Tests

```
tests/
├── unit/
│   ├── core/
│   │   ├── CartridgeLoader.test.js
│   │   └── SaveManager.test.js
│   ├── sound/
│   │   └── SoundEngine.test.js
│   └── utils/
│       └── colorUtils.test.js
└── integration/
    ├── boot.test.js
    ├── cartridgeLaunch.test.js
    └── saveState.test.js
```

---

## 📐 File Naming Conventions

| Type | Convention | Example |
|---|---|---|
| React Components | PascalCase | `PixelButton.jsx` |
| JS Modules | camelCase | `soundEngine.js` |
| CSS Files | Same as component | `PixelButton.css` |
| Constants | camelCase | `keyCodes.js` |
| Test Files | Same name + `.test` | `SaveManager.test.js` |
| App Folders | lowercase, no spaces | `filemanager/` |
| Cartridge Labels | lowercase | `label.png`, `icon.png` |
| Docs | UPPER_SNAKE_CASE | `DESIGN_SYSTEM.md` |

---

## 📏 Rules & Guidelines

1. **One component per file** — never put two components in the same file
2. **Co-locate styles** — keep `.css` next to its `.jsx` file
3. **No deep nesting** — max 4 levels deep inside `src/`
4. **App self-containment** — apps must not import from other apps
5. **Core API only** — apps communicate with OS only via `core/` APIs and hooks
6. **Template first** — always copy `src/apps/_template/` when making a new app
7. **Docs stay in /docs** — never put `.md` files inside `src/`

---

*Last updated: 2026 — GameBoy WebOS Folder Structure v1.0*
