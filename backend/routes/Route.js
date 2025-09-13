const express = require("express");
const { sendEmailController } = require("../controller/Controller");

// Router object
const router = express.Router();

// POST route
router.post("/sendEmail", sendEmailController);

module.exports = router;