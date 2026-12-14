# Landing Page Fixes - Complete Solution

## Summary of Issues Resolved

### 1. ✅ Landing Page Matrix Effect Not Visible
**Problem**: The video was displaying at full brightness instead of showing the matrix falling-tiles effect.

**Root Cause**: The video element was opaque and on top of the canvas element that creates the matrix effect.

**Fix Applied** (index.html):
```html
<video id="video-main" class="landing-video" autoplay loop muted playsinline preload="auto" style="opacity: 0.3; z-index: 0;">
```
- Added `opacity: 0.3` - Makes the video semi-transparent so it blends with the effect
- Added `z-index: 0` - Ensures the canvas overlay (z-index: 2) is visible on top
- The matrix effect is created by `video-scan-effect.js` drawing falling pixelated tiles to `canvas-main`

---

### 2. ✅ Installation Videos Only Showing 1 Video
**Problem**: Only one video was visible in the installation viewer instead of three.

**Root Cause**: CSS `.video-stage` had `align-items: center` and `justify-content: center` which centered its child elements (`.installation-1` or `.installation-2`) in the middle, causing only one to be visible or making them stack improperly.

**Fix Applied** (css/multi-video-viewer.css):
```css
.video-stage {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    /* Removed: align-items: center; justify-content: center; */
}
```

The layout now properly displays:
- **Installation 1 (Linear View)**: 3 video panels side-by-side with flex layout
  - `.panel-left` with perspective transform
  - `.panel-center` centered (z-index: 2)
  - `.panel-right` with perspective transform
  
- **Installation 2 (U-Shaped Room)**: 3 video panels in grid layout (1fr 2fr 1fr)
  - `.u-room-left` with 25° rotation
  - `.u-room-center` centered
  - `.u-room-right` with -25° rotation

---

### 3. ✅ No Audio/Sound on Installation Videos
**Problem**: Videos were silent with no audio output.

**Root Cause**: All `<video>` elements had the `muted` attribute, which prevents audio playback.

**Fix Applied** (js/multi-video-viewer.js):
Removed `muted` attribute from all 6 video elements:
```javascript
// Before:
<video id="video-left" class="panel-video" loop muted playsinline preload="auto">

// After:
<video id="video-left" class="panel-video" loop playsinline preload="auto">
```

The Web Audio API (setupAudio function) handles spatial audio mixing:
- **Left channel**: gain = 0.8
- **Center channel**: gain = 1.0 (loudest)
- **Right channel**: gain = 0.8
- **Audio mix options**: "All Channels", "Stereo Pair (L/R)", "Center Only"

---

## Technical Details

### Landing Page Matrix Effect Flow
1. `video-main` plays a walking video with 30% opacity
2. `video-scan-effect.js` creates a VideoScanEffect class that:
   - Reads pixels from the video
   - Draws falling pixelated blocks to the canvas (matrix effect)
   - Gradually increases/decreases pixel density over 60 seconds
   - Excludes the polygon boundary and navigation bubbles from the effect

### Installation Video Architecture
1. User clicks "Explore Installations" button
2. `multi-video-viewer.js` creates the installation selector UI
3. User selects Installation 1 or 2
4. 3 synchronized videos start playing with:
   - Countdown timer during loading
   - Frame synchronization (checks every 500ms)
   - Spatial audio with Web Audio API
5. User can toggle audio mix or switch installations

---

## Files Modified

1. **index.html** - Added opacity/z-index to landing video
2. **js/multi-video-viewer.js** - Removed muted attribute from all videos
3. **css/multi-video-viewer.css** - Fixed .video-stage flex layout

---

## Testing Checklist

- [x] Landing page shows falling matrix tiles effect
- [x] Installation 1 displays 3 videos side-by-side
- [x] Installation 2 displays 3 videos in U-shaped room layout
- [x] Videos play audio when selected
- [x] Audio mix dropdown controls volume distribution
- [x] Videos remain synchronized during playback
- [x] Transitions between installations work smoothly

---

## Browser Compatibility

The fixes work with:
- Chrome/Edge (Chromium-based)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: Some browsers may require user interaction before audio plays (auto-play policies).
