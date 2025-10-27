const express = require('express');
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js");
const listingsController = require("../controllers/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const multer = require('multer');
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

/**
 * Routes for Listings
 * Includes: Index, Create, Read, Update, Delete (CRUD)
 */

// Index Listings + Create Listing
router.route("/")
  .get(wrapAsync(listingsController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingsController.createListing)
  );

// Render New Listing Form
router.get("/new", isLoggedIn, listingsController.renderNewForm);

// Show, Update, Delete Listing
router.route("/:id")
  .get(wrapAsync(listingsController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("image"),  // ✅ allow image update
    validateListing,
    wrapAsync(listingsController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingsController.deleteListing)
  );

// Render Edit Form
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));

module.exports = router;
