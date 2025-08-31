const Pg = require("../models/Pg");
const { syncToJson } = require("../utils/syncPGs");
// @desc    Get all PGs
// @route   GET /api/pgs
const getAllPGs = async (req, res) => {
  try {
    const pgs = await Pg.find();

    res.json(pgs);
  } catch (err) {
    res.status(500).json({ message: "Server Error", err:err });
  }
};

// @desc    Get PG by ID
// @route   GET /api/pgs/:id
const getPGById = async (req, res) => {
  try {
    const pg = await Pg.findById(req.params.id).populate('reviews.user', 'name email');
    if (!pg) return res.status(404).json({ error: "PG not found" });

    // Sort reviews by date descending (latest first)
    pg.reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(pg);
  } catch (err) {
    res.status(500).json({ message : "Server Error", error:err });
  }
};

// @desc    Add review & rating
// @route   POST /api/pgs/:id/review
const addReview = async (req, res) => {
  try {
    const { comment, stars } = req.body;

    // Validate input
    if (typeof stars !== 'number' || stars < 1 || stars > 5) {
      return res.status(400).json({ error: "Stars must be a number between 1 and 5" });
    }

    const pg = await Pg.findById(req.params.id);

    if (!pg) return res.status(404).json({ error: "PG not found" });

    // Calculate new rating
    const newRating = (pg.rating * pg.reviews.length + stars) / (pg.reviews.length + 1);

    // Add review using updateOne to avoid validation issues
    await Pg.updateOne(
      { _id: req.params.id },
      {
        $push: {
          reviews: {
            user: req.user._id,
            comment,
            stars,
            likes: 0
          }
        },
        $set: { rating: newRating }
      }
    );

    await syncToJson(); // Sync to JSON after adding review

    // Fetch updated PG with populated user info
    const updatedPg = await Pg.findById(req.params.id).populate('reviews.user', 'name email');

    res.json(updatedPg);
  } catch (err) {
    res.status(500).json({ err: err });
  }
};

// @desc    Delete a PG (admin use)
// @route   DELETE /api/pgs/:id
const deletePG = async (req, res) => {
  try {
    const pg = await Pg.findByIdAndDelete(req.params.id);
    if (!pg) return res.status(404).json({ error: "PG not found" });
    res.json({ message: "PG deleted successfully" });
    await syncToJson(); // Sync to JSON after deletion
  } catch (err) {
    res.status(500).json({ message: "Server Error", err:err });
  }
};

//Update a PG (admin use) - later
const updatePG = async (req, res) => {
     try {
    const pg = await Pg.findByIdAndUpdate(req.params.id, req.body, { new: true });
    await syncToJson(); // ✅ update pgList.json
    res.json(pg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


//Add a PG (admin use) - later
const addPG = async (req, res) => {
    try {
        const newPG = new Pg(req.body);
        await newPG.save();
        await syncToJson(); // ✅ update pgList.json
        res.status(201).json(newPG);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// @desc    Get reviews for a PG
// @route   GET /api/pgs/:id/reviews
const getReviews = async (req, res) => {
  try {
    const pg = await Pg.findById(req.params.id).populate('reviews.user', 'name email');
    if (!pg) return res.status(404).json({ error: "PG not found" });

    // Sort reviews by date descending (latest first)
    pg.reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(pg.reviews);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

module.exports = { getAllPGs, getPGById, addReview, deletePG, updatePG, addPG, getReviews };
