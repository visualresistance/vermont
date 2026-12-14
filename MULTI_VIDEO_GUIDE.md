# Multi-Video Immersive Experiences

## Overview

The Vermont website now features an advanced multi-video immersive experience with two distinct installations for viewing three synchronized videos with spatial audio.

## Features

### Installation 1: Linear View
- Three video panels displayed horizontally with slight perspective transforms
- Left and right panels have subtle 3D rotation inward toward the center
- Smooth transitions and hover effects for each panel
- Best for: Side-by-side comparison or linear narrative experiences

### Installation 2: U-Shaped Room
- Recreates a physical U-shaped room environment
- Center video dominates the middle "wall"
- Left and right videos on angled "side walls" with 3D perspective
- More immersive spatial arrangement
- Best for: Surround-sound or spatial narratives

## Audio Features

- **Web Audio API Integration**: Each video has individual audio controls
- **Spatial Audio Mixing**: Three audio presets:
  - **All Channels**: Full mix of all three videos (default)
  - **Stereo Pair (L/R)**: Left and right videos only, center muted
  - **Center Only**: Center video only
- **Audio Gain Control**: Automatically adjusted for spatial balance

## How to Access

1. Navigate to the **Presence** section from the landing page
2. Watch the Vermont intro video or click anywhere on it
3. Click the **"Explore Installations"** button (bottom-right)
4. Select either:
   - **Installation 1** - Linear multi-panel view
   - **Installation 2** - U-shaped room experience

## Controls

| Action | Control |
|--------|---------|
| Return to Vermont | Click "← Menu" button |
| Fullscreen | Click "⛶" button |
| Audio Mix | Select from dropdown in control panel |
| Menu | Click "← Menu" to return to installation selector |

## Video Files Used

- `Video_CENTER.mov` - Center wall video
- `Video_LEFT.mov` - Left wall/panel video
- `Video_RIGHT.mov` - Right wall/panel video

All three videos are synchronized to play together with minimal drift.

## Technical Details

### Video Synchronization
- Videos are synced on load with ~50ms startup delay
- Periodic sync checks (every 1 second) prevent timing drift
- All three videos resume from the same timestamp when switching installations

### Audio Processing
- Uses Web Audio API for real-time gain mixing
- Each video is connected to individual gain nodes
- Gain values are normalized for balanced stereo presentation
- Audio context is created on first user interaction (respects autoplay policies)

### Responsive Design
- Adapts to different screen sizes
- Mobile/tablet: Stacks videos vertically
- Desktop: Full perspective 3D transforms
- Fullscreen mode optimizes for maximum immersion

## Customization

### To adjust video files:
Edit `/js/multi-video-viewer.js`, line ~25:
```javascript
const videoSources = {
    center: 'assets/media/Video_CENTER.mov',
    left: 'assets/media/Video_LEFT.mov',
    right: 'assets/media/Video_RIGHT.mov'
};
```

### To adjust 3D perspectives:
Edit `/css/multi-video-viewer.css`:
- `.panel-left`: Adjust `rotateY()` value (currently 5deg)
- `.panel-right`: Adjust `rotateY()` value (currently -5deg)
- `.u-room-left`: Adjust 3D transforms for side walls
- `.u-room-right`: Adjust 3D transforms for side walls

### To adjust audio defaults:
Edit `/js/multi-video-viewer.js`, in `setupAudio()` function:
```javascript
audioGains.left.gain.value = 0.8;   // Adjust left volume
audioGains.center.gain.value = 1.0; // Adjust center volume
audioGains.right.gain.value = 0.8;  // Adjust right volume
```

## Browser Support

- Modern browsers with Web Audio API support
- Video codec: H.264 (MP4 container)
- CSS 3D Transforms required for full experience
- Fullscreen API support (graceful fallback if unavailable)

## Accessibility Notes

- Videos are muted by default to respect autoplay policies
- Each installation has clear labeling
- Audio controls are keyboard-accessible
- Fullscreen mode maintains all controls
- Respects system-level motion preferences via `prefers-reduced-motion`

## Future Enhancements

- Spatial audio panning with Panner nodes
- Custom timeline scrubbing across all videos
- Video quality adapting to connection speed
- Metadata display for each installation
- Keyboard shortcuts (Space to play/pause, ESC for fullscreen)
