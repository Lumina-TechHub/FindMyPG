const express = require("express");
const {
  getAllPGs,
  getPGById,
  addReview,
  deletePG,
  updatePG,
  addPG
} = require("../controllers/pgController");

const router = express.Router();

// List all PGs
router.get("/", getAllPGs);

// Get single PG
router.get("/:id", getPGById);

// Add review & rating
router.post("/:id/review", addReview);

// Delete PG (admin only - later you can add auth middleware)
router.delete("/:id", deletePG);

//Update PG (admin only - later you can add auth middleware)
router.put("/:id", updatePG);

// Add new PG (admin only - later you can add auth middleware)
router.post("/", addPG);

module.exports = router;
