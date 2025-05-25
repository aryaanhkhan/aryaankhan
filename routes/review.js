const express = require('express');
const router = express.Router({ mergeParams: true });
const Listing = require('../models/listing');
const Review = require('../models/review');
const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const { isLoggedIn } = require('../middleware');
const revirewcontroller = require('../controller/reviews.js');

// POST a review
router.post("/",isLoggedIn, wrapAsync(revirewcontroller.create));    

// DELETE a review
router.delete("/:reviewId",isLoggedIn, wrapAsync(revirewcontroller.delete));

module.exports = router;
