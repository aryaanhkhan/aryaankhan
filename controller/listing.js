const Listing = require("../models/listing.js");
const { listingSchema } = require("../Schema.js");
const ExpressError = require("../utils/ExpressError");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapboxToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapboxToken });

module.exports.index = async (req, res) => {
  const allListing = await Listing.find({});
  res.render("listings/index.ejs", { allListing });
};

module.exports.newform = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.create = async (req, res, next) => {
  try {
    const result = listingSchema.validate(req.body);
    if (result.error) throw new ExpressError(result.error.details[0].message, 400);
    if (!req.file) throw new ExpressError("Image upload failed", 400);

    // Get coordinates using Mapbox
    const geoData = await geocodingClient.forwardGeocode({
      query: req.body.listing.location,
      limit: 1
    }).send();

    const geometry = geoData.body.features[0]?.geometry;
    if (!geometry) throw new ExpressError("Invalid location", 400);

    const newListing = new Listing({
      ...req.body.listing,
      geometry: geometry,
      image: {
        url: req.file.path,
        filename: req.file.filename
      },
      owner: req.user._id
    });

    await newListing.save();
    req.flash("success", "New listing created");
    res.redirect("/listings");
  } catch (err) {
    req.flash("error", err.message || "Something went wrong");
    res.redirect("/listings/new");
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

    // Update location coordinates if location is changed
    if (req.body.listing.location) {
      const geoData = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1
      }).send();

      const geometry = geoData.body.features[0]?.geometry;
      if (geometry) updatedData.geometry = geometry;
    }

    // Only update image if new file uploaded
    if (req.file) {
      updatedData.image = {
        url: req.file.path,
        filename: req.file.filename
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
