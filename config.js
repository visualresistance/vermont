const CONFIG = {
    mapboxToken: 'pk.eyJ1IjoiYW5keS1ydXRrb3dza2kiLCJhIjoiWDJRMFVUWSJ9.iHl6Cf0M79wmHQlfP6Bk8Q',
    lotLocation: {
        lng: -118.29201360294347,
        lat: 34.021288441298374,
    },
    animation: {
        initialZoom: 10,
        finalZoom: 19,
        duration: 8000,
        transitionDelay: 1000
    }
    ,
    // Vacant land dataset settings
    showVacantLand: true,
    // Google Form for site contributions. Paste your form link here.
    // To prefill coordinates, use "Get pre-filled link" in Google Forms and copy the entry.NNN ids.
    contributeFormUrl: '',
    contributeFormEntries: { lat: '', lng: '' }, // e.g. { lat: 'entry.123456', lng: 'entry.654321' }
    vacantLandGeojson: 'assets/data/VacantLand_LA.geojson'
};