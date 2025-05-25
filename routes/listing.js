const express = require("express");
const router = express.Router();
const listingController = require("../controller/listing.js");
const { isLoggedIn } = require("../middleware.js");
const { upload } = require("../config.js"); // Multer config using Cloudinary

// All listings
router.get("/", listingController.index);

// New listing form
router.get("/new", isLoggedIn, listingController.newform);

// Create new listing
router.post("/", isLoggedIn, upload.single("image"), listingController.create);

// Show one listing
router.get("/:id", listingController.show);

// Edit form
router.get("/:id/edit", isLoggedIn, listingController.editform);

// Update listing with optional image upload
router.put("/:id", isLoggedIn, upload.single("image"), listingController.update);

// Delete listing
router.delete("/:id", isLoggedIn, listingController.delete);

module.exports = router;
