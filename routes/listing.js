const express = require("express");
const router = express.Router();
const listingController = require("../controller/listing");
const { isLoggedIn } = require("../middleware");
const { upload } = require("../config"); // multer/Cloudinary upload config

router.get("/", listingController.index);
router.get("/new", isLoggedIn, listingController.newform);
router.post("/", isLoggedIn, upload.single("image"), listingController.create);
router.get("/:id", listingController.show);
router.get("/:id/edit", isLoggedIn, listingController.editform);
router.put("/:id", isLoggedIn, upload.single("image"), listingController.update);
router.delete("/:id", isLoggedIn, listingController.delete);

module.exports = router;
