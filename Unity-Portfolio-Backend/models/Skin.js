const mongoose = require("mongoose");

const skinSchema = new mongoose.Schema({
  name:String,
  price:Number
});

module.exports = mongoose.model("Skin",skinSchema);