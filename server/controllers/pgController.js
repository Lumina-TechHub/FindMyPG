const Pg = require("../models/Pg");
const { syncToJson } = require("../utils/syncPGs");
// @desc    Get all PGs
// @route   GET /api/pgs
const getAllPGs = async (req, res) => {
  try {
    const pgs = await Pg.find();

    res.json(pgs);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// @desc    Get PG by ID
// @route   GET /api/pgs/:id
const getPGById = async (req, res) => {
  try {
    const pg = await Pg.findById(req.params.id);
    if (!pg) return res.status(404).json({ error: "PG not found" });

    res.json(pg);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// @desc    Add review & rating
// @route   POST /api/pgs/:id/review
const addReview = async (req, res) => {
  try {
    const { user, comment, stars } = req.body;
    const pg = await Pg.findById(req.params.id);

    if (!pg) return res.status(404).json({ error: "PG not found" });

    pg.reviews.push({ user, comment, stars });

    // Update average rating
    pg.rating =
      pg.reviews.reduce((acc, r) => acc + r.stars, 0) / pg.reviews.length;

    await pg.save();
    await syncToJson(); // Sync to JSON after adding review
    res.json(pg);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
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
    res.status(500).json({ error: "Server Error" });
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

module.exports = { getAllPGs, getPGById, addReview, deletePG, updatePG, addPG };
