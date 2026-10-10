
// const express = require("express");
// const protect = require("../middleware/auth");
// const {
//   placeOrder,
//   getMyOrders,
// } = require("../controllers/orderController");

// const router = express.Router();

// router.post("/", protect, placeOrder);
// router.get("/my-orders", protect, getMyOrders);

// module.exports = router;

// const express = require("express");
// const protect = require("../middleware/auth");

// const {
//   placeOrder,
//   getMyOrders,
//   cancelOrder,
// } = require("../controllers/orderController");

// const router = express.Router();

// router.post("/", protect, placeOrder);
// router.get("/my-orders", protect, getMyOrders);
// router.patch("/:id/cancel", protect, cancelOrder);

// module.exports = router;

// const express = require("express");
// const protect = require("../middleware/auth");

// const {
//   placeOrder,
//   getMyOrders,
//   cancelOrder,
//   getSellerOrders,
//   updateSellerOrderStatus,
// } = require("../controllers/orderController");

// const router = express.Router();

// // Buyer routes
// router.post("/", protect, placeOrder);
// router.get("/my-orders", protect, getMyOrders);
// router.patch("/:id/cancel", protect, cancelOrder);

// // Seller routes
// router.get("/seller", protect, getSellerOrders);
// router.patch("/:id/status", protect, updateSellerOrderStatus);

// module.exports = router;

const express = require("express");

const protect = require("../middleware/auth");
const { requireSeller } = require("../middleware/auth");

const {
    placeOrder,
    getMyOrders,
    cancelOrder,
    getSellerOrders,
    updateSellerOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

// Buyer routes
router.post("/", protect, placeOrder);
router.get("/my-orders", protect, getMyOrders);
router.patch("/:id/cancel", protect, cancelOrder);

// Seller routes
router.get("/seller", protect, requireSeller, getSellerOrders);
router.patch(
    "/:id/status",
    protect,
    requireSeller,
    updateSellerOrderStatus
);

module.exports = router;
