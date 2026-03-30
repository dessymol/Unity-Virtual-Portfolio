const express = require("express");
const router = express.Router();

const {getPlayers,banPlayer} = require("../controllers/adminController");

router.get("/players",getPlayers);

router.put("/ban/:id",banPlayer);

module.exports = router;