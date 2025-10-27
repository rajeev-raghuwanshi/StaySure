const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    req.flash("success", "New review created");
    res.redirect(`/listings/${listing._id}`); // ✅ Remove `res.send()` line
};
module.exports.deleteReview = async (req, res) => {
    let { id, reviewsId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewsId } });
    await Review.findByIdAndDelete(reviewsId);

    req.flash("success", "Review deleted");
    res.redirect(`/listings/${id}`);
};