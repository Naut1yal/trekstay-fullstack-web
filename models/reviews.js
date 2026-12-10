require("dotenv").config();
const mongoose = require("mongoose");
const {Schema,model} = mongoose;

const reviewSchema = new Schema({
    comment:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"user"
    }
},
{timestamps:true});

module.exports = model("review",reviewSchema);








async function main(){
    try{
        await mongoose.connect(process.env.MONGO_URL);
    }catch(err){
        next(err);
    }

}