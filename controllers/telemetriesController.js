const path = require("path");
const Telemetry = require(path.join(__dirname, "..", "models", "Telemetry"));

const getLatestTelemetry = async (req, res) => {
   const { robotId } = req.query;
   try {
      const latestTelemetry = await Telemetry.findOne({ robotId: robotId }).sort({ createdAt: -1 }).exec();
      res.status(200).json(latestTelemetry);
   } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error fetching latest telemetry" });
   }
};

const createTelemetry = async (req, res) => {
   const { robotID, temperature, humidity, distance } = req.body;
   if(!robotID) return res.status(400).json({ message: "robotID is required!" });

   try {
      const newTelemetry = await Telemetry.create({
         'robotID': robotID,
         'temperature': temperature,
         'humidity': humidity,
         'distance': distance
      });

      console.log(newTelemetry);
      res.status(201).json({ message: 'New telemetry created.', telemetry: newTelemetry });
   } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating telemetry" });
   }
}

module.exports = {
   getLatestTelemetry,
   createTelemetry
};