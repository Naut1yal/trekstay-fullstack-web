const review = require("../models/reviews.js");
const ExpressError = require("../utility/ExpressError.js");
const lisDb = require("../models/listing.js");

module.exports.reviewCreation = async(req,res)=>{

    let listing = await lisDb.findById(req.params.id);
    if(!listing){
        throw new ExpressError(404,"Listing not found!");
    }
    let newReview = new review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success", "new Review is created!");
    res.redirect(`/listing/${req.params.id}`);
                                
};

module.exports.reviewDeletion = async(req,res)=>{
    let {id,reviewId} = req.params;
    await lisDb.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});//pull use to remove nested array elements.
    await review.findByIdAndDelete(reviewId);
    req.flash("success", "Review is Deleted!");
    res.redirect(`/listing/${id}`)
};