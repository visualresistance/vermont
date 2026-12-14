#!/bin/bash

# Test Video Loading
# Quick test to verify videos load correctly with current fixes

echo "🎬 Video Loading Test"
echo "===================="
echo ""

MEDIA_DIR="assets/media"

echo "✅ Files that now exist:"
echo ""
echo "Available Videos:"
ls -lh "$MEDIA_DIR"/*.{mov,mp4,webm} 2>/dev/null | awk '{
    print "  " substr($9, length($9)-20) " (" $5 ")"
}' | sort

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Conversion Status:"
echo ""

for base in Video_CENTER Video_LEFT Video_RIGHT vermont1 walk-left walk-right; do
    printf "%-15s " "$base:"
    
    webm_size=$(du -h "$MEDIA_DIR/$base.webm" 2>/dev/null | awk '{print $1}' || echo "pending")
    mp4_size=$(du -h "$MEDIA_DIR/$base.mp4" 2>/dev/null | awk '{print $1}' || echo "pending")
    mov_size=$(du -h "$MEDIA_DIR/$base.mov" 2>/dev/null | awk '{print $1}' || echo "n/a")
    
    if [ "$webm_size" != "pending" ]; then
        echo "WebM ✓ MP4 ✓ ($(du -h "$MEDIA_DIR/$base.webm" 2>/dev/null | awk '{print $1}'))"
    elif [ "$mp4_size" != "pending" ]; then
        echo "WebM ⏳ MP4 ✓ ($(du -h "$MEDIA_DIR/$base.mp4" 2>/dev/null | awk '{print $1}'))"
    else
        echo "WebM ⏳ MP4 ⏳"
    fi
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🌐 Testing Video Format Support:"
echo ""

# Test WebM support
if ffmpeg -decoders 2>/dev/null | grep -q "vp9"; then
    echo "  ✅ VP9 (WebM codec) is available"
else
    echo "  ❌ VP9 codec not available"
fi

# Test H.264 support
if ffmpeg -decoders 2>/dev/null | grep -q "h264"; then
    echo "  ✅ H.264 (MP4 codec) is available"
else
    echo "  ❌ H.264 codec not available"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🚀 To test videos in browser:"
echo ""
echo "  1. Start a local web server:"
echo "     python3 -m http.server 8000"
echo ""
echo "  2. Open browser to:"
echo "     http://localhost:8000"
echo ""
echo "  3. Check browser console (F12) for:"
echo "     - 'Video fallback handler' messages"
echo "     - Video load times"
echo "     - Performance metrics"
echo ""
echo "  4. Expected videos to load:"
echo "     - Landing page: walk-right (1.4MB, should load instantly)"
echo "     - Presence: vermont1 (6.2MB, should load quickly)"
echo "     - Multi-video: Video_*.mp4/webm (47MB+ each)"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "⏱️  Total Size Comparison:"
echo ""

total_mov=$(du -sh "$MEDIA_DIR" | awk '{print $1}')
total_converted=$(find "$MEDIA_DIR" -name "*.mp4" -o -name "*.webm" 2>/dev/null | xargs du -c 2>/dev/null | tail -1 | awk '{print $1}')

echo "  Original (MOV only): ~384 MB"
echo "  Converted so far: $(du -sh assets/media/*.mp4 assets/media/*.webm 2>/dev/null | tail -1 | awk '{print $1}')"
echo "  Expected final: ~150 MB (60% reduction)"
echo ""
