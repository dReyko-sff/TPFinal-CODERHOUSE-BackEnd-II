const express = require("express");
const router = express.Router();

const {
 getSession
} = require("../controllers/session.controller");

router.get("/", getSession);

module.exports = router;