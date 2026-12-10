const lisDb = require("../models/listing.js");
const mongoose = require("mongoose");
const ExpressError = require("../utility/ExpressError.js");
const {cloudinary, uploadToCloudinary } = require("../cloudConfig.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const { q, maxPrice } = req.query;
  let filter = {};

  // Search by Title, Location, or Country
  if (q && q.trim() !== "") {
    const cleanQuery = q.trim();
    const safeRegex = new RegExp(
      cleanQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i"
    );

    filter.$or = [
      { title: safeRegex },
      { location: safeRegex },
      { country: safeRegex },
    ];
  }

  // 2. Filter by Max Price
  if (maxPrice && maxPrice.trim() !== "" && !isNaN(Number(maxPrice))) {
    filter.price = { $lte: Number(maxPrice) };
  }

  // Query using your lisDb model
  const allListings = await lisDb.find(filter);

  // Pass searchQuery and maxPrice so the navbar inputs keep their values
  res.render("listings/index.ejs", {
    allListings,
    searchQuery: q || "",
    maxPrice: maxPrice || "",
  });
};


module.exports.renderNewForm = (req,res)=>{
    res.render("./listings/new.ejs");
};

module.exports.newFormCreation = async(req,res)=>{
        // Convert the user's location string into coordinates
        let response = await geocodingClient.forwardGeocode({
        query: req.body.location,
        limit: 1
        })
        .send()
        
        const newListing = new lisDb(req.body);
        newListing.owner = req.user._id;
        newListing.geometry = response.body.features[0].geometry;
        // Upload image to Cloudinary if a file was uploaded
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            newListing.image = {
                filename: result.public_id,
                url: result.secure_url,
            };
        }
        await newListing.save();
        req.flash("success", "new listing is created!");
        res.redirect("/listing");
};

module.exports.showRoutes = async(req,res)=>{
    let {id} = req.params;

    // Stop invalid IDs before hitting the database
    if (!mongoose.isValidObjectId(id)) {
        req.flash("error","listing doesn't exist!");
        return res.redirect("/listing");
    }

    let listing = await lisDb.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");
    if(!listing){
        throw new ExpressError(404, "Listing not found!");
        
    }
    res.render("./listings/show.ejs",{list:listing});
};

module.exports.editRoute = async(req,res)=>{
    let{id} = req.params;
    let list = await lisDb.findById(id);
    if(!list){
        throw new ExpressError(404,"Listing not found");
    }
    let originalImgUrl = list.image.url;
    originalImgUrl = originalImgUrl.replace("/upload", "/upload/q_auto/f_auto/c_scale,w_800")
    res.render("./listings/edit.ejs",{list,originalImgUrl});
};

module.exports.updateRoute = async(req,res)=>{
    let {id}=req.params;

    // Geocode the location from the edit form
    let response = await geocodingClient
    .forwardGeocode({
      query: req.body.location,
      limit: 1,
    })
    .send();
    const updateListing = await lisDb.findByIdAndUpdate(id,req.body,{runValidators:true, returnDocument:'after'});
    if(!updateListing){
        throw new ExpressError(404,"Listing not found");
    }
     // Attach the new coordinates to the listing
    if (response.body.features.length > 0) {
        updateListing.geometry = response.body.features[0].geometry;
    }
     // If user uploaded a NEW image during edit,
     // call Cloudinary destroy if it's a real Cloudinary public_id (not the seed placeholder):
    if (req.file) {
        // 1. Delete the OLD image from Cloudinary if it exists
        if (updateListing.image && updateListing.image.filename && updateListing.image.filename !== "listingimage") {
            await cloudinary.uploader.destroy(updateListing.image.filename);
        }
        // Upload the NEW image to Cloudinary
        const result = await uploadToCloudinary(req.file.buffer);
        updateListing.image = {
            filename: result.public_id,
            url: result.secure_url,
        };
    }
    await updateListing.save();
    req.flash("success", "Listing is Updated!");
    res.redirect(`/listing/${updateListing._id}`);
};

module.exports.deleteRoute = async(req,res)=>{
    let {id} = req.params;
    // Find the listing first so we can get its image.filename
    let listing = await lisDb.findById(id);
    // If it has a Cloudinary filename, delete the image from Cloudinary,
    // Skip Cloudinary deletion if it's just the seed data placeholder
    if (listing && listing.image && listing.image.filename && listing.image.filename !== "listingimage") {
        await cloudinary.uploader.destroy(listing.image.filename);
    }
    // Delete the listing from MongoDB
    await lisDb.findByIdAndDelete(id);
    req.flash("success", "Listing is Deleted!");
    res.redirect("/listing");
};