const assert = require("node:assert/strict");
const { incidentPopupText } = require("../src/ui/incidentPopup.js");

assert.equal(
  incidentPopupText({
    type: "Medical",
    location: "120 Main Street",
    priority: "High",
  }),
  "Medical incident · High priority · 120 Main Street",
);

console.log("Incident popup test passed.");
