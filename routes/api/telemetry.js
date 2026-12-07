const path = require("path");
const express = require("express");
const router = express.Router();
const telemetryController = require(path.join(__dirname, "..", "..", "controllers", "telemetriesController.js"));

router.get("/get-latest", telemetryController.getLatestTelemetry);

module.exports = router;