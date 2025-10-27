const Listing = require("./models/listing");
const Review = require("./models/reviews.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");

module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        //redirectUrl save
        req.session.redirectUrl = req.originalUrl;

        req.flash("error", "you must be logged in to create/edit a listing");
        return res.redirect("/listings");
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(!req.session.redirectUrl){
        res.locals.redirectUrl = req.OriginalUrl;
    }
    next();
};

module.exports.isOwner = async (req,res,next)=>{
    const { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner._id.equals(res.locals.currentUser._id)){
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
    // Fix image before validation:
    if (req.body.listing && typeof req.body.listing.image === "string") {
        req.body.listing.image = {
            url: req.body.listing.image,
            filename: "default-image"
        };
    }

    const { error } = listingSchema.validate(req.body);
    if (error) {
        const errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewsId } = req.params;
    const review = await Review.findById(reviewsId);

    // Null checks
    if (!review || !review.author || !res.locals.currentUser || !res.locals.currentUser._id) {
        req.flash("error", "You are not authorized to do that.");
        return res.redirect(`/listings/${id}`);
    }

    // Compare ObjectIds safely
    if (review.author.toString() !== res.locals.currentUser._id.toString()) {
        req.flash("error", "You are not the author of this review!");
        return res.redirect(`/listings/${id}`);
    }

    next();
};
