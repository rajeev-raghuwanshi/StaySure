const express = require('express');
const router = express.Router({ mergeParams: true }); // ✅ Needed to access :id from parent route
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const { validateReview,  isLoggedIn, isReviewAuthor  } = require("../middleware.js");
const reviewsController = require("../controllers/review.js");


// ✅ POST: Create a review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewsController.index));

// ✅ DELETE: Remove a review
router.delete("/:reviewsId",isLoggedIn, isReviewAuthor, wrapAsync(reviewsController.deleteReview));

module.exports = router;
