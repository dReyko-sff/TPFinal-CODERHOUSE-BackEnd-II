const express = require("express");
const router = express.Router();
const passport = require("passport");

const {
 register,
 login,
 logout
} = require("../controllers/auth.controller");

router.post("/register", register);

router.post(
    "/login",
    passport.authenticate("local",{session:false}),
    login
);

router.get("/logout", logout);

module.exports = router;