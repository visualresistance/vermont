# What You Should See Now

## Installation 3: Edge-to-Edge Video Experience

### Visual Experience
When you load Installation 3, you should see:

1. **Full-Screen Layout**
   - Three videos displayed edge-to-edge, filling the entire screen (100% width)
   - No black bars on sides
   - Full height video coverage

2. **Three Distinct Video Sections**
   - **Left edge** (~0%-55%): Left video content
   - **Center** (~25%-75%): Center video content (clear and sharp)
   - **Right edge** (~45%-100%): Right video content

3. **Smooth Blending at Overlaps** ← This is the NEW fix!
   - **Left → Center transition** (around 55% mark): Left video gradually FADES OUT as it transitions to center
   - **Center → Right transition** (around 45% mark): Right video gradually FADES IN as it comes from center
   - NO hard edges or sharp cutoffs between videos
   - Smooth, blurred visual blend between video sections

4. **Immersive Effect**
   - The three videos should blend together seamlessly
   - Creates an immersive panoramic feel
   - Like watching three camera angles merge together

### Audio Experience
- **Sound plays** from the center video only
- Left and right videos have NO audio (muted)
- Audio should start automatically when the countdown finishes
- If no sound, try clicking somewhere on the page first (browser autoplay policy)

### Controls
- **Play/Pause button**: Pauses all three videos AND stops the audio
- **Menu button**: Returns to home screen, stops all videos
- **Fullscreen button**: Expands video to fullscreen mode

## If Something Looks Wrong

### Issue: Still seeing hard edges between videos
- **Solution**: CSS masks may not have loaded. Try refreshing the page (Ctrl+R or Cmd+R)
- **Diagnostic**: Open DevTools (F12), inspect `.video-left` element and check if it has `mask-image` applied

### Issue: Center video looks cut off
- **Solution**: This is normal if your browser width is very narrow. The layout adapts to screen size.
- **Check**: Your browser should be at least 1024px wide for best viewing

### Issue: No audio playing
- **Solution 1**: Click anywhere on the page to allow autoplay
- **Solution 2**: Check browser console (F12) for audio diagnostic logs
- **Solution 3**: Try a different browser (Chrome/Edge/Firefox) - audio policies vary

### Issue: Sound continues after pausing
- **Solution**: This was fixed - should not happen anymore. If it does, refresh and try again.

## Technical Details for Inspection

### CSS Mask Gradients (The Fix)
If you want to verify the CSS is correct, open DevTools and inspect:

1. **Right-click on left video** → Inspect
2. Find the `.video-left` element
3. Look at Styles panel, should see:
   ```css
   -webkit-mask-image: linear-gradient(90deg, black 0%, black 70%, transparent 100%);
   mask-image: linear-gradient(90deg, black 0%, black 70%, transparent 100%);
   ```

4. **Right-click on right video** → Inspect  
5. Find the `.video-right` element
6. Should see:
   ```css
   -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 30%, black 100%);
   mask-image: linear-gradient(90deg, transparent 0%, black 30%, black 100%);
   ```

### Console Logs
Open Developer Tools (F12) → Console tab, should see:
```
[Audio] SETUP CALLED for Installation 3
[Audio] Setting up audio for 3 videos: video-left-3, video-center-3, video-right-3
[Audio] video-left-3 -> muted=true
[Audio] video-center-3 -> muted=false
[Audio] video-right-3 -> muted=true
[Audio] Installation 3 audio setup complete
```

If you see ANY `[Error]` messages, something went wrong.

## Comparison to Previous Versions

| Aspect | Installation 1 | Installation 2 | Installation 3 (NEW) |
|--------|---|---|---|
| Layout | Stacked videos | Multi-screen grid | Edge-to-edge immersive |
| Blending | None | None | ✨ Smooth fade blends |
| Audio | All 3 play | All 3 play | Center only |
| Transparency | None | None | ✨ Gradient masks at edges |
| Width Coverage | 33% each | Various | 100% (all 3 overlap) |

## Browser Compatibility

**CSS mask-image supported in:**
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest with -webkit- prefix)
- ⚠️ Older browsers may not show blending effect (will fallback to opacity)

## Demo URL

http://localhost:8000/

Navigate: Home → Explore Installations → Installation 3: Edge-to-Edge

---

**Expected Result**: An immersive, full-screen three-video experience with smooth blurred blending at the overlap zones!
