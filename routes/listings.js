const express = require("express");
const router = express.Router();
const {index,renderNewForm, newFormCreation, showRoutes, editRoute, updateRoute, deleteRoute} = require("../controller/listingController.js");
const {isLoggedIn, isOwner, listingValidation, preventDoubleSubmit} = require("../middleware.js");
const { upload } = require("../cloudConfig.js");

//index route/create route
router.route("/")
    .get(index)
    .post(isLoggedIn,preventDoubleSubmit,upload.single("image[url]"),listingValidation,newFormCreation);
    
//renderCreateRoute
router.get("/new",isLoggedIn,renderNewForm);

// show route or retrieve / update route / delete route.
router.route("/:id")
    .get(showRoutes)
    .put(isLoggedIn,isOwner,preventDoubleSubmit,upload.single("image[url]"),listingValidation,updateRoute)
    .delete(isLoggedIn,isOwner,deleteRoute);

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,editRoute);

module.exports = router;