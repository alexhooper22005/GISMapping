const form = document.querySelector("#incident-form");
const status = document.querySelector("#form-status");
const resultCard = document.querySelector("#incident-result");
const emptyResult = resultCard.querySelector(".empty-result");
const resultDetails = resultCard.querySelector(".result-details");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const incident = Object.fromEntries(formData.entries());
  const result = window.GISMapping.validateIncident(incident);

  document.querySelectorAll(".field-error").forEach((element) => {
    element.textContent = "";
  });

  if (!result.valid) {
    Object.entries(result.errors).forEach(([field, message]) => {
      document.querySelector(`[data-error-for="${field}"]`).textContent = message;
    });
    status.textContent = "Please review the highlighted fields.";
    return;
  }

  status.textContent = `Incident ready: ${incident.type} at ${incident.location}.`;
  resultCard.classList.add("has-incident");
  emptyResult.hidden = true;
  resultDetails.hidden = false;
  document.querySelector("#result-type").textContent = incident.type;
  document.querySelector("#result-location").textContent = incident.location;
  document.querySelector("#result-description").textContent = incident.description;
  document.querySelector("#result-priority").textContent = incident.priority;
  window.GISMappingMap.showIncident(incident);
  form.reset();
});
