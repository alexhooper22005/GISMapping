function incidentPopupText(incident) {
  return `${incident.type} incident · ${incident.priority} priority · ${incident.location}`;
}

if (typeof module !== "undefined") {
  module.exports = { incidentPopupText };
}

if (typeof window !== "undefined") {
  window.GISMapping = window.GISMapping || {};
  window.GISMapping.incidentPopupText = incidentPopupText;
}
