const express = require("express");
const router = express.Router({mergeParams:true});
const {reviewValidation,isLoggedIn,isReviewAuthor} = require("../middleware.js");
const { reviewCreation, reviewDeletion } = require("../controller/reviewController.js");


//review insertion route
router.post("/",isLoggedIn,reviewValidation,reviewCreation);    

//review deletion route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,reviewDeletion);

module.exports = router;