const Listing = require("../models/listing.js");
const Review = require("../models/review.js");


module.exports.create = async (req, res, next) => {
    let listing = await Listing.findById(req.params.id);
    if (!listing) {
        return next(new ExpressError("Listing not found", 404));
    }
    let newreview = new Review(req.body.review);
    newreview.author = req.user._id;
    listing.reviews.push(newreview);
    await newreview.save();
    await listing.save();
    req.flash("success","new Review Added");
    res.redirect(`/listings/${listing._id}`);
}



module.exports.delete = async (req, res, next) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted");
    res.redirect(`/listings/${id}`);
}