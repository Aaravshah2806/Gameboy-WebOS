# 🎵 GameBoy WebOS — Sound Engine

> A complete guide to the chiptune sound engine powering all audio in GameBoy WebOS.

---

## 📖 Overview

The GameBoy WebOS Sound Engine is a **pure Web Audio API** based chiptune synthesizer. It generates all sounds programmatically — no audio files, no external libraries. Every blip, boop, jingle, and buzzer is synthesized in real-time, just like original Game Boy hardware.

---

## 🧠 How It Works

```
USER ACTION
    ↓
SoundAPI.play("button_click")
    ↓
SoundEngine looks up effect in presets
    ↓
Creates OscillatorNode + GainNode
    ↓
Applies frequency, waveform, envelope
    ↓
Connects to AudioContext destination
    ↓
Sound plays & nodes auto-cleanup ✅
```

---

## 🎛️ Waveform Types

The engine supports 4 waveform types, matching classic Game Boy audio channels:

| Waveform | Type | Sound Character | GB Channel |
|---|---|---|---|
| Square | `square` | Bright, buzzy, classic 8-bit | Channel 1 & 2 |
| Triangle | `triangle` | Soft, mellow, bass-like | Channel 3 |
| Sawtooth | `sawtooth` | Harsh, aggressive, sharp | Custom |
| Noise | `custom` | Static, percussion, effects | Channel 4 |

---

## 📦 Sound Effect Presets

### UI Sounds (`src/sound/presets/ui.js`)

| Name | Waveform | Frequency | Duration | Description |
|---|---|---|---|---|
| `button_click` | square | 880 Hz | 80ms | Standard button press |
| `button_back` | square | 440 Hz | 80ms | Back / cancel action |
| `app_open` | square | 523 → 784 Hz | 150ms | Rising tone — app launch |
| `app_close` | square | 784 → 523 Hz | 120ms | Falling tone — app close |
| `cartridge_insert` | triangle | 262 → 523 Hz | 200ms | Cartridge launch blip |
| `cartridge_remove` | triangle | 523 → 262 Hz | 150ms | Cartridge close blip |
| `window_open` | square | 659 Hz | 100ms | Window appear |
| `window_close` | square | 330 Hz | 100ms | Window disappear |
| `minimize` | triangle | 440 Hz | 80ms | Window minimize |
| `error` | square | 196 → 130 Hz | 300ms | Error buzzer |
| `warning` | square | 330 Hz | 200ms | Warning tone |
| `success` | square | 523 → 659 Hz | 200ms | Success chime |

### Notification Sounds (`src/sound/presets/notifications.js`)

| Name | Waveform | Description |
|---|---|---|
| `notify_default` | square | Standard notification ding |
| `notify_urgent` | square | Double beep for urgent alerts |
| `notify_system` | triangle | Soft system message tone |

### Boot Sounds (`src/sound/presets/boot.js`)

| Name | Description |
|---|---|
| `boot_jingle` | 3-note ascending melody (C → E → G) |
| `boot_complete` | Short 2-note confirmation |
| `shutdown_jingle` | 3-note descending melody (G → E → C) |

### Save Sounds

| Name | Description |
|---|---|
| `save_confirm` | Classic 2-note save sound |
| `save_load` | Soft rising tone on load |
| `save_delete` | Short low buzzer |

---

## 🔊 Sound API

All sounds are played via the public `SoundAPI`. Apps access it via the `useSound()` hook.

### Basic Usage

```javascript
import { useSound } from '@gameboyos/hooks';

function MyApp() {
  const { play, stop, setVolume, mute, unmute } = useSound();

  return (
    <button onClick={() => play('button_click')}>
      Click Me
    </button>
  );
}
```

### Full API Reference

```javascript
// Play a named sound effect
SoundAPI.play(soundName);

// Play with options
SoundAPI.play(soundName, {
  volume: 0.8,        // 0.0 to 1.0 (default: 1.0)
  pitch: 1.2,         // Pitch multiplier (default: 1.0)
  delay: 100,         // Delay before playing in ms (default: 0)
});

// Stop all currently playing sounds
SoundAPI.stopAll();

// Set global volume (0.0 to 1.0)
SoundAPI.setVolume(0.5);

// Get current global volume
SoundAPI.getVolume();

// Mute / unmute all sound
SoundAPI.mute();
SoundAPI.unmute();

// Check if sound is muted
SoundAPI.isMuted();

// Play a custom one-off tone
SoundAPI.playTone({
  frequency: 440,       // Hz
  waveform: 'square',   // square | triangle | sawtooth
  duration: 200,        // ms
  volume: 1.0,
  fadeIn: 10,           // ms
  fadeOut: 50,          // ms
});

// Play a sequence of tones (melody)
SoundAPI.playSequence([
  { frequency: 523, duration: 100 },   // C5
  { frequency: 659, duration: 100 },   // E5
  { frequency: 784, duration: 200 },   // G5
]);
```

---

## 🎼 Custom Sound Definition

You can define custom sounds as preset objects:

```javascript
// src/sound/chiptune/effects.js

export const myCustomSound = {
  name: 'my_sound',
  waveform: 'square',
  envelope: {
    attack: 5,       // ms — time to reach full volume
    decay: 20,       // ms — time to drop to sustain level
    sustain: 0.7,    // 0.0–1.0 — volume during sustain
    release: 50,     // ms — time to fade out after note ends
  },
  notes: [
    { frequency: 440, duration: 100 },
    { frequency: 554, duration: 100 },
    { frequency: 659, duration: 200 },
  ],
};
```

### ADSR Envelope Explained

```
Volume
  1.0 |    ╱╲
      |   ╱  ╲_______
  0.7 |  ╱           ╲
      | ╱              ╲
  0.0 |╱________________╲____
       A    D    S    S    R
      Attack Decay Sustain Release
```

- **Attack** — how fast sound ramps up from silence
- **Decay** — how fast it drops to sustain level
- **Sustain** — volume held while note is active
- **Release** — how fast it fades out when note ends

---

## 🔧 SoundEngine Internals

```javascript
// src/sound/SoundEngine.js (simplified)

class SoundEngine {
  constructor() {
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.connect(this.ctx.destination);
    this.volume = 1.0;
    this.muted = false;
  }

  playTone({ frequency, waveform, duration, volume, fadeIn, fadeOut }) {
    const oscillator = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, this.ctx.currentTime);

    // Fade in
    gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + fadeIn / 1000);

    // Fade out
    gainNode.gain.setValueAtTime(volume, this.ctx.currentTime + (duration - fadeOut) / 1000);
    gainNode.gain.linearRampToValueAtTime(0, this.ctx.currentTime + duration / 1000);

    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);

    oscillator.start(this.ctx.currentTime);
    oscillator.stop(this.ctx.currentTime + duration / 1000);

    // Auto cleanup
    oscillator.onended = () => {
      oscillator.disconnect();
      gainNode.disconnect();
    };
  }
}

export default new SoundEngine();
```

---

## ⚙️ Sound Settings

Users can configure sound in the **Settings → Sound** panel:

| Setting | Type | Default | Description |
|---|---|---|---|
| Master Volume | Slider (0–100) | 80 | Overall sound volume |
| UI Sounds | Toggle | ON | Button clicks, window sounds |
| Boot Jingle | Toggle | ON | Startup sound |
| Notifications | Toggle | ON | Notification pings |
| App Sounds | Toggle | ON | Per-app custom sounds |
| Background Music | Toggle | OFF | Ambient chiptune loop |

---

## 🧩 Adding Sound to a Cartridge App

```javascript
// Inside any cartridge app component

import { useSound } from '@gameboyos/hooks';

export default function MyApp() {
  const { play } = useSound();

  const handleAction = () => {
    play('button_click');       // Play built-in sound
    // ... your action logic
  };

  const handleError = () => {
    play('error');              // Play error buzzer
  };

  const handleCustom = () => {
    // Play a completely custom one-off tone
    play({
      frequency: 880,
      waveform: 'square',
      duration: 150,
    });
  };

  return <div>...</div>;
}
```

---

## 🔇 Autoplay Policy Handling

Modern browsers block audio until the user interacts with the page. The Sound Engine handles this gracefully:

```
PAGE LOADS
    ↓
AudioContext created (suspended state)
    ↓
User clicks anything for the first time
    ↓
AudioContext.resume() called automatically
    ↓
All sounds work normally ✅
```

> The boot jingle will only play after the first user interaction — this is a browser limitation and cannot be bypassed.

---

## 🎵 Boot Jingle Notation

The boot jingle is a 3-note melody in C major:

```
Note:  C5      E5      G5
Hz:    523     659     784
Dur:   150ms   150ms   300ms
Wave:  square  square  square
```

Rendered as sheet music (simplified):
```
♩  ♩  𝅗𝅥
C  E  G
```

---

*Last updated: 2026 — GameBoy WebOS Sound Engine v1.0*
