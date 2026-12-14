#!/bin/bash

# Video Conversion Progress Monitor
# Shows real-time progress of FFmpeg conversion

echo "🎬 Video Conversion Progress Monitor"
echo "===================================="
echo ""

MEDIA_DIR="assets/media"

# Monitor conversion process
while pgrep -f "ffmpeg.*Video_CENTER" > /dev/null; do
    clear
    echo "🎬 Video Conversion Progress Monitor"
    echo "===================================="
    echo ""
    
    # Show current process
    ps aux | grep ffmpeg | grep -v grep | awk '{print "Process: " $11, $12, $13, $14, $15, $16}' | head -1
    
    # Show file sizes
    echo ""
    echo "📁 Current File Sizes:"
    for video in Video_CENTER Video_LEFT Video_RIGHT vermont1 walk-left walk-right; do
        for ext in mp4 webm mov; do
            if [ -f "$MEDIA_DIR/$video.$ext" ]; then
                size=$(du -h "$MEDIA_DIR/$video.$ext" | awk '{print $1}')
                printf "   %s.%-4s: %s\n" "$video" "$ext" "$size"
            fi
        done
    done
    
    echo ""
    echo "⏱️  Waiting for conversions to complete..."
    echo "   (This window updates every 10 seconds)"
    echo ""
    
    sleep 10
done

echo ""
echo "✅ Conversion process completed!"
echo ""
echo "📁 Final File Sizes:"
du -sh "$MEDIA_DIR"/*
echo ""
echo "Total asset size:"
du -sh "$MEDIA_DIR"
