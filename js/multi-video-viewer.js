/**
 * Multi-Video Viewer - Immersive 3-panel video experience
 * Supports Installation 1 (linear) and Installation 2 (U-shaped room)
 * Optimized for performance with progressive loading and countdown timer
 */

const MultiVideoViewer = (() => {
    let currentInstallation = null;
    let isFullscreen = false;
    let audioContexts = {
        center: null,
        left: null,
        right: null
    };
    let audioGains = {
        center: null,
        left: null,
        right: null
    };
    let syncInterval = null;
    let loadingCountdown = null;
    let videosLoadingStatus = {};

    // Use base paths without extension for flexible format serving
    const videoSources = {
        center: 'assets/media/Video_CENTER',
        left: 'assets/media/Video_LEFT',
        right: 'assets/media/Video_RIGHT'
    };

    // Video format priority (fastest/most compatible first)
    const videoFormats = [
        { ext: '.webm', type: 'video/webm;codecs="vp9,opus"' },
        { ext: '.mp4', type: 'video/mp4' },
        { ext: '.m4v', type: 'video/mp4' },
        { ext: '.mov', type: 'video/quicktime' }
    ];

    /**
     * Build video source elements with format priority
     */
    function buildVideoSources(baseUrl) {
        return videoFormats.map(fmt => 
            `<source src="${baseUrl}${fmt.ext}" type="${fmt.type}">`
        ).join('\n');
    }

    /**
     * Initialize the multi-video viewer
     */
    function init() {
        const container = document.getElementById('multi-video-container');
        if (!container) return;

        createInstallationSelector();
        createVideoContainers();
        setupEventListeners();
    }

    /**
     * Create the installation selection UI
     */
    function createInstallationSelector() {
        const container = document.getElementById('multi-video-container');
        
        let selector = container.querySelector('.installation-selector');
        if (selector) {
            selector.style.display = 'flex';
            return;
        }

        selector = document.createElement('div');
        selector.className = 'installation-selector';
        selector.innerHTML = `
            <div class="selector-content">
                <div class="selector-title">Choose Your Experience</div>
                <div class="selector-buttons">
                    <button class="installation-btn" data-installation="1">
                        <span class="btn-label">Installation 1</span>
                        <span class="btn-description">Linear View</span>
                    </button>
                    <button class="installation-btn" data-installation="2">
                        <span class="btn-label">Installation 2</span>
                        <span class="btn-description">U-Shaped Room</span>
                    </button>
                </div>
                <div class="selector-hint">Select an installation to begin</div>
            </div>
        `;

        container.appendChild(selector);

        selector.querySelectorAll('.installation-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const installation = e.currentTarget.getAttribute('data-installation');
                loadInstallation(installation);
            });
        });
    }

    /**
     * Create video containers structure with countdown UI
     */
    function createVideoContainers() {
        const container = document.getElementById('multi-video-container');
        
        let viewer = container.querySelector('.multi-video-viewer');
        if (viewer) return;

        viewer = document.createElement('div');
        viewer.className = 'multi-video-viewer';
        viewer.style.display = 'none';

        viewer.innerHTML = `
            <div class="video-viewer-header">
                <button class="viewer-btn home-btn" title="Return to menu">← Menu</button>
                <div class="installation-title">Installation 1: Linear View</div>
                <button class="viewer-btn fullscreen-btn" title="Toggle fullscreen">⛶</button>
            </div>
            
            <div class="loading-countdown" id="loading-countdown" style="display: none;">
                <div class="countdown-content">
                    <div class="countdown-text">Loading videos</div>
                    <div class="countdown-timer">
                        <span class="timer-value" id="timer-value">0</span><span class="timer-unit">s</span>
                    </div>
                    <div class="countdown-bar">
                        <div class="countdown-progress" id="countdown-progress"></div>
                    </div>
                    <div class="countdown-status" id="countdown-status">Buffering video streams...</div>
                </div>
            </div>
            
            <div class="viewer-content">
                <div class="video-stage installation-1">
                    <div class="video-panel panel-left">
                        <video id="video-left" class="panel-video" loop muted playsinline preload="auto">
                            ${buildVideoSources(videoSources.left)}
                            Your browser does not support video.
                        </video>
                    </div>
                    <div class="video-panel panel-center">
                        <video id="video-center" class="panel-video" loop muted playsinline preload="auto">
                            ${buildVideoSources(videoSources.center)}
                            Your browser does not support video.
                        </video>
                    </div>
                    <div class="video-panel panel-right">
                        <video id="video-right" class="panel-video" loop muted playsinline preload="auto">
                            ${buildVideoSources(videoSources.right)}
                            Your browser does not support video.
                        </video>
                    </div>
                </div>

                <div class="video-stage installation-2" style="display: none;">
                    <div class="u-room-container">
                        <div class="u-room-left">
                            <video id="video-left-u" class="panel-video" loop muted playsinline preload="auto">
                                ${buildVideoSources(videoSources.left)}
                                Your browser does not support video.
                            </video>
                        </div>
                        <div class="u-room-center">
                            <video id="video-center-u" class="panel-video" loop muted playsinline preload="auto">
                                ${buildVideoSources(videoSources.center)}
                                Your browser does not support video.
                            </video>
                        </div>
                        <div class="u-room-right">
                            <video id="video-right-u" class="panel-video" loop muted playsinline preload="auto">
                                ${buildVideoSources(videoSources.right)}
                                Your browser does not support video.
                            </video>
                        </div>
                    </div>
                </div>
            </div>

            <div class="audio-control">
                <label for="audio-toggle">Audio Mix:</label>
                <select id="audio-toggle">
                    <option value="all">All Channels</option>
                    <option value="stereo">Stereo Pair (L/R)</option>
                    <option value="center">Center Only</option>
                </select>
            </div>
        `;

        container.appendChild(viewer);
    }

    /**
     * Start and manage loading countdown timer
     */
    function startLoadingCountdown(duration = 10) {
        const countdownEl = document.getElementById('loading-countdown');
        const timerValue = document.getElementById('timer-value');
        const progressBar = document.getElementById('countdown-progress');
        const statusText = document.getElementById('countdown-status');

        if (!countdownEl) return;

        countdownEl.style.display = 'flex';
        let elapsed = 0;
        const startTime = Date.now();

        if (loadingCountdown) clearInterval(loadingCountdown);

        loadingCountdown = setInterval(() => {
            const now = Date.now();
            elapsed = Math.floor((now - startTime) / 1000);
            const remaining = Math.max(0, duration - elapsed);

            timerValue.textContent = remaining;
            const progress = (elapsed / duration) * 100;
            progressBar.style.width = Math.min(progress, 100) + '%';

            // Update status text based on progress
            if (elapsed < duration * 0.3) {
                statusText.textContent = 'Buffering video streams...';
            } else if (elapsed < duration * 0.7) {
                statusText.textContent = 'Processing video data...';
            } else {
                statusText.textContent = 'Ready to play!';
            }

            if (remaining === 0 || elapsed >= duration) {
                clearInterval(loadingCountdown);
                countdownEl.style.display = 'none';
            }
        }, 100);
    }

    /**
     * Load a specific installation
     */
    function loadInstallation(installationNum) {
        currentInstallation = installationNum;
        const selector = document.querySelector('.installation-selector');
        const viewer = document.querySelector('.multi-video-viewer');
        const title = document.querySelector('.installation-title');

        // Hide selector, show viewer
        if (selector) selector.style.display = 'none';
        if (viewer) {
            viewer.style.display = 'flex';
            viewer.classList.add('active');
        }

        // Update title
        if (installationNum === '1') {
            title.textContent = 'Installation 1: Linear View';
            document.querySelector('.installation-1').style.display = 'flex';
            document.querySelector('.installation-2').style.display = 'none';
        } else {
            title.textContent = 'Installation 2: U-Shaped Room';
            document.querySelector('.installation-1').style.display = 'none';
            document.querySelector('.installation-2').style.display = 'flex';
        }

        // Start countdown and load videos
        startLoadingCountdown(8);
        playVideos(installationNum);
        setupAudio(installationNum);
    }

    /**
     * Play all videos synchronized
     */
    function playVideos(installationNum) {
        const videoIds = installationNum === '1' 
            ? ['video-left', 'video-center', 'video-right']
            : ['video-left-u', 'video-center-u', 'video-right-u'];

        const videos = videoIds.map(id => document.getElementById(id)).filter(v => v);
        
        if (!videos.length) return;

        // Reset to start
        videos.forEach(video => {
            video.currentTime = 0;
            videosLoadingStatus[video.id] = 'loading';
        });

        // Start preloading
        setTimeout(() => {
            videos.forEach(video => {
                video.play().catch(err => console.log('Video play error:', err));
            });
        }, 100);

        // Clear any existing sync interval
        if (syncInterval) clearInterval(syncInterval);

        // Periodic sync check to prevent drift
        syncInterval = setInterval(() => {
            if (currentInstallation !== installationNum) {
                clearInterval(syncInterval);
                return;
            }

            if (videos.length > 0 && videos[0].currentTime > 0) {
                const refTime = videos[0].currentTime;
                videos.forEach((video, idx) => {
                    if (idx > 0 && Math.abs(video.currentTime - refTime) > 0.15) {
                        video.currentTime = refTime;
                    }
                });
            }
        }, 500);
    }

    /**
     * Setup spatial audio with Web Audio API
     */
    function setupAudio(installationNum) {
        const videoIds = installationNum === '1' 
            ? ['video-left', 'video-center', 'video-right']
            : ['video-left-u', 'video-center-u', 'video-right-u'];

        const videos = videoIds.map(id => document.getElementById(id)).filter(v => v);
        
        if (!videos.length) return;

        // Create Web Audio API context if not exists
        if (!window.audioContext) {
            try {
                window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (err) {
                console.log('Web Audio API not available:', err);
                return;
            }
        }

        const ctx = window.audioContext;

        // Resume audio context if suspended (required by browsers)
        if (ctx.state === 'suspended') {
            ctx.resume().catch(err => console.log('Audio context resume error:', err));
        }

        videos.forEach((video, idx) => {
            try {
                const source = ctx.createMediaElementAudioSource(video);
                const gain = ctx.createGain();
                
                // Set initial gains based on spatial position
                if (idx === 0) {
                    gain.gain.value = 0.8;
                    audioGains.left = gain;
                } else if (idx === 1) {
                    gain.gain.value = 1.0;
                    audioGains.center = gain;
                } else {
                    gain.gain.value = 0.8;
                    audioGains.right = gain;
                }

                source.connect(gain);
                gain.connect(ctx.destination);
            } catch (err) {
                console.log('Audio setup error for video', idx, ':', err);
            }
        });

        // Setup audio control listener
        const audioToggle = document.getElementById('audio-toggle');
        if (audioToggle) {
            audioToggle.removeEventListener('change', null);
            audioToggle.addEventListener('change', (e) => {
                applyAudioMix(e.target.value);
            });
        }

        // Apply default mix
        applyAudioMix('all');
    }

    /**
     * Apply audio mixing preset
     */
    function applyAudioMix(mixType) {
        switch (mixType) {
            case 'stereo':
                if (audioGains.left) audioGains.left.gain.value = 1.0;
                if (audioGains.center) audioGains.center.gain.value = 0;
                if (audioGains.right) audioGains.right.gain.value = 1.0;
                break;
            case 'center':
                if (audioGains.left) audioGains.left.gain.value = 0;
                if (audioGains.center) audioGains.center.gain.value = 1.0;
                if (audioGains.right) audioGains.right.gain.value = 0;
                break;
            case 'all':
            default:
                if (audioGains.left) audioGains.left.gain.value = 0.8;
                if (audioGains.center) audioGains.center.gain.value = 1.0;
                if (audioGains.right) audioGains.right.gain.value = 0.8;
        }
    }

    /**
     * Setup event listeners
     */
    function setupEventListeners() {
        const homeBtn = document.querySelector('.home-btn');
        if (homeBtn) {
            homeBtn.addEventListener('click', goToMenu);
        }

        const fullscreenBtn = document.querySelector('.fullscreen-btn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', toggleFullscreen);
        }

        document.addEventListener('fullscreenchange', () => {
            isFullscreen = !!document.fullscreenElement;
        });

        document.addEventListener('keydown', (e) => {
            if (currentInstallation === null) return;
            if (e.key === 'Escape') {
                goToMenu();
            }
        });
    }

    /**
     * Go back to installation menu
     */
    function goToMenu() {
        const videos = document.querySelectorAll('.panel-video');
        videos.forEach(v => v.pause());
        
        if (syncInterval) {
            clearInterval(syncInterval);
            syncInterval = null;
        }

        if (loadingCountdown) {
            clearInterval(loadingCountdown);
            const countdownEl = document.getElementById('loading-countdown');
            if (countdownEl) countdownEl.style.display = 'none';
        }

        const selector = document.querySelector('.installation-selector');
        const viewer = document.querySelector('.multi-video-viewer');
        const vermonView = document.getElementById('vermont-view');
        
        if (selector) selector.style.display = 'flex';
        if (viewer) {
            viewer.style.display = 'none';
            viewer.classList.remove('active');
        }
        if (vermonView) vermonView.style.display = 'flex';

        currentInstallation = null;
    }

    /**
     * Toggle fullscreen mode
     */
    function toggleFullscreen() {
        const container = document.getElementById('multi-video-container');
        
        if (!document.fullscreenElement) {
            container.requestFullscreen().catch(err => {
                console.log('Fullscreen request failed:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    return {
        init,
        loadInstallation,
        goToMenu
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    MultiVideoViewer.init();
});
