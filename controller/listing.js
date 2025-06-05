const Listing = require("../models/listing");
const Joi = require("joi");
const ExpressError = require("../utils/ExpressError");

// Joi validation schema for incoming listing data
const listingValidationSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    category: Joi.string()
      .valid(
        "mountains",
        "farms",
        "skistation",
        "rooms",
        "castles",
        "pools",
        "camping",
        "cities"
      )
      .required(),
  }).required(),
});

module.exports.index = async (req, res) => {
  const allListing = await Listing.find({});
  res.render("listings/index.ejs", { allListing });
};

module.exports.newform = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.create = async (req, res, next) => {
  try {
    // Validate request body
    const { error } = listingValidationSchema.validate(req.body);
    if (error) throw new ExpressError(error.details[0].message, 400);

    if (!req.file) throw new ExpressError("Image upload failed", 400);

    const newListing = new Listing({
      ...req.body.listing,
      image: {
        url: req.file.path,
        filename: req.file.filename,
      },
      owner: req.user._id,
    });

    await newListing.save();
    req.flash("success", "New listing created");
    res.redirect("/listings");
  } catch (err) {
    next(err);
  }
};

module.exports.show = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");

  if (!listing) return next(new ExpressError("Listing not found", 404));
  res.render("listings/show.ejs", { listing });
};

module.exports.editform = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) return next(new ExpressError("Listing not found", 404));
  res.render("listings/edit.ejs", { listing });
};

module.exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedData = { ...req.body.listing };

    // Validate updated data (optional - can reuse validation)
    const { error } = listingValidationSchema.validate(req.body);
    if (error) throw new ExpressError(error.details[0].message, 400);

    // Update image only if new file uploaded
    if (req.file) {
      updatedData.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    await Listing.findByIdAndUpdate(id, updatedData);
    req.flash("success", "Listing updated");
    res.redirect(`/listings/${id}`);
  } catch (err) {
    next(err);
  }
};

module.exports.delete = async (req, res, next) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing deleted");
  res.redirect("/listings");
};
