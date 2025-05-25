const Listing = require("./models/listing");
const review = require("./models/review");


module.exports.isLoggedIn = (req, res, next) => {
 
  if(!req.isAuthenticated()){
    //redirecturl
    req.session.returnTo = req.originalUrl;
    req.flash("error","login Use this feature");
   return res.redirect("/login");
  }
  next()
}

module.exports.saved = (req, res, next) => {
    if(req.session.returnTo){
   res.locals.returnTo = req.session.returnTo;      
}
next();

}


module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
if (!listing.owner.equals(req.user._id)) {
  req.flash("error", "You are not authorized to (edit or delete) this listing");
  return res.redirect(`/listings/${id}`);
}
next();
};


module.exports.isAuthor = async (req, res, next) => {
  let {id,reviewId } = req.params;
  let review = await reviews.findById(reviewId);
if (!review.author.equals(req.user._id)) {
  req.flash("error", "You are not authorized to review");
  return res.redirect(`/listings/${id}`);
}
next();
};



