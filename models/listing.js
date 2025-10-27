const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Sub-schema for image
const imageSchema = new Schema({
  filename: {
    type: String,
    required: true,
    default: 'default-image'
  },
  url: {
    type: String,
    required: true,
    default: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
  }
}, { _id: false });

// Main Listing schema
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: ""
  },
  image: {
    type: imageSchema,
    default: () => ({
      filename: 'default-image',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    }),
    set: (v) => {
      // If value passed is valid, return it
      if (v && v.url && v.url.trim() !== "") {
        return {
          filename: v.filename && v.filename.trim() !== "" ? v.filename : 'default-image',
          url: v.url
        };
      }
      // Otherwise return default image object
      return {
        filename: 'default-image',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
      };
    }
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  location: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    }
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true // make owner required
  }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
