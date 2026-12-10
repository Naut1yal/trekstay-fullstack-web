const mongoose = require("mongoose");
const{Schema,model} = mongoose;
const review = require("./reviews.js");
require("dotenv").config();

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
        minlength: 12,
    },
    image: {
        filename:String,
        url: {
            type: String,
            default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCsnCfi5H3-_9ip-fPFUjG58_J0L2G1Q0cTSC4q9nn4A&s=10",
            set: (v) => (v==null||v==="") ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCsnCfi5H3-_9ip-fPFUjG58_J0L2G1Q0cTSC4q9nn4A&s=10" : v,
        },
    },
    price: {
        type: Number,
        min: [100, "too few"],
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
    reviews:[{
        type:Schema.Types.ObjectId,
        ref:"review"
    }],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"user"
    },
    geometry: {
        type: {
            type: String,
            enum: ["Point"], // 'geometry.type' must be 'Point'
            default: "Point", // Automatically fills "Point" when seeding old data
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            default: [77.2090, 28.6139], // Fallback [longitude, latitude]
        },
    }

});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await review.deleteMany({_id:{$in:listing.reviews}});
    }
});

const listing = model("listing", listingSchema);

module.exports = listing;





async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongoDb connected!");
    } catch (err) {
        console.error(err);
    }
};