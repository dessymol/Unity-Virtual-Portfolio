const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.register = async (req,res)=>{
  try{
    const {name,email,password} = req.body;

    const hashed = await bcrypt.hash(password,10);

    const user = new User({
      name,
      email,
      password:hashed
    });

    await user.save();

    res.json({message:"User registered"});
  }catch(err){
    res.status(500).json(err);
  }
};

exports.login = async (req,res)=>{
  try{
    console.log("Request Body:", req.body);

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user) return res.json({message:"User not found"});

    if (user.banned) {
      return res.status(403).json({ message: "Your account has been banned" });
    }

    const match = await bcrypt.compare(password,user.password);

    if(!match) return res.json({message:"Wrong password"});

    res.json({
      message:"Login success",
      role:user.role,
      user:{
        id:user._id,
        name:user.name,
        email:user.email
      }
    });

  }catch(error){
    console.log("Login Error:",error);
    res.status(500).json({message:"Server error"});
  }
};
