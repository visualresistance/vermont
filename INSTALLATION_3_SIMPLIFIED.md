# Installation 3: Simplified Three-Video Layout with Transparency Overlap

## Overview
Installation 3 is now a simplified, elegant three-layer video installation featuring:
- **Center video**: Full opaque video (50% width) with straight vertical edges
- **Left video**: 50% width positioned at left (0%-50%) with 75% opacity
- **Right video**: 50% width positioned at right (50%-100%) with 75% opacity
- **Transparency blending**: Clear overlapping regions where the semi-transparent edge videos reveal the opaque center video beneath

## Design Principles
1. **Center Focus**: Main video content displayed prominently in center with full opacity
2. **Substantial Overlap**: Left and right videos each overlap the center by 25% width
3. **Transparency Effect**: 75% opacity on edge videos creates visible blending where they overlap
4. **Simple Geometry**: No complex angles or clip-paths—just straightforward positioning
5. **Responsive**: Adapts from full 3-layer on desktop to single center video on mobile

## Technical Details

### Video Layout
```
Left Video (50%)    Center Video (50%)    Right Video (50%)
0%-50%              25%-75%               50%-100%
opacity: 0.75       opacity: 1.0          opacity: 0.75
z-index: 10         z-index: 20           z-index: 10
```

### Overlap Zones (Transparency Effect)
- **Left + Center Overlap**: 25%-50% (25% width with 75% opacity left video over opaque center)
- **Center + Right Overlap**: 50%-75% (25% width with 75% opacity right video over opaque center)

This creates a beautiful transparency blending effect at the edges!

### CSS Classes
- `.three-video-container`: Main wrapper, flexbox centered layout
- `.three-video-layer`: Base positioning for all three layers
- `.video-left`: 50% width, left: 0, z-index 10, 75% opacity
- `.video-center`: 50% width, left: 25%, z-index 20, 100% opacity
- `.video-right`: 50% width, right: 0, z-index 10, 75% opacity
- `.three-video-overlay`: Control UI layer

### HTML Structure
```html
<div class="three-video-container">
    <div class="three-video-layer video-left">
        <video id="video-left-3" muted>...</video>
    </div>
    <div class="three-video-layer video-center">
        <video id="video-center-3">...</video>
    </div>
    <div class="three-video-layer video-right">
        <video id="video-right-3" muted>...</video>
    </div>
    <div class="three-video-overlay">
        <!-- Controls -->
    </div>
</div>
```

### Audio Handling
- **Center video**: Unmuted (audio plays)
- **Left & Right videos**: Muted (prevents audio clash)

## Responsive Behavior
- **Desktop (1024px+)**: Full 3-layer with 50% width each, 25% overlap zones
- **Tablet (768-1024px)**: 45% width left/right, 50% width center, maintained overlap
- **Mobile (<768px)**: Single center video only (left/right hidden)

## Browser Support
- All modern browsers (Chrome, Firefox, Safari, Edge)
- Requires HTML5 video support
- CSS flexbox, z-index layering, and opacity

## Performance
- 3 video streams vs 5 in previous version
- Simpler CSS (no complex clip-paths)
- Lower GPU overhead
- Faster rendering and compositing
- Opacity blending handled efficiently by browsers

## Video Sizing
- Videos scale to fit container dimensions
- `object-fit: cover` ensures proper scaling
- If videos are smaller than container, they stretch to fill
- If videos are larger, edges are cropped to maintain aspect ratio

## Customization
To adjust overlap amount:

**For more overlap (narrower center):**
```css
.video-left { width: 55%; }
.video-center { width: 50%; left: 22.5%; }  /* 55%-22.5% = 32.5% start */
.video-right { width: 55%; }
```

**For less overlap (wider center):**
```css
.video-left { width: 45%; }
.video-center { width: 50%; left: 27.5%; }
.video-right { width: 45%; }
```

**To adjust transparency blending:**
```css
.video-left { opacity: 0.6; }   /* More transparent */
.video-right { opacity: 0.9; }  /* Less transparent */
```

