# Quick Test Guide - Installation 3

## 🚀 Start Here

### 1. Open the Demo
```
http://localhost:8000/
```

### 2. Navigate to Installation 3
1. Click **"Explore Installations"**
2. Click **"Installation 3: Edge-to-Edge"**

### 3. What You'll See (5-Second Countdown)
- Three videos will appear, filling the entire screen
- A countdown timer will start (5 seconds)
- After countdown finishes, videos will auto-play

### 4. Watch for the Blending ✨
- Look at the edges where videos meet
- You should see **smooth fading/blending** (not hard edges)
- Left video gradually fades into center
- Right video gradually fades from center
- Center video stays sharp and clear

### 5. Listen for Audio
- Audio plays from the center video
- Left and right videos are silent

### 6. Test Controls
- **Pause**: Stops all videos AND audio
- **Menu**: Returns to home screen

## ✅ Success Indicators

If all these are true, the fix worked:

- [ ] All three videos showing full-screen (100% width)
- [ ] Smooth blend/fade at overlap zones (not hard edges)
- [ ] Center video stays in center
- [ ] Audio plays from center
- [ ] Pause button stops audio

## ❌ Troubleshooting

| Problem | Solution |
|---------|----------|
| Hard edges (no blend) | Refresh page (Ctrl+R) |
| No audio | Click page, try different browser |
| Videos look cut off | Use wider browser window (1024px+) |
| Audio continues after pause | Refresh page |

## 🔍 Technical Check

Open Browser DevTools (F12):

**Console Tab**: Should show no errors
```
[Audio] SETUP CALLED for Installation 3
...
[Audio] Installation 3 audio setup complete
```

**Elements Tab**: Inspect left/right videos
- Should have `mask-image` applied
- Gradient should fade from black to transparent

## 📱 Browser Support

| Browser | Works? | Notes |
|---------|--------|-------|
| Chrome/Edge | ✅ | Best support |
| Firefox | ✅ | Full support |
| Safari | ✅ | Requires -webkit- prefix |
| Older IE | ⚠️ | No mask support |

## 🎯 Expected Result

An immersive panoramic video experience where three camera angles blend seamlessly together at the edges, with audio from the center perspective.

---

**Demo ready at**: http://localhost:8000/
