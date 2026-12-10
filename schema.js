const joi = require("joi");

const listingJoi = joi.object({
        title:joi.string().required(),
        description:joi.string().min(12).required(),
        image:joi.object({
            filename:joi.string().allow("",null),
            url:joi.string().allow("",null),
        }),
        price:joi.number().min(100).required(),
        location:joi.string().required(),
        country:joi.string().required()
});

const reviewJoi = joi.object({
    review:joi.object({
        comment:joi.string().trim().required(),
        rating:joi.number().min(1).max(5).required(),
    }).required()  
});


module.exports = {listingJoi,reviewJoi};