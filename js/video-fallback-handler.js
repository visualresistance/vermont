/**
 * Video Fallback Handler
 * Automatically handles video loading with fallback strategies
 * This ensures videos work even if only MOV files are available
 */

const VideoFallbackHandler = (() => {
    const DEBUG = true;

    function log(msg, data = '') {
        if (DEBUG) {
            const time = new Date().toLocaleTimeString();
            console.log(`[${time}] 🎬 ${msg}`, data);
        }
    }

    /**
     * Check which video formats are available on server
     */
    async function checkVideoAvailability(basePath) {
        const formats = [
            { ext: '.webm', type: 'video/webm' },
            { ext: '.mp4', type: 'video/mp4' },
            { ext: '.m4v', type: 'video/mp4' },
            { ext: '.mov', type: 'video/quicktime' }
        ];

        const available = [];

        for (const format of formats) {
            try {
                const response = await fetch(basePath + format.ext, { method: 'HEAD' });
                if (response.ok) {
                    available.push(format);
                    log(`✓ Found: ${format.ext}`, response.status);
                }
            } catch (err) {
                log(`✗ Not found: ${format.ext}`, err.message);
            }
        }

        return available;
    }

    /**
     * Inject proper video sources based on availability
     */
    async function fixVideoSources(videoElement) {
        if (!videoElement) return;

        const videoId = videoElement.id;
        let basePath = '';

        // Extract base path from existing source
        const existingSource = videoElement.querySelector('source');
        if (existingSource) {
            basePath = existingSource.src.replace(/\.(webm|mp4|m4v|mov)$/i, '');
        }

        if (!basePath) {
            log(`No base path found for ${videoId}`);
            return;
        }

        log(`Checking availability for: ${basePath}`);

        // Check what formats are available
        const available = await checkVideoAvailability(basePath);

        if (available.length === 0) {
            log(`❌ No video formats found for ${videoId}`);
            return;
        }

        log(`Found ${available.length} formats for ${videoId}:`, 
            available.map(f => f.ext).join(', '));

        // Clear existing sources
        videoElement.querySelectorAll('source').forEach(s => s.remove());

        // Add sources in priority order
        available.forEach(format => {
            const source = document.createElement('source');
            source.src = basePath + format.ext;
            source.type = format.type;
            videoElement.appendChild(source);
            log(`Added source: ${format.ext} (${format.type})`);
        });

        // Reload video to pick up new sources
        videoElement.load();
        log(`Loaded video element: ${videoId}`);
    }

    /**
     * Initialize fallback handler for all videos
     */
    async function init() {
        log('Initializing video fallback handler...');

        const videos = document.querySelectorAll('video');
        log(`Found ${videos.length} video elements`);

        for (const video of videos) {
            await fixVideoSources(video);
        }

        // Also handle dynamically loaded videos
        observeNewVideos();

        log('Video fallback handler initialized');
    }

    /**
     * Watch for new video elements and fix them too
     */
    function observeNewVideos() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length > 0) {
                    mutation.addedNodes.forEach((node) => {
                        if (node.tagName === 'VIDEO') {
                            log('Found new video element, fixing sources...');
                            fixVideoSources(node);
                        } else if (node.querySelectorAll) {
                            const videos = node.querySelectorAll('video');
                            videos.forEach(fixVideoSources);
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    return {
        init,
        fixVideoSources,
        checkVideoAvailability
    };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => VideoFallbackHandler.init());
} else {
    VideoFallbackHandler.init();
}

// Expose for debugging
window.VideoFallbackHandler = VideoFallbackHandler;
