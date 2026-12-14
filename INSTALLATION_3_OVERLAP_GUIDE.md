# Installation 3: Visual Overlap Diagram

## Screen Layout with Transparency Effect

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  LEFT VIDEO             CENTER VIDEO             RIGHT VIDEO       │
│  (Transparent)          (OPAQUE)                (Transparent)       │
│  opacity: 0.75          opacity: 1.0            opacity: 0.75       │
│  z-index: 10            z-index: 20             z-index: 10         │
│                                                                     │
│  0%          25%        25%          75%         75%        100%    │
│  ├──────────┬────────────────────────────────┬──────────┤          │
│  │          │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│          │          │
│  │  LEFT    │░░░░ CENTER (Opaque) ░░░░│  RIGHT │          │
│  │  VIDEO   │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│  VIDEO   │          │
│  │ (Shows   │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│  (Shows  │          │
│  │ through) │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ through) │          │
│  │          │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│          │          │
│  └──────────┴────────────────────────────────┴──────────┘          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
      ↓                    ↓                    ↓
   Semi-               OPAQUE               Semi-
 Transparent        Content               Transparent
   (75%)            Visible                 (75%)
```

## Transparency Overlap Zones

### Zone 1: Left + Center Overlap (25%-50%)
```
At 25%-50%, the semi-transparent LEFT video (75% opacity)
overlays the opaque CENTER video (100% opacity).

Result: You see BOTH videos blended together
- LEFT video content at 75% opacity
- CENTER video content showing through at 25%
```

### Zone 2: Center Video (25%-75%)
```
Pure opaque CENTER video - full visibility
No overlap, clean straight edges
```

### Zone 3: Center + Right Overlap (50%-75%)
```
At 50%-75%, the semi-transparent RIGHT video (75% opacity)
overlays the opaque CENTER video (100% opacity).

Result: You see BOTH videos blended together
- RIGHT video content at 75% opacity
- CENTER video content showing through at 25%
```

## Z-Index Layering
```
Layer Stack (from top to bottom):
─────────────────────────────────
20  ▲  CENTER VIDEO (opaque, z: 20)
    │
10  │  LEFT VIDEO (transparent, z: 10) & RIGHT VIDEO (transparent, z: 10)
    │
0   ▼  Background (black)
```

The z-index ensures:
- Left and Right videos sit BEHIND the Center video
- But their transparency allows them to be VISIBLE through the overlap zones
- Center video is always fully opaque in the middle (25%-75%)

## How It Works

1. **Left Video** starts at 0% and covers 50% of width
2. **Center Video** starts at 25% and covers 50% of width
3. **Right Video** starts at 50% and covers 50% of width

This creates:
- **Left extends to**: 50%
- **Center extends to**: 75%
- **Right extends to**: 100%

Overlaps:
- Left 25%-50% contains both LEFT (75% opacity) + CENTER (opaque) = Blended!
- Center 50%-75% contains both CENTER (opaque) + RIGHT (75% opacity) = Blended!

## Desktop View
```
Full screen with all three videos visible:
- Left video visible on left side with transparency
- Center video opaque in the middle
- Right video visible on right side with transparency
- Transparency blending at overlap zones (25%-50% and 50%-75%)
```

## Responsive Behavior
- **Tablet (768-1024px)**: Slightly reduced width, same overlap concept
- **Mobile (<768px)**: Only center video shown, left/right hidden
