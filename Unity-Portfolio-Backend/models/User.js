const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true
  },

  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    match:[
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "Please enter a valid email address"
    ]
  },

  password:{
    type:String,
    required:true
  },

  role:{
    type:String,
    enum:["player","admin"],
    default:"player"
  },

  banned:{
    type:Boolean,
    default:false
  },

  coins:{
    type:Number,
    default:100
  },

  skins:[String]

});

module.exports = mongoose.model("User",userSchema);