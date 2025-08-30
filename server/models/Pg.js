const mongoose = require("mongoose");

const pgSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    gender: { type: String, enum: ["Boys", "Girls", "Co-ed"], required: true },
    rent: { type: Number, required: true },
    distance: { type: Number, required: true }, // in km
    facilities: [{ type: String }], // AC, Washing Machine, WiFi, etc.
    food: { type: String, enum: ["2 meals", "3 meals", "No food"], required: true },
    ownerContact: { type: String, required: true },
    location: {
      lat: { type: Number },
      lng: { type: Number },
    },
    rating: { type: Number, default: 0 },
    reviews: [
      {
        user: { type: String }, // later can connect to user model
        comment: { type: String },
        stars: { type: Number, min: 1, max: 5 },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pg", pgSchema);
