// Create section: drop a pin on a vacant site, then contribute via Google Form.
window.CreateMap = {
    map: null,
    marker: null,

    show() {
        if (this.map) {
            this.map.resize();
            return;
        }
        mapboxgl.accessToken = CONFIG.mapboxToken;
        this.map = new mapboxgl.Map({
            container: 'create-map',
            style: 'mapbox://styles/mapbox/satellite-streets-v12',
            center: [-118.2437, 34.0522],
            zoom: 10,
            attributionControl: false
        });
        this.map.addControl(new mapboxgl.NavigationControl(), 'top-left');
        this.map.addControl(new mapboxgl.GeolocateControl({ trackUserLocation: false }), 'top-left');
        this.map.on('click', (e) => this.setPin(e.lngLat));
        document.getElementById('create-clear').addEventListener('click', () => this.clearPin());
    },

    setPin(lngLat) {
        if (!this.marker) {
            this.marker = new mapboxgl.Marker({ color: '#ff4d2e', draggable: true })
                .setLngLat(lngLat)
                .addTo(this.map);
            this.marker.on('dragend', () => this.updatePanel(this.marker.getLngLat()));
        } else {
            this.marker.setLngLat(lngLat);
        }
        this.updatePanel(lngLat);
    },

    clearPin() {
        if (this.marker) {
            this.marker.remove();
            this.marker = null;
        }
        this.updatePanel(null);
    },

    updatePanel(lngLat) {
        const coords = document.getElementById('create-coords');
        const link = document.getElementById('create-contribute');
        if (!lngLat) {
            coords.textContent = 'No pin placed yet.';
            link.classList.add('disabled');
            link.setAttribute('aria-disabled', 'true');
            link.href = '#';
            return;
        }
        const lat = lngLat.lat.toFixed(6);
        const lng = lngLat.lng.toFixed(6);
        coords.textContent = `${lat}, ${lng}`;
        link.href = this.formUrl(lat, lng);
        if (CONFIG.contributeFormUrl) {
            link.classList.remove('disabled');
            link.removeAttribute('aria-disabled');
        } else {
            coords.textContent += ' (set CONFIG.contributeFormUrl to enable the form link)';
        }
    },

    formUrl(lat, lng) {
        if (!CONFIG.contributeFormUrl) return '#';
        const entries = CONFIG.contributeFormEntries || {};
        const url = new URL(CONFIG.contributeFormUrl);
        if (entries.lat && entries.lng) {
            url.searchParams.set('usp', 'pp_url');
            url.searchParams.set(entries.lat, lat);
            url.searchParams.set(entries.lng, lng);
        }
        return url.toString();
    }
};
