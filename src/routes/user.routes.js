const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

const {
 profile,
 adminPanel
} = require("../controllers/user.controller");

router.get(
    "/profile",
    authMiddleware,
    profile
);

router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    adminPanel
);

module.exports = router;