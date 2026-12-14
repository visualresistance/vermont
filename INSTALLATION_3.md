# Installation 3: Full-Screen Edge-to-Edge with Overlapping Transparency

## Overview
A stunning **5-layer immersive video installation** that fills the entire screen edge-to-edge with videos overlapping and transparent where they meet, creating a dynamic layered visual experience.

## Layout Architecture

### Video Positioning
```
┌─────────────────────────────────┐
│   TOP-LEFT        │   TOP-RIGHT  │
│   (Video: LEFT)   │ (Video: RIGHT)
├───────────────────┼──────────────┤
│  BOTTOM-LEFT      │ BOTTOM-RIGHT │
│ (Video: CENTER)   │  (Video: LEFT)
└─────────────────────────────────┘
     WITH CENTER OVERLAY LAYER
```

### Transparency Features
- **Clip-paths**: Each video uses `clip-path` polygons to create angled overlaps
- **Opacity layers**: Videos fade into each other at overlap zones (85-95% opacity)
- **Center zone**: Radial gradient transparency that reveals the central composition
- **Smooth blending**: Transparency zones create smooth transitions between videos

### Video Layers (Z-index stacking)
1. **Top-Left** (Video_LEFT) - Clipped: `polygon(0 0, 100% 0, 85% 100%, 0 100%)`
2. **Top-Right** (Video_RIGHT) - Clipped: `polygon(15% 0, 100% 0, 100% 100%, 0 100%)`
3. **Bottom-Left** (Video_CENTER) - Clipped: `polygon(0 0, 85% 0, 100% 100%, 0 100%)`
4. **Bottom-Right** (Video_LEFT) - Clipped: `polygon(0 0, 100% 0, 100% 100%, 15% 100%)`
5. **Center** (Video_CENTER) - Clipped: `polygon(25% 0, 75% 0, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0 75%, 0 25%)`

## Key Features

### Audio Management
- **Center channel (unmuted)**: Main audio from center video
- **Other channels (muted)**: Visual layering only, reduces audio clash

### Full-Screen Responsiveness
- **Desktop (1024px+)**: Full 5-layer immersive experience
- **Tablet/Mobile (<1024px)**: Gracefully collapses to single layer

### Overlay Controls
- **Header**: Title and fullscreen button (top)
- **Footer**: Information text about the installation (bottom)
- **Transparency zone**: Central radial gradient for blended viewing

### CSS Features
- **clip-path polygons**: Precision overlap control
- **opacity modulation**: Smooth blending between layers
- **pointer-events: none**: Prevents layering issues with controls
- **backdrop-filter**: Modern blur effects for overlay

## Implementation Details

### CSS Classes
```css
.fullscreen-edge-container      /* Main container */
.fullscreen-video-layer         /* Base layer styling */
.video-layer-tl/tr/bl/br        /* Corner positions */
.video-layer-center             /* Center octagon */
.transparency-zone              /* Gradient overlay */
.fullscreen-overlay             /* Control layer */
```

### HTML Structure
```html
<div class="fullscreen-edge-container">
  <div class="fullscreen-video-layer video-layer-tl">
    <video id="video-tl-3"></video>
  </div>
  <!-- ... other layers ... -->
  <div class="transparency-zone zone-center"></div>
  <div class="fullscreen-overlay">
    <!-- Controls -->
  </div>
</div>
```

### JavaScript Integration
- **Installation selector**: Added "Installation 3" button
- **Video management**: Loads all 5 video layers simultaneously
- **Audio routing**: Only center video unmuted (peripheral videos visual only)
- **Responsive detection**: Automatically adapts layout for screen size

## Interaction Flow

1. User clicks "Installation 3: Edge-to-Edge" button
2. Loading countdown (15 seconds) with video buffering progress
3. 5 layers load and begin synchronized playback
4. Full-screen immersive experience with transparent overlaps
5. Users can toggle fullscreen or return to menu

## Color & Transparency Scheme

| Layer | Opacity | Purpose |
|-------|---------|---------|
| Corner videos | 85-95% | Layered background |
| Center video | 95% | Primary content |
| Transparency zone | 20% radial | Blending effect |
| Controls | Full opacity | UI visibility |

## Browser Compatibility
- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **CSS features used**: clip-path, grid, flexbox, radial-gradient
- **Fallback**: Single layer view on older browsers

## Performance Considerations
- **5 simultaneous video streams**: Optimized format selection (WebM first)
- **Staggered buffering**: Progressive loading with countdown visualization
- **Layer optimization**: CSS clip-paths are GPU-accelerated
- **Memory efficient**: Automatic video pausing on background tab

## Testing Instructions

1. Navigate to the application
2. Click "Explore Installations"
3. Select "Installation 3: Edge-to-Edge"
4. Wait for 15-second loading countdown
5. Experience the full immersive 5-layer video composition
6. Toggle fullscreen for maximum impact
7. Return to menu to compare with other installations

---

**Created**: December 14, 2026
**Status**: Ready for testing and refinement
