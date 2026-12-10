const lisDb = require("./models/listing.js");
const review = require("./models/reviews.js");
const {listingJoi,reviewJoi} = require("./schema.js"); // for server side validation
const ExpressError = require("./utility/ExpressError.js");
const activeSubmissions = new Set(); //Set is a Data Structure that store unique value.

module.exports.isLoggedIn= (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must log in first!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async(req,res,next)=>{
    let {id}=req.params;
    let listing = await lisDb.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","You don't have permission to edit this");
        return res.redirect(`/listing/${id}`);
    }
    next();
};

module.exports.listingValidation = (req,res,next)=>{
    let {error}= listingJoi.validate(req.body);
    if(error){
        let err = error.details.map(n=>n.message).join(",");
        req.flash("error", err);
        // Redirects back to /listings/new or /listings/:id/edit
        return res.redirect(req.get("Referrer") || "/listing");
        // throw new ExpressError(400,err); old one.
    }
    next();
};

module.exports.reviewValidation = (req,res,next)=>{
    let {error}= reviewJoi.validate(req.body);
    if(error){
        let err = error.details.map(n=>n.message).join(",");
        throw new ExpressError(400,err);
    }else{
        next();
    }
};

module.exports.isReviewAuthor = async(req,res,next)=>{
    let {id, reviewId}=req.params;
    let Review = await review.findById(reviewId);
    if(!Review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this review!");
        return res.redirect(`/listing/${id}`);
    }
    next();
};

module.exports.preventDoubleSubmit = (req,res,next)=>{
    const userId = req.user._id.toString();

    if(activeSubmissions.has(userId)){
        req.flash("error", "Your request is already processing. Please wait....");
        return res.redirect("/listing");
    }

    activeSubmissions.add(userId);

    const cleanUp = ()=> activeSubmissions.delete(userId);
    res.on("finish", cleanUp);
    res.on("close", cleanUp);

    next();
}