const cloudinary = require('cloudinary').v2;
const multer = require("multer");

// cloudConfig.js working:

// multer.memoryStorage(): Instead of saving a temporary file to hard drive,
// Multer holds the image data in req.file.buffer.
// cloudinary.uploader.upload_stream(): Cloudinary v2 natively supports uploading raw buffers via Node streams.
// Wrapping it in a Promise lets us use clean async/await syntax in routes.

// Configure Cloudinary with .env credentials
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET
});

// Configure Multer to store files in memory (RAM) as a Buffer
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, //limit file size to 5MB
});

// 3. Helper function to upload the memory buffer to Cloudinary v2
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "trekstay_DEV",
        allowed_formats: ["png", "jpg", "jpeg", "webp"],
        transformation: [{ width: 1200, crop: "limit", quality: "auto" }], // Optimizer: shrinks dimensions & file size
      },
      (error, result) => {
        if (result) {
          resolve(result); // Returns Cloudinary object (secure_url, public_id, etc.)
        } else {
          reject(error);
        }
      }
    );
// Push the file buffer into the stream and close it.
    stream.end(fileBuffer);
  });
};

module.exports = {
  cloudinary,
  upload,
  uploadToCloudinary,
};