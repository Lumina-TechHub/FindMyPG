const mongoose = require("mongoose");

const pgSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["Boys", "Girls", "Co-ed"], required: true },
    address: { type: String, required: true },
    rent: { type: Number, required: true },
    distance: { type: Number, required: true }, // in km
    amenities: [{ type: String }], // AC, Washing Machine, WiFi, etc.
    food: { type: String, required: true },
    foodDetails:{ type: String },
    ownerContact: { type: String, required: true },
    location: {
      lat: { type: Number },
      lng: { type: Number },
    },
    rating: { type: Number, default: 0 },
    reviews: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
         }, // later can connect to user model
        comment: { type: String },
        stars: { type: Number, min: 1, max: 5 },
        date: { type: Date, default: Date.now },
        likes: { type: Number, default: 0 },
      },
    ],
    image:{ type: String },
    images: [{ type: String }],
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pg", pgSchema);
