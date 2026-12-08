const path = require("path");
const State = require(path.join(__dirname, "..", "models", "State"));

const getLatestState = async (req, res) => {
   const { robotId } = req.query;
   try {
      const latestState = await State.findOne({ robotId: robotId }).sort({ createdAt: -1 }).exec();
      res.status(200).json(latestState);
   } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error fetching latest state" });
   }
};

const createState = async (req, res) => {
   const { robotID, autoPilot, speed } = req.body;
   if(!robotID) return res.status(400).json({ message: "robotID is required!" });

   try {
      const newState = await State.create({
         'robotID': robotID,
         'autoPilot': autoPilot,
         'speed': speed
      });

      console.log(newState);
      res.status(201).json({ message: 'New state created.', state: newState });
   } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating state" });
   }
}

module.exports = {
   getLatestState,
   createState
};