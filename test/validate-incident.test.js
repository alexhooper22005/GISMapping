const assert = require("node:assert/strict");
const { validateIncident } = require("../src/services/validateIncident.js");

const validIncident = {
  type: "Medical",
  location: "120 Main Street",
  description: "Person needs assistance.",
  priority: "High",
};

assert.deepEqual(validateIncident(validIncident), { valid: true, errors: {} });

const invalidIncident = validateIncident({
  type: "",
  location: "",
  description: "Short",
  priority: "",
});

assert.equal(invalidIncident.valid, false);
assert.deepEqual(Object.keys(invalidIncident.errors).sort(), [
  "description",
  "location",
  "priority",
  "type",
]);

console.log("Incident validation tests passed.");
