const express = require("express");
const {
  getAllPGs,
  getPGById,
  addReview,
  deletePG,
  updatePG,
  addPG,
  getReviews
} = require("../controllers/pgController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// List all PGs
router.get("/", getAllPGs);

// Get single PG
router.get("/:id", getPGById);

// Add review & rating
router.post("/:id/review", requireAuth, addReview);

//Fetch reviews for a PG
router.get("/:id/reviews", getReviews);

// Delete PG (admin only - later you can add auth middleware)
router.delete("/:id", deletePG);

//Update PG (admin only - later you can add auth middleware)
router.put("/:id", updatePG);

// Add new PG (admin only - later you can add auth middleware)
router.post("/", addPG);

module.exports = router;
