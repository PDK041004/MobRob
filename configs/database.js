const mongoose = require("mongoose");
const connection = async () => {
   try {
      await mongoose.connect(process.env.DATABASE_URI,
         {
            dbName: process.env.DATABASE_NAME
         });
         console.log(`<===============<Successfully connected to MongoDB (${process.env.DATABASE_NAME})!>===============>`)
      } catch(error) {
         console.error("Error connecting to MongoDB:", error);
   }
}

module.exports = connection;