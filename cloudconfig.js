const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: 'Nestify_DEV',
//     format: ["png", "jpg", "jpeg"], // supports promises as well
//   },
// });
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const ext = file.mimetype.split("/")[1]; // extract 'jpeg', 'png', etc.

    // Validate only accepted image formats
    const allowedFormats = ['jpg', 'jpeg', 'png'];
    if (!allowedFormats.includes(ext)) {
      throw new Error('Unsupported file format');
    }

    return {
      folder: 'Nestify_DEV',
      format: ext, // ✅ this is a single string like 'jpg'
      public_id: `${Date.now()}-${file.originalname.split('.')[0]}`,
    };
  },
});


module.exports = {
    cloudinary,
    storage,
};