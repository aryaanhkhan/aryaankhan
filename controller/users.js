const User = require("../models/user"); // ✅ Add this line
const Listing = require("../models/listing.js");
const { listingSchema } = require("../Schema.js");

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    const newuser = new User({ email, username });
    const registeredUser = await User.register(newuser, password);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", "Welcome to App!");
      res.redirect("/listings");
    });
  } catch (e) {
    if (e.code === 11000 && e.keyPattern?.email) {
      req.flash("error", "Username or Email already registered.");
    } else {
      req.flash("error", e.message);
    }
    res.redirect("/signup");
  }
};

module.exports.login = async (req, res) => {
  let redirectUrl = req.session.returnTo || "/listings";
  delete req.session.returnTo;
  req.flash("success", "Welcome back!");
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "Logged out");
    res.redirect("/listings");
  });
};
