/**
 * Performance Monitoring Script
 * Tracks video loading, rendering performance, and memory usage
 */

const PerformanceMonitor = (() => {
    let metrics = {
        pageLoadStart: performance.now(),
        videosLoaded: {},
        fps: []
    };

    function log(label, value) {
        const time = (performance.now() - metrics.pageLoadStart).toFixed(2);
        console.log(`[${time}ms] ${label}:`, value);
    }

    function init() {
        // Monitor page load
        window.addEventListener('load', () => {
            const loadTime = performance.now() - metrics.pageLoadStart;
            log('Page Load Complete', `${loadTime.toFixed(0)}ms`);
        });

        // Monitor video loading
        document.addEventListener('play', (e) => {
            if (e.target.tagName === 'VIDEO') {
                const videoId = e.target.id || 'unknown';
                const loadTime = performance.now() - metrics.pageLoadStart;
                metrics.videosLoaded[videoId] = loadTime;
                log('Video Started Playing', `${videoId} at ${loadTime.toFixed(0)}ms`);
            }
        }, true);

        // Monitor video errors
        document.addEventListener('error', (e) => {
            if (e.target.tagName === 'VIDEO') {
                log('Video Error', e.target.id || 'unknown');
                console.error('Video error details:', e.target.error);
            }
        }, true);

        // FPS monitoring (optional, can be intensive)
        monitorFPS();

        // Network info
        if (navigator.connection) {
            const conn = navigator.connection;
            log('Network Type', conn.effectiveType);
            log('Network Speed', `${conn.downlink}Mbps`);
            log('Network Saving Data', conn.saveData);
        }

        // Memory info
        if (performance.memory) {
            setInterval(() => {
                const memory = performance.memory;
                const usedMB = (memory.usedJSHeapSize / 1048576).toFixed(2);
                const limitMB = (memory.jsHeapSizeLimit / 1048576).toFixed(2);
                if (usedMB > limitMB * 0.8) {
                    console.warn(`⚠️ High Memory Usage: ${usedMB}MB / ${limitMB}MB`);
                }
            }, 5000);
        }

        // Report metrics on page unload
        window.addEventListener('beforeunload', () => {
            const summary = {
                totalLoadTime: (performance.now() - metrics.pageLoadStart).toFixed(0) + 'ms',
                videosLoaded: Object.keys(metrics.videosLoaded).length,
                averageFPS: (metrics.fps.reduce((a, b) => a + b, 0) / metrics.fps.length).toFixed(1)
            };
            console.log('=== Performance Summary ===');
            console.table(summary);
        });
    }

    function monitorFPS() {
        let frameCount = 0;
        let lastTime = performance.now();

        function countFrames() {
            frameCount++;
            const currentTime = performance.now();
            if (currentTime >= lastTime + 1000) {
                metrics.fps.push(frameCount);
                lastTime = currentTime;
                frameCount = 0;
            }
            requestAnimationFrame(countFrames);
        }

        requestAnimationFrame(countFrames);
    }

    function getReport() {
        return {
            pageLoadTime: performance.now() - metrics.pageLoadStart,
            videosLoaded: metrics.videosLoaded,
            averageFPS: metrics.fps.length > 0 ? 
                (metrics.fps.reduce((a, b) => a + b, 0) / metrics.fps.length).toFixed(1) : 'N/A'
        };
    }

    return {
        init,
        getReport,
        log
    };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => PerformanceMonitor.init());
} else {
    PerformanceMonitor.init();
}

// Make it accessible in console
window.PerformanceMonitor = PerformanceMonitor;
