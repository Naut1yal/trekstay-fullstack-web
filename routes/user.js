const express = require("express");
const router = express.Router();
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const { renderSignUp, signUp, renderLogin, login, logOut } = require("../controller/userController.js");

// render signup / signUp
router.route("/signUp")
    .get(renderSignUp)
    .post(signUp);


// render login / login
router.route("/login")
    .get(renderLogin)
    .post(saveRedirectUrl,
    passport.authenticate('local',
        {
            failureRedirect:'/login',
            failureFlash:true
        }),
        login);

//logout
router.get("/logout",logOut);

module.exports = router;