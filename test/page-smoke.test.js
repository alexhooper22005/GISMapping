const assert = require("node:assert/strict");
const fs = require("node:fs");

const page = fs.readFileSync("index.html", "utf8");

assert.match(page, /<title>GIS Mapping<\/title>/);
assert.match(page, /GIS Mapping/);
assert.match(page, /Map preview/);
assert.match(page, /id="incident-form"/);
assert.match(page, /name="type"/);
assert.match(page, /name="location"/);
assert.match(page, /name="description"/);
assert.match(page, /name="priority"/);
assert.match(page, /id="incident-result"/);
assert.match(page, /No incident created yet/);
assert.match(page, /leaflet@1\.9\.4\/dist\/leaflet\.css/);
assert.match(page, /id="map-canvas"/);
assert.match(page, /id="map-coordinates"/);

console.log("Page smoke test passed.");
