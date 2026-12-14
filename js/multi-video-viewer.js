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
    // WebM is 10-20x smaller, so try it first for speed, fallback to MP4
    const videoFormats = [
        { ext: '.webm', type: 'video/webm' },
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
     * Check if video is ready to play
     */
    function checkVideoReadiness() {
        const videoIds = currentInstallation === '1' 
            ? ['video-left', 'video-center', 'video-right']
            : ['video-left-u', 'video-center-u', 'video-right-u'];

        const videos = videoIds.map(id => document.getElementById(id)).filter(v => v);
        
        const statuses = videos.map(v => ({
            id: v.id,
            readyState: v.readyState,
            readyStateName: ['HAVE_NOTHING', 'HAVE_METADATA', 'HAVE_CURRENT_DATA', 'HAVE_FUTURE_DATA', 'HAVE_ENOUGH_DATA'][v.readyState],
            buffered: v.buffered.length > 0 ? Math.round((v.buffered.end(v.buffered.length - 1) / (v.duration || 1)) * 100) + '%' : '0%',
            networkState: v.networkState,
            networkStateName: ['NETWORK_EMPTY', 'NETWORK_IDLE', 'NETWORK_LOADING', 'NETWORK_NO_SOURCE'][v.networkState]
        }));

        return statuses;
    }

    /**
     * Monitor video buffering during countdown
     */
    function monitorBuffering(installationNum, duration) {
        const startTime = Date.now();
        const statusInterval = setInterval(() => {
            if (currentInstallation !== installationNum) {
                clearInterval(statusInterval);
                return;
            }

            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            if (elapsed >= duration) {
                clearInterval(statusInterval);
                return;
            }

            const statuses = checkVideoReadiness();
            console.log(`[Monitor] ${elapsed}s:`, statuses.map(s => `${s.id}: ${s.readyStateName} (${s.buffered})`).join(' | '));
        }, 2000); // Log every 2 seconds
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
                    <button class="installation-btn" data-installation="3">
                        <span class="btn-label">Installation 3</span>
                        <span class="btn-description">Edge-to-Edge</span>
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

        // Properly evaluate template functions before inserting HTML
        const leftSources = buildVideoSources(videoSources.left);
        const centerSources = buildVideoSources(videoSources.center);
        const rightSources = buildVideoSources(videoSources.right);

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
                        <video id="video-left" class="panel-video" loop playsinline preload="auto">
                            ${leftSources}
                            Your browser does not support video.
                        </video>
                    </div>
                    <div class="video-panel panel-center">
                        <video id="video-center" class="panel-video" loop playsinline preload="auto">
                            ${centerSources}
                            Your browser does not support video.
                        </video>
                    </div>
                    <div class="video-panel panel-right">
                        <video id="video-right" class="panel-video" loop playsinline preload="auto">
                            ${rightSources}
                            Your browser does not support video.
                        </video>
                    </div>
                </div>

                <div class="video-stage installation-2" style="display: none;">
                    <div class="u-room-container">
                        <div class="u-room-left">
                            <video id="video-left-u" class="panel-video" loop playsinline preload="auto">
                                ${leftSources}
                                Your browser does not support video.
                            </video>
                        </div>
                        <div class="u-room-center">
                            <video id="video-center-u" class="panel-video" loop playsinline preload="auto">
                                ${centerSources}
                                Your browser does not support video.
                            </video>
                        </div>
                        <div class="u-room-right">
                            <video id="video-right-u" class="panel-video" loop playsinline preload="auto">
                                ${rightSources}
                                Your browser does not support video.
                            </video>
                        </div>
                    </div>
                </div>

                <div class="video-stage installation-3" style="display: none;">
                    <div class="three-video-container">
                        <!-- Center Video (Opaque, straight edges) - RENDER FIRST (behind) -->
                        <div class="three-video-layer video-center">
                            <video id="video-center-3" loop playsinline preload="auto" crossOrigin="anonymous">
                                ${centerSources}
                                Your browser does not support video.
                            </video>
                        </div>
                        <!-- Left Video (Far Left, with transparency) - RENDER ON TOP -->
                        <div class="three-video-layer video-left">
                            <video id="video-left-3" loop playsinline preload="auto" crossOrigin="anonymous">
                                ${leftSources}
                                Your browser does not support video.
                            </video>
                        </div>
                        <!-- Right Video (Far Right, with transparency) - RENDER ON TOP -->
                        <div class="three-video-layer video-right">
                            <video id="video-right-3" loop playsinline preload="auto" crossOrigin="anonymous">
                                ${rightSources}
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
     * Start and manage loading countdown timer with video buffering
     */
    function startLoadingCountdown(duration = 8) {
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
                
                // Trigger playback callback when countdown completes
                if (window.startPlaybackCallback) {
                    console.log('[Countdown] Complete! Starting video playback');
                    window.startPlaybackCallback();
                }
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

        // Update title and display correct installation
        if (installationNum === '1') {
            title.textContent = 'Installation 1: Linear View';
            document.querySelector('.installation-1').style.display = 'flex';
            document.querySelector('.installation-2').style.display = 'none';
            document.querySelector('.installation-3').style.display = 'none';
        } else if (installationNum === '2') {
            title.textContent = 'Installation 2: U-Shaped Room';
            document.querySelector('.installation-1').style.display = 'none';
            document.querySelector('.installation-2').style.display = 'flex';
            document.querySelector('.installation-3').style.display = 'none';
        } else if (installationNum === '3') {
            title.textContent = 'Installation 3: Edge-to-Edge Immersive';
            document.querySelector('.installation-1').style.display = 'none';
            document.querySelector('.installation-2').style.display = 'none';
            document.querySelector('.installation-3').style.display = 'flex';
        }

        // Start countdown and load videos - increased to 15 seconds for robust buffering
        startLoadingCountdown(15);
        monitorBuffering(installationNum, 15);  // Monitor buffering during countdown
        playVideos(installationNum);
        setupAudio(installationNum);
    }

    /**
     * Play all videos - ultra-simple for maximum compatibility
     */
    function playVideos(installationNum) {
        const videoIds = installationNum === '1' 
            ? ['video-left', 'video-center', 'video-right']
            : installationNum === '2'
            ? ['video-left-u', 'video-center-u', 'video-right-u']
            : ['video-left-3', 'video-center-3', 'video-right-3'];

        const videos = videoIds.map(id => {
            const el = document.getElementById(id);
            if (!el) {
                console.error(`[PlayVideos] Element with id "${id}" not found`);
            }
            return el;
        }).filter(v => v);
        
        if (!videos.length) {
            console.error('[MultiVideoViewer] No videos found for installation', installationNum);
            return;
        }

        console.log(`[PlayVideos] Setting up ${videos.length} videos for installation ${installationNum}`);

        // Ensure all videos are ready for playback
        videos.forEach((video, idx) => {
            try {
                // Reset to start
                video.currentTime = 0;
                
                // For Installation 3, all videos should be unmuted
                if (installationNum === '3') {
                    video.muted = false;
                } else {
                    video.muted = false;
                }
                video.volume = 1.0;
                
                // Allow loading
                video.crossOrigin = 'anonymous';
                
                // Start preload immediately
                if (video.load) {
                    video.load();
                }
                
                console.log(`[PlayVideos] Video ${idx} (${video.id}): setup complete, muted=${video.muted}, volume=${video.volume}`);
            } catch (err) {
                console.error(`[PlayVideos] Error setting up video ${idx}:`, err);
            }
        });

        // Replace the callback to start playback when countdown finishes
        window.startPlaybackCallback = () => {
            console.log(`[Playback] Countdown finished! Starting ${videos.length} videos`);
            
            // Check video status before playing
            videos.forEach((video, idx) => {
                const readyState = ['NOTHING', 'METADATA', 'CURRENT', 'FUTURE', 'ENOUGH'][video.readyState] || 'UNKNOWN';
                console.log(`[Playback] Video ${idx} (${video.id}): readyState=${readyState}, duration=${video.duration}s, canPlay=${!video.paused}`);
            });
            
            // Reset all to start
            videos.forEach(video => {
                video.currentTime = 0;
            });

            // Wait just a tiny bit for the DOM to settle, then play all at once
            setTimeout(() => {
                // Set all videos to same currentTime first
                videos.forEach(video => {
                    video.currentTime = 0;
                });
                
                // Then start all simultaneously
                videos.forEach((video, idx) => {
                    console.log(`[Playback] Starting video ${idx}: ${video.id}, muted=${video.muted}`);
                    
                    // Add event listeners to monitor playback
                    video.addEventListener('ended', () => {
                        console.log(`[Playback] Video ${video.id} ended, should loop`);
                    });
                    
                    video.addEventListener('play', () => {
                        console.log(`[Playback] Video ${video.id} playing, currentTime=${video.currentTime.toFixed(2)}, muted=${video.muted}`);
                    });
                    
                    video.addEventListener('pause', () => {
                        console.log(`[Playback] Video ${video.id} paused at currentTime=${video.currentTime.toFixed(2)}`);
                    });
                    
                    // Add audio track event listener
                    video.addEventListener('audioprocess', () => {
                        // Monitor for audio dropouts
                    });
                    
                    const playPromise = video.play();
                    if (playPromise !== undefined) {
                        playPromise
                            .then(() => {
                                console.log(`[Playback] ✓ ${video.id} playing successfully, muted=${video.muted}`);
                            })
                            .catch(err => {
                                console.error(`[Playback] ✗ ${video.id} failed: ${err.name} - ${err.message}`);
                                // Try again after a short delay
                                setTimeout(() => {
                                    console.log(`[Playback] Retrying ${video.id}`);
                                    video.play().catch(e2 => console.error(`[Playback] Retry failed for ${video.id}:`, e2.message));
                                }, 500);
                            });
                    }
                });
            }, 50);

            // Set up minimal sync - only for Installations 1 & 2
            // Installation 3 videos should stay naturally synchronized
            if (installationNum !== '3') {
                if (syncInterval) clearInterval(syncInterval);
                
                syncInterval = setInterval(() => {
                    // Stop syncing if we switched installations
                    if (currentInstallation !== installationNum) {
                        clearInterval(syncInterval);
                        return;
                    }

                    // Only try to sync if the first video is playing
                    if (videos.length > 0 && !videos[0].paused) {
                        const primaryTime = videos[0].currentTime;
                        
                        // Check other videos
                        for (let i = 1; i < videos.length; i++) {
                            const drift = Math.abs(videos[i].currentTime - primaryTime);
                            
                            // Only correct if drift is more than 1 second
                            if (drift > 1.0) {
                                console.warn(`[Sync] Video ${i} (${videos[i].id}) way out of sync (drift=${drift.toFixed(2)}s), correcting`);
                                videos[i].currentTime = primaryTime;
                            }
                        }
                    }
                }, 3000); // Check every 3 seconds
            }
        };
    }

    /**
     * Setup spatial audio with Web Audio API
     */
    function setupAudio(installationNum) {
        console.log(`[Audio] SETUP CALLED for Installation ${installationNum}`);
        
        const videoIds = installationNum === '1' 
            ? ['video-left', 'video-center', 'video-right']
            : installationNum === '2'
            ? ['video-left-u', 'video-center-u', 'video-right-u']
            : ['video-left-3', 'video-center-3', 'video-right-3'];

        const videos = videoIds.map(id => {
            const el = document.getElementById(id);
            if (!el) console.log(`[Audio] Video NOT FOUND: ${id}`);
            return el;
        }).filter(v => v);
        
        if (!videos.length) {
            console.log('[Audio] No videos found, skipping audio setup');
            return;
        }

        console.log('[Audio] Setting up audio for', videos.length, 'videos:', videos.map(v => v.id).join(', '));

        // For Installation 3, unmute ALL videos
        if (installationNum === '3') {
            videos.forEach((video, idx) => {
                video.muted = false;
                video.volume = 1.0;
                console.log(`[Audio] ${video.id} -> muted=false, volume=1.0`);
            });
            console.log(`[Audio] Installation 3 audio setup complete - ALL VIDEOS UNMUTED`);
            return;
        }

        // For Installations 1 & 2, try to use Web Audio API
        try {
            if (!window.audioContext) {
                window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                console.log('[Audio] Created new AudioContext, state:', window.audioContext.state);
            } else {
                console.log('[Audio] Using existing AudioContext, state:', window.audioContext.state);
            }
        } catch (err) {
            console.warn('[Audio] Web Audio API not available:', err.message);
            console.log('[Audio] Videos will play their native audio');
            return;
        }

        const ctx = window.audioContext;

        // Try to resume the context (browsers require user interaction)
        if (ctx.state === 'suspended') {
            console.log('[Audio] Context suspended, attempting resume');
            ctx.resume()
                .then(() => console.log('[Audio] Context resumed'))
                .catch(err => console.warn('[Audio] Could not resume context:', err.message));
        }

        // Connect all videos through the audio context
        videos.forEach((video, idx) => {
            try {
                // Check if already connected
                if (video.dataset.audioConnected === 'true') {
                    console.log(`[Audio] ${video.id} already connected`);
                    return;
                }

                const source = ctx.createMediaElementAudioSource(video);
                const gain = ctx.createGain();
                
                // Set channel-specific gains
                if (idx === 0) {
                    // Left channel
                    gain.gain.value = 0.8;
                    audioGains.left = gain;
                    console.log(`[Audio] ${video.id} (LEFT) connected, gain=0.8`);
                } else if (idx === 1) {
                    // Center channel
                    gain.gain.value = 1.0;
                    audioGains.center = gain;
                    console.log(`[Audio] ${video.id} (CENTER) connected, gain=1.0`);
                } else {
                    // Right channel
                    gain.gain.value = 0.8;
                    audioGains.right = gain;
                    console.log(`[Audio] ${video.id} (RIGHT) connected, gain=0.8`);
                }

                source.connect(gain);
                gain.connect(ctx.destination);
                video.dataset.audioConnected = 'true';
                
            } catch (err) {
                console.warn(`[Audio] Could not set up Web Audio for ${video.id}:`, err.message);
                console.log(`[Audio] ${video.id} will use native audio playback`);
            }
        });

        // Setup audio control listener
        const audioToggle = document.getElementById('audio-toggle');
        if (audioToggle) {
            // Remove any existing listeners
            audioToggle.removeEventListener('change', audioToggle._changeHandler);
            
            // Add new listener
            audioToggle._changeHandler = (e) => {
                console.log('[Audio] Mix changed to:', e.target.value);
                applyAudioMix(e.target.value);
            };
            audioToggle.addEventListener('change', audioToggle._changeHandler);
            
            console.log('[Audio] Audio control listener set up');
        }

        // Apply default mix (all channels)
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
        // Pause all videos regardless of class
        const allVideos = document.querySelectorAll('video');
        allVideos.forEach(v => {
            console.log(`[goToMenu] Pausing ${v.id}`);
            v.pause();
            v.currentTime = 0;
        });
        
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
