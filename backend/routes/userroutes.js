const express = require("express");
const router = express.Router();

const { login } = require("../controller/usercontroller");

router.post("/login", login);

module.exports = router;