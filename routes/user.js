const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError.js");
const passport = require("passport");
const User = require("../models/users.js");
const { saveRedirectUrl } = require("../middleware.js");
const usersController = require("../controllers/user.js");

// Signup Routes
router.route("/signup")
.get(usersController.renderSignupForm)
.post(wrapAsync(usersController.signup));

// Login Routes
router.route("/login")
.get(usersController.renderLoginForm )
.post( saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/users/login",
    failureFlash: true
}), usersController.renderProfile);

// Logout Route
router.post("/logout", usersController.logout);

module.exports = router;
