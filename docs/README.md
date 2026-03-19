# 🎮 GameBoy WebOS

> A retro-styled, fully interactive Web Operating System inspired by the classic Game Boy handheld console.

---

## 📖 Overview

**GameBoy WebOS** is a browser-based operating system that mimics the look, feel, and interaction style of a classic Game Boy handheld console. Every element — from the boot screen to app windows — is designed with an 8-bit, pixelated aesthetic. Apps are represented as cartridges, navigation is D-pad driven, and sounds are pure chiptune.

This project is built entirely with web technologies and runs in any modern browser — no installation required.

---

## 🎯 Goals

- Build a fully functional WebOS with a unique Game Boy aesthetic
- Make it deeply customizable (shell color, screen palette, button layout)
- Keep it lightweight and browser-native
- Make it fun and nostalgic while being genuinely usable

---

## ✨ Features

| Feature | Description |
|---|---|
| 🕹️ Cartridge App Launcher | Apps displayed as game cartridges on a shelf |
| 🖼️ Pixel UI Windows | All windows are pixelated, 8-bit styled |
| 🎮 D-Pad Navigation | Keyboard arrow keys + on-screen D-pad support |
| 🔋 Retro Status Bar | Battery, time, and status in pixel HUD style |
| 🎵 Chiptune Sound Engine | Blip/boop sounds on all interactions |
| 💾 Save States | Session saving like classic game save slots |
| 📺 Boot Animation | Classic "GAME BOY" startup screen animation |
| 🎨 Shell Customization | Multiple shell colors and screen palettes |

---

## 🎨 Customization

### Shell Colors
- Classic Grey
- Atomic Purple
- Pikachu Yellow
- Midnight Black

### Screen Palettes
- 🟢 Green Monochrome (Original DMG)
- ⬜ LCD White (Game Boy Pocket)
- 🔵 Backlit Blue (GBC inspired)
- 🔴 Custom RGB (fully user-defined)

### Other Options
- Button layout styles (Classic / Modern / Compact)
- Custom cartridge labels for each app
- Sound on/off toggle
- Screen scanline effect toggle

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | HTML5 + CSS3 + Vanilla JS / React |
| Styling | CSS Variables + Pixel Fonts (Press Start 2P) |
| Sound | Web Audio API (Chiptune synthesis) |
| State Management | LocalStorage / IndexedDB (Save States) |
| Build Tool | Vite |

---

## 📁 Project Structure

```
gameboyos/
├── public/
│   └── assets/          # Pixel icons, cartridge art, fonts
├── src/
│   ├── boot/            # Boot animation & startup logic
│   ├── shell/           # Main OS shell (taskbar, desktop)
│   ├── apps/            # Individual app cartridges
│   ├── sound/           # Chiptune sound engine
│   ├── themes/          # Shell colors & screen palettes
│   └── core/            # State management, save slots
├── README.md
├── FEATURES.md
├── DESIGN_SYSTEM.md
└── package.json
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/yourusername/gameboyos.git

# Navigate to the project
cd gameboyos

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open `http://localhost:5173` in your browser and enjoy! 🎮

---

## 🗺️ Roadmap

- [x] Project planning & documentation
- [ ] Boot animation screen
- [ ] Shell layout & D-pad navigation
- [ ] Cartridge app launcher
- [ ] Chiptune sound engine
- [ ] First built-in apps (File Manager, Text Editor, Settings)
- [ ] Theme customization panel
- [ ] Save states system
- [ ] Mobile touch support

---

## 🙌 Contributing

Contributions are welcome! Feel free to open issues or pull requests.

---

## 📄 License

MIT License © 2026 — Made with ❤️ and nostalgia.
