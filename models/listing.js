const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: String,
  description: String,
  image: {
    url: String,
    filename: String,
  },
  price: Number,
  location: String,
  country: String,
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  category: {
    type: String,
    enum: [
      "mountains",
      "farms",
      "skistation",
      "rooms",
      "castles",
      "pools",
      "camping",
      "cities",
    ],
  },
});

module.exports = mongoose.model("Listing", listingSchema);
