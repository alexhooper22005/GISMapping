const map = L.map("map-canvas").setView([39.8283, -98.5795], 4);
let incidentMarker;

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

map.on("click", (event) => {
  const { lat, lng } = event.latlng;

  if (incidentMarker) {
    incidentMarker.setLatLng(event.latlng);
  } else {
    incidentMarker = L.marker(event.latlng).addTo(map);
  }

  incidentMarker.bindPopup("Practice incident location").openPopup();
  document.querySelector("#map-coordinates").textContent =
    `Marker: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
});

window.GISMappingMap = {
  showIncident(incident) {
    if (!incidentMarker) {
      incidentMarker = L.marker(map.getCenter()).addTo(map);
    }

    const popupContent = document.createElement("div");
    popupContent.textContent = window.GISMapping.incidentPopupText(incident);
    incidentMarker.bindPopup(popupContent).openPopup();
  },
};
