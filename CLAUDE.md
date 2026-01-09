# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (Vite) at http://localhost:5173
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

## Architecture

This is a React 18 + Vite vinyl record player music application with Web Audio API integration.

### Audio Pipeline

The audio system uses Web Audio API for processing:

```
HTMLAudioElement → MediaElementSourceNode → BiquadFilters (EQ) → GainNode → AudioContext.destination
```

**useAudioPlayer hook** (`src/hooks/useAudioPlayer.js`):
- Manages HTMLAudioElement for media playback
- Creates AudioContext and connects source via MediaElementSourceNode
- Exposes `getAudioContext()` and `getSourceNode()` for external audio processing (used by equalizer)
- Handles both local File objects and URL streaming

**useEqualizer hook** (`src/hooks/useEqualizer.js`):
- Receives audio context/source node from useAudioPlayer via callbacks
- Creates 3-band EQ using BiquadFilterNodes:
  - Bass: lowshelf @ 320Hz
  - Mid: peaking @ 1000Hz
  - Treble: highshelf @ 3200Hz
- Reconnects the audio graph: source → bass → mid → treble → destination

### Component Hierarchy

```
App
├── VinylPlayer (main turntable container)
│   ├── PlayerBase
│   │   ├── VinylDisc (spinning record with CSS animation)
│   │   └── Needle (tonearm with play/rest states)
│   ├── PlaybackControls
│   └── VolumeControl (rotary knob)
├── Equalizer (3-band vertical sliders)
└── AudioSource (file drop zone + URL input)
```

### Animation System

CSS animations drive the vinyl experience:
- **VinylDisc**: `@keyframes spin` at 33⅓ RPM, controlled by `.spinning` class
- **Needle**: CSS transform rotation with `transition` between rest (-30deg) and playing (5deg) positions
- Animations sync with `isPlaying` state from useAudioPlayer
