#!/bin/bash

# Video conversion script - converts MOV files to web-optimized formats
# This creates MP4 (H.264) and WebM (VP9) versions for better browser compatibility and file size

set -e

MEDIA_DIR="assets/media"
VIDEOS=("Video_CENTER" "Video_LEFT" "Video_RIGHT" "vermont1" "walk-left" "walk-right")

echo "🎬 Video Conversion Tool"
echo "======================="
echo "This script will convert MOV files to web-optimized formats"
echo ""

# Check if ffmpeg is available
if ! command -v ffmpeg &> /dev/null; then
    echo "❌ FFmpeg not found. Installing..."
    sudo -A apt-get update && sudo -A apt-get install -y ffmpeg
fi

for video in "${VIDEOS[@]}"; do
    input_file="$MEDIA_DIR/$video.mov"
    
    if [ ! -f "$input_file" ]; then
        echo "⏭️  Skipping $video (not found)"
        continue
    fi
    
    echo ""
    echo "📹 Processing: $video"
    echo "   Source: $input_file"
    
    # Convert to MP4 (H.264/AAC) - good compatibility
    mp4_file="$MEDIA_DIR/$video.mp4"
    if [ ! -f "$mp4_file" ]; then
        echo "   → Converting to MP4..."
        ffmpeg -i "$input_file" \
            -c:v libx264 \
            -crf 20 \
            -preset medium \
            -c:a aac \
            -b:a 128k \
            -movflags +faststart \
            "$mp4_file" \
            -y 2>&1 | grep -E "Duration|frame=|time=" | tail -1
        echo "   ✓ MP4 created: $(ls -lh "$mp4_file" | awk '{print $5}')"
    else
        echo "   ✓ MP4 already exists"
    fi
    
    # Convert to WebM (VP9/Opus) - better compression
    webm_file="$MEDIA_DIR/$video.webm"
    if [ ! -f "$webm_file" ]; then
        echo "   → Converting to WebM (this may take longer)..."
        ffmpeg -i "$input_file" \
            -c:v libvpx-vp9 \
            -crf 20 \
            -b:v 0 \
            -c:a libopus \
            -b:a 128k \
            "$webm_file" \
            -y 2>&1 | grep -E "Duration|frame=|time=" | tail -1
        echo "   ✓ WebM created: $(ls -lh "$webm_file" | awk '{print $5}')"
    else
        echo "   ✓ WebM already exists"
    fi
done

echo ""
echo "✅ Conversion complete!"
echo ""
echo "Size comparison:"
du -sh "$MEDIA_DIR"/*.* | sort -h
