const User = require("../models/User");

exports.getPlayers = async (req,res)=>{
   const players = await User.find({role:"player"});
   res.json(players);
};

exports.banPlayer = async (req,res)=>{
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Player not found" });
    }

   
    user.banned = !user.banned;

    await user.save();

    res.json({
      message: user.banned ? "Player banned" : "Player unbanned",
      banned: user.banned
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
