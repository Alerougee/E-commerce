const myLat = 45.551306;
const myLng = 9.020750;

var map = L.map('map', {
    scrollWheelZoom: true
}).setView([myLat, myLng], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

L.marker([myLat, myLng]).addTo(map)
    .bindPopup('<b>Rouge E-commerce</b><br>Sede Operativa e Amministrativa <br>sede principale')
    .openPopup();