# Multi-Video Installation - Ready to Test

## Summary of Changes

All three videos should now play smoothly from start to finish with sound in both installations.

### Key Fixes Applied:
1. ✅ Prioritized WebM format (10x smaller files = faster loading)
2. ✅ Removed aggressive sync (was checking every 500ms, now checks every 3 seconds)
3. ✅ Enabled audio by default (muted=false, volume=1.0)
4. ✅ Added retry mechanism for playback failures
5. ✅ Increased countdown to 15 seconds for full buffering
6. ✅ Added detailed console logging for debugging

## What You Should See

### On Page Load
1. Navigate to Presence section
2. Click "Explore Installations"
3. Choose "Installation 1" or "Installation 2"
4. See 15-second countdown with progress bar

### During Countdown (15 seconds)
- Status text updates: "Buffering" → "Processing" → "Ready to play!"
- Progress bar fills smoothly from 0% to 100%
- Console logs show buffering progress every 2 seconds
- All 3 videos load in background

### After Countdown
- **Installation 1 (Linear)**: 3 videos visible side-by-side, all playing
- **Installation 2 (U-Room)**: 3 videos in U arrangement, all playing
- **Sound**: Playing from all channels (L+R=0.8, C=1.0 by default)
- **No stuttering**: Videos should play smoothly to completion
- **Syncing**: Videos stay in sync with minimal corrections

## Testing Instructions

### Quick Test (Installation 1)
```
1. Open http://localhost:8000
2. Click "Presence" bubble
3. Click "Explore Installations" 
4. Click "Installation 1"
5. Watch 15-second countdown
6. After countdown, verify:
   - All 3 videos playing
   - Sound audible
   - No stuttering
   - All videos reach end without pausing
```

### Full Test (Both Installations)
```
1. Test Installation 1 as above
2. Click "← Menu" to go back
3. Click "Installation 2"
4. Verify same as above
5. Test audio dropdown menu:
   - "All Channels" (default)
   - "Stereo Pair (L/R)" (center silent)
   - "Center Only" (sides silent)
```

### Console Debugging
Open browser DevTools (F12) and look for console output:

**Expected logs during setup:**
```
[PlayVideos] Setting up 3 videos for installation 1
[PlayVideos] Video 0 (video-left): setup complete, muted=false, volume=1
[PlayVideos] Video 1 (video-center): setup complete, muted=false, volume=1
[PlayVideos] Video 2 (video-right): setup complete, muted=false, volume=1
```

**Expected logs during countdown:**
```
[Monitor] 0s: video-left: HAVE_METADATA (0%) | video-center: HAVE_METADATA (0%) | video-right: HAVE_METADATA (0%)
[Monitor] 2s: video-left: HAVE_CURRENT_DATA (20%) | video-center: HAVE_FUTURE_DATA (45%) | video-right: HAVE_CURRENT_DATA (15%)
...
[Monitor] 14s: video-left: HAVE_ENOUGH_DATA (100%) | video-center: HAVE_ENOUGH_DATA (100%) | video-right: HAVE_ENOUGH_DATA (95%)
```

**Expected logs when playback starts:**
```
[Countdown] Complete! Starting video playback
[Playback] Countdown finished! Starting 3 videos
[Playback] Video 0 (video-left): readyState=ENOUGH, duration=20s, canPlay=false
[Playback] Video 1 (video-center): readyState=ENOUGH, duration=20s, canPlay=false
[Playback] Video 2 (video-right): readyState=ENOUGH, duration=20s, canPlay=false
[Playback] Starting video 0: video-left
[Playback] ✓ video-left playing successfully
[Playback] Starting video 1: video-center
[Playback] ✓ video-center playing successfully
[Playback] Starting video 2: video-right
[Playback] ✓ video-right playing successfully
```

**If any issues occur:**
```
[Playback] ✗ video-left failed: NotAllowedError - The play method is not allowed by the user agent
[Playback] Retrying video-left
[Playback] ✓ video-left playing successfully (after retry)
```

## Video Format Fallback

The video loading tries formats in this order:
1. ✅ **WebM** (5-6 MB per video) - PREFERRED for speed
2. 📦 **MP4** (65-94 MB per video) - Fallback, slower loading
3. 📦 **M4V** (MP4 variant) - Additional fallback
4. 📦 **MOV** (QuickTime) - Last resort

## Technical Information

### Current Setup
- **Installation 1 ID**: "1" (Linear 3-panel view)
- **Installation 2 ID**: "2" (U-shaped room)
- **Countdown Duration**: 15 seconds (allows WebM to fully buffer)
- **Sync Check**: Every 3 seconds (not constant)
- **Sync Tolerance**: 1 full second (only corrects large drifts)
- **Retry Mechanism**: Automatic retry after 500ms if initial play fails

### Performance Expectations
- WebM loading: ~2-5 seconds per video
- Full 15-second wait: Ensures complete buffering
- Playback: Smooth 24-60 fps with minimal corrections
- CPU usage: 15-25% during playback
- Memory: ~200MB for 3 video elements

## Troubleshooting

### "Only 1 video playing"
- Check console for errors
- Verify all 3 `<video>` elements exist in HTML
- Look for "[PlayVideos]" message showing "Setting up 3 videos"

### "No sound"
- Check browser volume settings
- Look for "[Audio]" messages in console
- Try different audio mix (All Channels, Stereo, Center)
- Some browsers require user click before audio plays

### "Videos stuttering/choppy"
- This should NOT happen with new code
- If it does, check if sync interval is too aggressive
- Monitor console for "[Sync]" correction messages
- WebM format should load quickly enough

### "Videos not starting after countdown"
- Check console for "[Playback]" messages
- Look for any "✗ failed" errors
- If retry fails, check browser autoplay policies
- Some browsers require muted video for autoplay

## Files Modified

1. **js/multi-video-viewer.js** (main fix)
   - Rewrote `playVideos()` function (simpler, more reliable)
   - Improved `setupAudio()` with better error handling
   - Added `checkVideoReadiness()` and `monitorBuffering()` functions
   - Changed video format priority (WebM first)
   - Reduced sync frequency (3s instead of 500ms)
   - Added retry mechanism for playback

2. **css/multi-video-viewer.css** (no changes)
   - Existing layout is correct
   - Supports both Installation 1 and 2

3. **index.html** (no changes)
   - Already has multi-video-container properly set up

## Ready for Testing ✅

The site is ready to access at: **http://localhost:8000**

**To test the multi-video functionality:**
1. Click "Presence" on landing page
2. Click "Explore Installations"
3. Select either installation
4. Wait for 15-second countdown
5. Watch all 3 videos play with sound

All three videos should now play smoothly from beginning to end without pausing or reloading.
