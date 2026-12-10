const user = require("../models/user.js");


module.exports.renderSignUp = (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signUp = async(req,res,next)=>{
       try{
            let {email, username, password} = req.body;
            const newUser = new user({email, username});
            const registerUser = await user.register(newUser, password);
            req.login(registerUser,(err)=>{
                if(err){
                    return next(err);
                }
                req.flash("success", "🥳Thank You for Joining Us!");
                res.redirect("/listing");
            });
       }catch(e){
        req.flash("error",e.message);
        res.redirect("/signUp");
       }
};

module.exports.renderLogin = (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login = async(req,res)=>{
    req.flash('success','🎉 Congratulations, Welcome to TrekStay 🎉');
    let redirectUrl = res.locals.redirectUrl || "/listing";
    res.redirect(redirectUrl);
};

module.exports.logOut = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","You're Logged out!");
        res.redirect("/listing");
    })
};