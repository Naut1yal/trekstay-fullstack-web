const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default; // default used in after version 8.
const {Schema,model} = mongoose;



const userSchema = new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose);

module.exports = model("user", userSchema); 