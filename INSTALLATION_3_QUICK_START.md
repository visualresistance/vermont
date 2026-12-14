# 🎬 Installation 3: Quick Start Guide

## Demo is LIVE! 🚀
**URL:** http://localhost:8000/

---

## What You're About to Experience

**Installation 3: Edge-to-Edge Immersive**

A stunning **5-layer video composition** that fills your entire screen with overlapping, transparent video streams. Where videos overlap, transparency creates beautiful layered depth effects.

```
┌─────────────────────────────────────┐
│  VIDEO 1 (TOP-L)    │  VIDEO 2 (TOP-R) │
│  opacity: 90%       │  opacity: 85%    │
├─────────┬───────────┼──────────┬──────┤
│         │   CENTER  │          │      │
│ VIDEO 3 │  VIDEO 4  │ VIDEO 5  │      │
│ (BTM-L) │ (Octagon) │ (BTM-R)  │      │
│ 85%     │  95% ✓    │  90%     │      │
└─────────┴───────────┴──────────┴──────┘
     ALL VIDEOS PLAY SIMULTANEOUSLY
   TRANSPARENT OVERLAPS = VISUAL DEPTH
```

---

## How to Access

### Step 1: Open the Application
```
Navigate to: http://localhost:8000/
```

### Step 2: Navigate to Presence
```
Click on "Presence" navigation bubble
```

### Step 3: Explore Installations
```
Click the "Explore Installations" button
```

### Step 4: Select Installation 3
```
Click "Installation 3: Edge-to-Edge"
```

### Step 5: Wait for Loading
```
15-second countdown with video buffering progress
Watch the cyan progress bar fill as videos load
```

### Step 6: Experience
```
✨ Full-screen immersive 5-layer video experience
🔊 Center video audio plays (best audio quality)
📐 All 4 corners filled with video + center overlay
🎨 Transparency creates layered visual depth
```

### Step 7: Explore Features
```
• Press ⛶ for fullscreen (maximum immersion)
• ← Menu to return and compare other installations
• Toggle fullscreen to see responsive behavior
```

---

## What Makes It Special

### 🎥 5 Simultaneous Video Streams
| Position | Video | Opacity | Audio |
|----------|-------|---------|-------|
| Top-Left | LEFT | 90% | Muted |
| Top-Right | RIGHT | 85% | Muted |
| Bottom-Left | CENTER | 85% | Muted |
| Bottom-Right | LEFT | 90% | Muted |
| **Center** | **CENTER** | **95%** | **✓ Unmuted** |

### ✨ Transparency Magic
- **Overlapping zones**: Videos fade into each other
- **Clipped polygons**: Precise angle control
- **Radial gradients**: Center zone blends smoothly
- **Layered depth**: Multiple videos feel like one composition

### 🔊 Smart Audio
- Only the **center video plays audio** (primary focus)
- Peripheral videos are **visual only**
- Prevents audio clash and maintains clarity

### 📱 Responsive
- **Desktop** (1024px+): Full 5-layer immersive
- **Tablet** (768-1024px): 3-layer adapted layout
- **Mobile** (<768px): Single optimized layer

### 🎯 Performance
- 5 video streams buffered progressively
- WebM format prioritized (10-20x smaller)
- GPU-accelerated clip-paths
- 15-second countdown tracks loading

---

## Key Controls

| Control | Action |
|---------|--------|
| ⛶ | Toggle fullscreen mode |
| ← Menu | Return to installation selector |
| ↔️ Resize | Watch layout adapt responsively |

---

## Technical Highlights

### CSS Clip-Paths (GPU-Accelerated)
```css
Top-Left:    polygon(0 0, 100% 0, 85% 100%, 0 100%)
Top-Right:   polygon(15% 0, 100% 0, 100% 100%, 0 100%)
Bottom-Left: polygon(0 0, 85% 0, 100% 100%, 0 100%)
Bottom-Right: polygon(0 0, 100% 0, 100% 100%, 15% 100%)
Center:      polygon(25% 0, 75% 0, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0 75%, 0 25%)
```

### Video Format Priority
```
1. WebM (smaller, faster) ← BEST
2. MP4  (compatible)
3. MOV  (fallback)
```

### Loading Sequence
```
1. User clicks Installation 3 button
2. Countdown screen appears (15 seconds)
3. All 5 videos load in parallel
4. Progress bar fills as buffering completes
5. Autoplay begins when ready
6. Synchronized playback across all layers
```

---

## Comparison with Other Installations

| Feature | Inst 1 | Inst 2 | Inst 3 |
|---------|--------|--------|--------|
| Videos | 3 | 3 | 5 |
| Layout | Linear | U-Room | Edge-Edge |
| Fullscreen | ✓ | ✓ | ✓ |
| Transparency | ✗ | ✗ | ✓ |
| Screen Coverage | 100% | 100% | 100% |
| Immersion | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## Browser Compatibility

✅ **Fully Supported**
- Chrome 88+
- Firefox 85+
- Safari 15+
- Edge 88+

⚠️ **Partial Support**
- Older browsers: Single layer fallback
- Mobile: Responsive single-layer

---

## Troubleshooting

**Videos not playing?**
- Check browser console for errors
- Ensure videos load: `Video_LEFT`, `Video_CENTER`, `Video_RIGHT`
- Try fullscreen mode

**Audio not working?**
- Only center video has audio (by design)
- Check volume in browser/system
- Try refreshing the page

**Layout looks wrong?**
- Resize browser window
- Check if on mobile (responsive layout)
- Try fullscreen mode

**Videos buffering slowly?**
- Wait for the 15-second countdown to complete
- Check internet connection speed
- WebM format (prioritized) requires less bandwidth

---

## Pro Tips 🎯

1. **Fullscreen is Best**: Press ⛶ for maximum immersion
2. **Watch the Overlaps**: Notice how transparency creates depth
3. **Audio Focus**: Listen to only center video for clarity
4. **Compare**: Try all 3 installations to appreciate the progression
5. **Responsive Test**: Resize your window to see adaptive layouts

---

## Files Behind the Scenes

- **HTML/JS**: `js/multi-video-viewer.js` (+100 lines)
- **CSS**: `css/multi-video-viewer.css` (+150 lines)
- **Videos**: `assets/media/Video_LEFT.*`, `Video_CENTER.*`, `Video_RIGHT.*`
- **Docs**: `INSTALLATION_3.md`, `INSTALLATION_3_PREVIEW.html`

---

## What's Next?

After experiencing Installation 3, you can:

✓ Return to menu and compare other installations
✓ Explore the Vermont project narrative
✓ Check out the Maps and Archive sections
✓ Create your own experiences

---

## Questions?

Refer to:
- **Technical Details**: `INSTALLATION_3.md`
- **Visual Preview**: `INSTALLATION_3_PREVIEW.html`
- **Code**: `js/multi-video-viewer.js` and `css/multi-video-viewer.css`

---

**Status**: ✅ Ready for Immersive Experience
**Last Updated**: December 14, 2026
**Version**: 1.0.0

Enjoy the edge-to-edge immersive experience! 🎬✨
