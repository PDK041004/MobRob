const path = require("path")
const Command = require(path.join(__dirname, "..", "models", "Command"));

const sendCommand = async (req, res) => {
   const { command, robotId } = req.body
   if(!command) {
      return res.status(400).json({ message: "Command is required" });
   }

   try {
      const newCommand = await Command.create({
         "robotId": robotId,
         "command": command
      });

      console.log(newCommand);
      res.status(201).json({ message: `Command "${command}" sent to "${robotId}"` });
   } catch (err) {
      res.status(500).json({
         code: 500,
         message: err.message
      });
   }
}

module.exports = {
   sendCommand
}