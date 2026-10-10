
const express = require("express");

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const upload = require("../middleware/upload");
const protect = require("../middleware/auth");
const { requireSeller } = require("../middleware/auth");

const router = express.Router();

// Add product — seller login and image required
router.post(
    "/",
    protect,
    requireSeller,
    upload.single("image"),
    addProduct
);

// Get all products — public
router.get("/", getProducts);

// Get single product — public
router.get("/:id", getProductById);

// Update product — seller login required
router.put(
    "/:id",
    protect,
    requireSeller,
    upload.single("image"),
    updateProduct
);

// Delete product — seller login required
router.delete(
    "/:id",
    protect,
    requireSeller,
    deleteProduct
);

module.exports = router;
