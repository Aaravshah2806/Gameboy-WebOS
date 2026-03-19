# 🎨 GameBoy WebOS — UI & Design System

> A complete guide to the visual language, components, and design rules of GameBoy WebOS.

---

## 🧭 Design Philosophy

GameBoy WebOS is built on **three core design principles**:

1. **Pixel Perfect** — Every element should feel like it belongs on a 160x144 screen, even when scaled up.
2. **Tactile & Physical** — The UI should feel like real hardware. Buttons should look pressable, screens should look lit.
3. **Nostalgic but Functional** — It looks retro, but it works like a modern OS.

---

## 🔤 Typography

### Primary Font
```
Font: "Press Start 2P"
Source: Google Fonts
Use: All UI text, labels, titles, system messages
```

### Secondary Font
```
Font: "VT323"
Source: Google Fonts
Use: Terminal windows, file content, code blocks
```

### Font Scale (Pixel Units)
| Name | Size | Use |
|---|---|---|
| xs | 6px | Status bar labels |
| sm | 8px | Button labels, captions |
| base | 10px | Body text, app content |
| md | 12px | Section headers |
| lg | 16px | Window titles |
| xl | 24px | Boot screen title |
| 2xl | 32px | Splash / Hero text |

> ⚠️ Always use **pixel-perfect sizes** (multiples of 2). Avoid odd sizes like 11px or 13px.

---

## 🎨 Color System

### Screen Palettes

#### 🟢 DMG Green (Default — Original Game Boy)
```css
--screen-bg:       #9BBC0F;
--screen-dark:     #0F380F;
--screen-mid:      #306230;
--screen-light:    #8BAC0F;
--screen-off:      #C4CFA1;
```

#### ⬜ Pocket White (Game Boy Pocket)
```css
--screen-bg:       #E8E8E8;
--screen-dark:     #1A1A1A;
--screen-mid:      #888888;
--screen-light:    #C0C0C0;
--screen-off:      #F5F5F5;
```

#### 🔵 GBC Blue (Game Boy Color inspired)
```css
--screen-bg:       #0D1B2A;
--screen-dark:     #000000;
--screen-mid:      #1B4F72;
--screen-light:    #2E86C1;
--screen-off:      #AED6F1;
```

#### 🔴 Custom RGB
```css
--screen-bg:       var(--user-bg);
--screen-dark:     var(--user-dark);
--screen-mid:      var(--user-mid);
--screen-light:    var(--user-light);
--screen-off:      var(--user-off);
```

---

### Shell Colors

| Name | Hex | Description |
|---|---|---|
| Classic Grey | `#A8A8A8` | Original DMG shell |
| Atomic Purple | `#7B4FA6` | GBC Atomic Purple |
| Pikachu Yellow | `#F5C542` | Limited edition yellow |
| Midnight Black | `#1A1A1A` | Sleek dark shell |
| Berry Pink | `#E05C8A` | GBC Berry variant |

---

## 📐 Layout & Grid

### Main Shell Layout
```
┌─────────────────────────────┐
│        STATUS BAR           │  ← 16px height
├─────────────────────────────┤
│                             │
│        SCREEN AREA          │  ← Main content (flexible)
│                             │
├─────────────────────────────┤
│      CARTRIDGE SHELF        │  ← 80px height (app launcher)
├──────────────┬──────────────┤
│   D-PAD      │  A / B BTN   │  ← 120px height
│              │  START/SEL   │
└──────────────┴──────────────┘
```

### Screen Resolution Reference
| Mode | Resolution | Scale |
|---|---|---|
| Native GB | 160 × 144 px | 1x |
| Standard | 480 × 432 px | 3x |
| HD | 800 × 720 px | 5x |
| Full Window | 100vw × 100vh | Fluid |

---

## 🧱 Core UI Components

### 1. Pixel Window
A standard app window styled as a Game Boy screen overlay.
```
┌──────────────────────┐
│ ▶ WINDOW TITLE       │  ← Title bar (8px font, dark bg)
├──────────────────────┤
│                      │
│   Window Content     │  ← Scrollable content area
│                      │
├──────────────────────┤
│  [OK]       [CLOSE]  │  ← Pixel button row
└──────────────────────┘
```
- Border: 2px solid `--screen-dark`
- Corner style: **sharp (no border-radius)** — pixel perfect
- Shadow: 4px offset block shadow in `--screen-dark`

---

### 2. Cartridge Card
Represents an app in the launcher shelf.
```
┌──────────┐
│  ╔════╗  │
│  ║ 🎮 ║  │  ← App icon (16x16 pixel art)
│  ╚════╝  │
│  APP NAME │  ← 6px font label
└──────────┘
```
- Size: 48 × 64px (portrait cartridge shape)
- Hover: 2px lift + glow effect in `--screen-light`
- Selected: Invert colors (dark bg, light text)

---

### 3. D-Pad Control
```
       ┌───┐
       │ ▲ │
   ┌───┼───┼───┐
   │ ◄ │   │ ► │
   └───┼───┼───┘
       │ ▼ │
       └───┘
```
- Each button: 24 × 24px
- Active state: inset shadow (pressed look)
- Cross center: 8 × 8px non-interactive

---

### 4. Pixel Button
Used for OK, Cancel, Close, and action buttons.
```css
.pixel-btn {
  font-family: 'Press Start 2P', monospace;
  font-size: 8px;
  padding: 6px 12px;
  background: var(--screen-light);
  color: var(--screen-dark);
  border: 2px solid var(--screen-dark);
  box-shadow: 3px 3px 0px var(--screen-dark);
  cursor: pointer;
  border-radius: 0; /* Always sharp corners */
}

.pixel-btn:active {
  box-shadow: 1px 1px 0px var(--screen-dark);
  transform: translate(2px, 2px);
}
```

---

### 5. Status Bar
Top bar showing system info.
```
┌─────────────────────────────────────┐
│ 🎮 GameBoyOS   📶 ●●●   🔋 ████░  │
└─────────────────────────────────────┘
```
- Height: 16px
- Font: 6px `Press Start 2P`
- Background: `--screen-dark`
- Text: `--screen-light`

---

### 6. Boot Screen
Startup animation inspired by the classic Game Boy intro.
```
  [Blank screen]
       ↓
  [Nintendo-style logo slides down]  →  replaced with your OS name
       ↓
  [Chiptune "ding" plays]
       ↓
  [Screen flashes white]
       ↓
  [OS Shell loads]
```

---

## 🎞️ Animation System

| Animation | Style | Duration |
|---|---|---|
| Window open | Pixel expand from center | 150ms |
| Window close | Pixel collapse to center | 120ms |
| App launch | Screen flash white → fade in | 200ms |
| Button press | Transform + shadow shrink | 80ms |
| Boot sequence | Staged, timed steps | 2500ms total |
| Cartridge hover | Translate Y -2px | 100ms |
| Screen off | Scanline collapse (vertical) | 300ms |

> All animations use `steps()` easing for a frame-by-frame pixel feel, not `ease` or `linear`.

```css
/* Example pixel animation easing */
animation: slide-in 200ms steps(8) forwards;
```

---

## 🔊 Sound Design

| Event | Sound | Description |
|---|---|---|
| Boot | Startup jingle | 3-note chiptune melody |
| App open | Cartridge insert blip | Short rising tone |
| App close | Pop | Short falling tone |
| Button click | Blip | Single square wave pulse |
| Error | Buzzer | Low descending tone |
| Notification | Ding | High ping |
| Save | 2-note confirm | Classic save sound |

All sounds generated via **Web Audio API** — no audio files needed.

---

## ♿ Accessibility

- All interactive elements must be keyboard navigable
- Focus states use a pixel-art dashed outline (no default browser outline)
- Minimum contrast ratio: 4.5:1 between text and background
- D-pad keyboard mapping: `Arrow Keys` for navigation, `Z` for A button, `X` for B button, `Enter` for Start

---

## 📦 Design Tokens (CSS Variables)

```css
:root {
  /* Typography */
  --font-primary: 'Press Start 2P', monospace;
  --font-secondary: 'VT323', monospace;

  /* Spacing (pixel grid) */
  --space-1: 2px;
  --space-2: 4px;
  --space-3: 8px;
  --space-4: 16px;
  --space-5: 32px;

  /* Border */
  --border-width: 2px;
  --border-color: var(--screen-dark);

  /* Shadow */
  --shadow-btn: 3px 3px 0px var(--screen-dark);
  --shadow-window: 6px 6px 0px var(--screen-dark);

  /* Transitions */
  --transition-fast: 80ms steps(4);
  --transition-base: 150ms steps(8);
  --transition-slow: 300ms steps(12);
}
```

---

*Last updated: 2026 — GameBoy WebOS Design System v1.0*
