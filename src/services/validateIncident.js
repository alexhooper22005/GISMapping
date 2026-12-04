const REQUIRED_FIELDS = ["type", "location", "description", "priority"];

function validateIncident(incident) {
  const errors = {};

  for (const field of REQUIRED_FIELDS) {
    if (!incident[field] || incident[field].trim() === "") {
      errors[field] = "This field is required.";
    }
  }

  if (incident.description && incident.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

if (typeof module !== "undefined") {
  module.exports = { validateIncident };
}

if (typeof window !== "undefined") {
  window.GISMapping = { validateIncident };
}
