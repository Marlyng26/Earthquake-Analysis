var queryUrl = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson";

var map = L.map("map").setView([25, -60], 2);
var streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Imagery &copy; Esri and its imagery providers"
});
var earthquakes = L.geoJSON(null, {
  pointToLayer: function (feature, latlng) {
    var depth = feature.geometry.coordinates[2];
    var magnitude = feature.properties.mag;
    return L.circleMarker(latlng, {
      radius: Math.max(3, (magnitude || 0) * 3),
      color: "#333",
      weight: 1,
      fillColor: depth > 25 ? "red" : depth > 15 ? "yellow" : "green",
      fillOpacity: 0.75
    });
  },
  onEachFeature: function (feature, layer) {
    var popup = document.createElement("div");
    var title = document.createElement("strong");
    title.textContent = feature.properties.place || "Location unavailable";
    popup.appendChild(title);
    popup.appendChild(document.createElement("br"));
    var magnitude = feature.properties.mag;
    popup.appendChild(document.createTextNode("Magnitude: " + (magnitude == null ? "unknown" : magnitude)));
    popup.appendChild(document.createElement("br"));
    popup.appendChild(document.createTextNode("Depth: " + feature.geometry.coordinates[2] + " km"));
    layer.bindPopup(popup);
  }
}).addTo(map);

L.control.layers({"Street map": streets, "Satellite": satellite}, {"Earthquakes": earthquakes}).addTo(map);
d3.json(queryUrl).then(function (data) {
  earthquakes.addData(data);
}).catch(function () {
  document.getElementById("feed-status").textContent = "The USGS feed could not be loaded. Refresh to try again.";
});
