
// const express = require("express");

// const {
//   getCategories,
//   addCategory,
//   updateCategory,
//   deactivateCategory,
// } = require("../controllers/categoryController");

// const router = express.Router();

// // Get all active categories
// router.get("/", getCategories);

// // Add a category
// router.post("/", addCategory);

// // Update a category
// router.put("/:id", updateCategory);

// // Deactivate a category
// router.patch("/:id/deactivate", deactivateCategory);

// module.exports = router;

const express = require("express");

const {
    getCategories,
    addCategory,
    updateCategory,
    deactivateCategory,
} = require("../controllers/categoryController");

const protect = require("../middleware/auth");
const { requireSeller } = require("../middleware/auth");

const router = express.Router();

// Get active categories — public
router.get("/", getCategories);

// Add a category — seller only
router.post("/", protect, requireSeller, addCategory);

// Update a category — seller only
router.put("/:id", protect, requireSeller, updateCategory);

// Deactivate a category — seller only
router.patch(
    "/:id/deactivate",
    protect,
    requireSeller,
    deactivateCategory
);

module.exports = router;
