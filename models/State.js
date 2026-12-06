const { auto } = require('async');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const stateSchema = new Schema({
   robotId: {
      type: String,
      required: true,
      key: true
   },
   autoPilot: {
      type: Boolean,
      required: true,
      default: false
   },
   speed: {
      type: Number,
      required: true,
      default: 0
   }
}, {timestamps: true});

module.exports = mongoose.model("State", stateSchema);