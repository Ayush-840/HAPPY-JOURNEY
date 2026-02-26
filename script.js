// ==========================================
// HAPPYJOURNEY INTERACTIVE SCRIPT
// This file controls the animations and interactive map on our website.
// ==========================================

// This tells the browser: "Wait until the webpage is completely loaded before running this code."
document.addEventListener('DOMContentLoaded', () => {

    // 1. MAKE THE NAVBAR BACKGROUND CHANGE WHEN WE SCROLL DOWN
    const navbar = document.getElementById('navbar');

    // Listen for anytime someone scrolls the page...
    window.addEventListener('scroll', () => {
        // If they scroll down more than 50 pixels...
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled'); // Add a dark background
        } else {
            navbar.classList.remove('scrolled'); // Make it transparent again
        }
    });

    // 2. START UP THE INTERACTIVE WORLD MAP
    initMap();
});

// A function that handles all the setup for our global map section
function initMap() {

    // First, find the empty spot on the page where the map should go
    const mapContainer = document.getElementById('worldMap');

    // If that spot doesn't exist, just stop here (prevents errors)
    if (!mapContainer) return;

    // Create the map and define the center of the screen (around Europe/Atlantic)
    // Zoom level is 3, so we see most of the world.
    const map = L.map('worldMap', {
        zoomControl: false,        // Hide the +/- zoom buttons
        attributionControl: false  // Hide the tiny text credits
    }).setView([40.0, -15.0], 3);

    // Load a beautiful "Dark Mode" style map skin from CartoDB
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        minZoom: 2,
        maxZoom: 6,
        ext: 'png'
    }).addTo(map);

    // ==========================================
    // DRAWING DOTS AND LINES ON THE MAP
    // ==========================================

    // A helper function to create a glowing dot for a city
    const createGlowingIcon = (color) => {
        return L.divIcon({
            className: 'custom-div-icon',
            // Writing some CSS directly here to make a shiny circle
            html: `<div style="
                width: 14px; 
                height: 14px; 
                background: ${color}; 
                border-radius: 50%; 
                box-shadow: 0 0 15px ${color}, 0 0 30px ${color}; 
                transform: translate(-50%, -50%);
                border: 2px solid white;
            "></div>`
        });
    };

    // Our theme colors
    const primaryColor = '#06b6d4';   // A bright cyan/blue
    const secondaryColor = '#8b5cf6'; // A bright violet/purple

    // A list of major cities we want to highlight on our map
    const destinations = [
        { coords: [40.7128, -74.0060], color: primaryColor },   // New York
        { coords: [51.5074, -0.1278], color: primaryColor },    // London
        { coords: [48.8566, 2.3522], color: secondaryColor },   // Paris
        { coords: [25.2048, 55.2708], color: primaryColor },    // Dubai
        { coords: [35.6762, 139.6503], color: secondaryColor }, // Tokyo
    ];

    // Take each city from the list above and draw its glowing dot on the map
    destinations.forEach(city => {
        L.marker(city.coords, { icon: createGlowingIcon(city.color) }).addTo(map);
    });

    // A helper function to draw a dotted connecting line between two cities
    const drawRoute = (startLocation, endLocation, color) => {
        L.polyline([startLocation, endLocation], {
            color: color,
            weight: 2,         // How thick the line is
            opacity: 0.7,      // Make it slightly see-through
            dashArray: '8, 8'  // Make it a dotted line instead of solid
        }).addTo(map);
    };

    // Draw the routes between our major cities to show "AI predictive paths"
    drawRoute([40.7128, -74.0060], [51.5074, -0.1278], '#8b5cf6'); // NYC to London
    drawRoute([51.5074, -0.1278], [48.8566, 2.3522], '#06b6d4');   // London to Paris
    drawRoute([48.8566, 2.3522], [25.2048, 55.2708], '#8b5cf6');   // Paris to Dubai
    drawRoute([25.2048, 55.2708], [35.6762, 139.6503], '#06b6d4'); // Dubai to Tokyo

    // Lock the map so the user doesn't accidentally scroll or drag it out of view.
    // It is meant to be pretty background art!
    map.dragging.disable();
    map.touchZoom.disable();
    map.doubleClickZoom.disable();
    map.scrollWheelZoom.disable();
    map.boxZoom.disable();
    map.keyboard.disable();
}
