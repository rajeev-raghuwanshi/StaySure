const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");

module.exports.index = async (req, res) => {
  const listings = await Listing.find({});
  res.render("listings/index.ejs", { allListings: listings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id)
    .populate("owner")
    .populate({
      path: "reviews",
      populate: { path: "author" },
    });

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
  if (!req.body.listing) {
    throw new ExpressError(400, "Invalid listing data");
  }

  const { listing } = req.body;

  const listingData = {
    ...listing,
    owner: req.user._id,
    image: req.file
      ? {
          url: req.file.path,
          filename: req.file.filename,
        }
      : {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
          filename: "default-image",
        },
  };

  try {
    const newListing = new Listing(listingData);
    await newListing.save();
    req.flash("success", "New listing created");
    res.redirect(`/listings/${newListing._id}`);
  } catch (err) {
    console.log(err);
    req.flash("error", "Failed to create listing");
    res.redirect("/listings");
  }
};

module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist");
    return res.redirect("/listings");
  }

  res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const updatedData = { ...req.body.listing };

  try {
    // If new image uploaded, set image
    if (req.file) {
      updatedData.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    } else {
      const existingListing = await Listing.findById(id);
      if (!existingListing) {
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
      }
      updatedData.image = existingListing.image;
    }

    const updatedListing = await Listing.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    req.flash("success", "Listing updated");
    res.redirect(`/listings/${updatedListing._id}`);
  } catch (err) {
    console.log(err);
    req.flash("error", "Failed to update listing");
    res.redirect("/listings");
  }
};

module.exports.deleteListing = async (req, res) => {
  const { id } = req.params;

  try {
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted");
  } catch (err) {
    req.flash("error", "Failed to delete listing");
  }

  res.redirect("/listings");
};
