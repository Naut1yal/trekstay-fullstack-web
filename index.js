if(process.env.NODE_ENV !="production"){
    require("dotenv").config();
}

const listingRoute = require("./routes/listings.js");
const reviewRoute = require("./routes/reviews.js");
const userRoute = require("./routes/user.js");
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utility/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash-now");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");
const app = express();



//middlewares.
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

//mongoDB connnections link.
const dbUri = process.env.MONGODB_URI;

//session/cookies
const store = MongoStore.create({
        mongoUrl:dbUri,
        crypto:{
            secret:process.env.SESSION_SECRET,
        },
        touchAfter: 24 * 3600 // time period in seconds
});

store.on("error", (err) => {
  console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOption={
    store,
    secret:process.env.SESSION_SECRET,
    resave:false,   //don't save session if unmodified
    saveUninitialized:false, // don't create session until something stored
    cookie:{
        maxAge: 7*24*60*60*1000,
        httpOnly:true
    },
};

app.use(session(sessionOption));    
app.use(flash());

//auth
app.use(passport.initialize()); // middleware that initializes passport.
app.use(passport.session());

//static authenticate
passport.use(new localStrategy(User.authenticate()));

//static serialize and deserialize of model for passport session support.
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//EJS configuration
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//// use ejs-locals for all ejs templates- ejs-mate.
app.engine("ejs",ejsMate);

//port
const Port = process.env.PORT || 8080;

//for connect flash
app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

//for userSignUp
app.use("/",userRoute);

//for listing routes
app.use("/listing",listingRoute);

//for review routes
app.use("/listing/:id/reviews",reviewRoute);

//unknown route
app.use((req,res,next)=>{
    next(new ExpressError(404,"page not found!"));
});

//with the help of middleware error handling.
app.use((err,req,res,next)=>{

    if(err.code === "LIMIT_FILE_SIZE"){
        req.flash("error", "File is too large! Please upload an image smaller than 5MB.");
        return res.redirect(req.get("referrer") || "/listing");
    }

    let{status=500, message="something went wrong!"} = err;
    res.status(status).render("error.ejs",{status, message});
})

//mongoDb connection
async function startServer() {
    try {

        await mongoose.connect(dbUri);
        console.log("mongodb connected");

        app.listen(Port, () => {
            console.log("connected on :", Port);
        });
    } catch (err) {
        console.error("mongoDB connection failed", err);
        process.exit(1);
    }
}

startServer();