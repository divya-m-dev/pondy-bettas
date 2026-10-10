
// // const crypto = require("crypto");
// // const mongoose = require("mongoose");
// // const Order = require("../models/Order");
// // const Product = require("../models/Product");

// // const placeOrder = async (req, res) => {
// //   try {
// //     const { items, deliveryAddress } = req.body;

// //     if (!Array.isArray(items) || items.length === 0) {
// //       return res.status(400).json({
// //         message: "Your cart is empty.",
// //       });
// //     }

// //     const requiredAddressFields = [
// //       "fullName",
// //       "phone",
// //       "addressLine",
// //       "city",
// //       "state",
// //       "postalCode",
// //     ];

// //     if (
// //       !deliveryAddress ||
// //       requiredAddressFields.some(
// //         (field) =>
// //           typeof deliveryAddress[field] !== "string" ||
// //           !deliveryAddress[field].trim()
// //       )
// //     ) {
// //       return res.status(400).json({
// //         message: "Please provide all delivery address details.",
// //       });
// //     }

// //     const quantities = new Map();

// //     for (const item of items) {
// //       if (
// //         !item.productId ||
// //         !mongoose.Types.ObjectId.isValid(item.productId) ||
// //         !Number.isSafeInteger(item.quantity) ||
// //         item.quantity < 1
// //       ) {
// //         return res.status(400).json({
// //           message: "Invalid product or quantity in your cart.",
// //         });
// //       }

// //       const id = item.productId.toString();
// //       quantities.set(id, (quantities.get(id) || 0) + item.quantity);
// //     }

// //     const productIds = [...quantities.keys()];

// //     const products = await Product.find({
// //       _id: { $in: productIds },
// //     });

// //     if (products.length !== productIds.length) {
// //       return res.status(400).json({
// //         message: "One or more products are no longer available.",
// //       });
// //     }

// //     const orderItems = products.map((product) => ({
// //       product: product._id,
// //       name: product.name,
// //       image: product.image || "",
// //       price: Number(product.price),
// //       quantity: quantities.get(product._id.toString()),
// //     }));

// //     if (
// //       orderItems.some(
// //         (item) =>
// //           !Number.isFinite(item.price) ||
// //           item.price < 0
// //       )
// //     ) {
// //       return res.status(400).json({
// //         message: "A product has an invalid price.",
// //       });
// //     }

// //     const totalAmount = Number(
// //       orderItems
// //         .reduce((total, item) => {
// //           return total + item.price * item.quantity;
// //         }, 0)
// //         .toFixed(2)
// //     );

// //     const order = await Order.create({
// //       orderId: `ORD-${crypto.randomUUID()}`,
// //       buyer: req.user.userId,
// //       items: orderItems,
// //       deliveryAddress: {
// //         fullName: deliveryAddress.fullName.trim(),
// //         phone: deliveryAddress.phone.trim(),
// //         addressLine: deliveryAddress.addressLine.trim(),
// //         city: deliveryAddress.city.trim(),
// //         state: deliveryAddress.state.trim(),
// //         postalCode: deliveryAddress.postalCode.trim(),
// //       },
// //       paymentMethod: "COD",
// //       paymentStatus: "Pending",
// //       totalAmount,
// //       orderStatus: "Placed",
// //     });

// //     return res.status(201).json({
// //       message: "Order placed successfully.",
// //       order,
// //     });
// //   } catch (error) {
// //     console.error("Place order error:", error.message);

// //     return res.status(500).json({
// //       message: "Unable to place your order.",
// //     });
// //   }
// // };

// // const getMyOrders = async (req, res) => {
// //   try {
// //     const orders = await Order.find({
// //       buyer: req.user.userId,
// //     }).sort({ createdAt: -1 });

// //     return res.status(200).json({
// //       message: "Orders fetched successfully.",
// //       orders,
// //     });
// //   } catch (error) {
// //     console.error("Fetch orders error:", error.message);

// //     return res.status(500).json({
// //       message: "Unable to fetch your orders.",
// //     });
// //   }
// // };

// // module.exports = {
// //   placeOrder,
// //   getMyOrders,
// // };

// // const crypto = require("crypto");
// // const mongoose = require("mongoose");
// // const Order = require("../models/Order");
// // const Product = require("../models/Product");

// // const placeOrder = async (req, res) => {
// //   try {
// //     const { items, deliveryAddress } = req.body;

// //     if (!Array.isArray(items) || items.length === 0) {
// //       return res.status(400).json({
// //         message: "Your cart is empty.",
// //       });
// //     }

// //     const requiredAddressFields = [
// //       "fullName",
// //       "phone",
// //       "addressLine",
// //       "city",
// //       "state",
// //       "postalCode",
// //     ];

// //     if (
// //       !deliveryAddress ||
// //       requiredAddressFields.some(
// //         (field) =>
// //           typeof deliveryAddress[field] !== "string" ||
// //           !deliveryAddress[field].trim()
// //       )
// //     ) {
// //       return res.status(400).json({
// //         message: "Please provide all delivery address details.",
// //       });
// //     }

// //     const quantities = new Map();

// //     for (const item of items) {
// //       if (
// //         !item.productId ||
// //         !mongoose.Types.ObjectId.isValid(item.productId) ||
// //         !Number.isSafeInteger(item.quantity) ||
// //         item.quantity < 1
// //       ) {
// //         return res.status(400).json({
// //           message: "Invalid product or quantity in your cart.",
// //         });
// //       }

// //       const id = item.productId.toString();
// //       quantities.set(id, (quantities.get(id) || 0) + item.quantity);
// //     }

// //     const productIds = [...quantities.keys()];

// //     const products = await Product.find({
// //       _id: { $in: productIds },
// //     });

// //     if (products.length !== productIds.length) {
// //       return res.status(400).json({
// //         message: "One or more products are no longer available.",
// //       });
// //     }

// //     const orderItems = products.map((product) => ({
// //       product: product._id,
// //       name: product.name,
// //       image: product.image || "",
// //       price: Number(product.price),
// //       quantity: quantities.get(product._id.toString()),
// //     }));

// //     if (
// //       orderItems.some(
// //         (item) => !Number.isFinite(item.price) || item.price < 0
// //       )
// //     ) {
// //       return res.status(400).json({
// //         message: "A product has an invalid price.",
// //       });
// //     }

// //     const totalAmount = Number(
// //       orderItems
// //         .reduce(
// //           (total, item) => total + item.price * item.quantity,
// //           0
// //         )
// //         .toFixed(2)
// //     );

// //     const order = await Order.create({
// //       orderId: `ORD-${crypto.randomUUID()}`,
// //       buyer: req.user.userId,
// //       items: orderItems,
// //       deliveryAddress: {
// //         fullName: deliveryAddress.fullName.trim(),
// //         phone: deliveryAddress.phone.trim(),
// //         addressLine: deliveryAddress.addressLine.trim(),
// //         city: deliveryAddress.city.trim(),
// //         state: deliveryAddress.state.trim(),
// //         postalCode: deliveryAddress.postalCode.trim(),
// //       },
// //       paymentMethod: "COD",
// //       paymentStatus: "Pending",
// //       totalAmount,
// //       orderStatus: "Placed",
// //     });

// //     return res.status(201).json({
// //       message: "Order placed successfully.",
// //       order,
// //     });
// //   } catch (error) {
// //     console.error("Place order error:", error.message);

// //     return res.status(500).json({
// //       message: "Unable to place your order.",
// //     });
// //   }
// // };

// // const getMyOrders = async (req, res) => {
// //   try {
// //     const orders = await Order.find({
// //       buyer: req.user.userId,
// //     }).sort({ createdAt: -1 });

// //     return res.status(200).json({
// //       message: "Orders fetched successfully.",
// //       orders,
// //     });
// //   } catch (error) {
// //     console.error("Fetch orders error:", error.message);

// //     return res.status(500).json({
// //       message: "Unable to fetch your orders.",
// //     });
// //   }
// // };

// // // Cancel an order belonging to the logged-in buyer
// // const cancelOrder = async (req, res) => {
// //   try {
// //     const { id } = req.params;

// //     if (!mongoose.Types.ObjectId.isValid(id)) {
// //       return res.status(400).json({
// //         message: "Invalid order ID.",
// //       });
// //     }

// //     const order = await Order.findOne({
// //       _id: id,
// //       buyer: req.user.userId,
// //     });

// //     if (!order) {
// //       return res.status(404).json({
// //         message: "Order not found.",
// //       });
// //     }

// //     const currentStatus = String(order.orderStatus || "").toLowerCase();

// //     if (!["placed", "pending"].includes(currentStatus)) {
// //       return res.status(400).json({
// //         message:
// //           "This order can no longer be cancelled because its status has changed.",
// //       });
// //     }

// //     order.orderStatus = "Cancelled";
// //     await order.save();

// //     return res.status(200).json({
// //       message: "Order cancelled successfully.",
// //       order,
// //     });
// //   } catch (error) {
// //     console.error("Cancel order error:", error.message);

// //     return res.status(500).json({
// //       message: "Unable to cancel your order.",
// //     });
// //   }
// // };

// // module.exports = {
// //   placeOrder,
// //   getMyOrders,
// //   cancelOrder,
// // };

// const crypto = require("crypto");
// const mongoose = require("mongoose");
// const Order = require("../models/Order");
// const Product = require("../models/Product");
// const Order = require("../models/Order");
// const Product = require("../models/Product");
// const Notification = require("../models/Notification");

// const placeOrder = async (req, res) => {
//   try {
//     const { items, deliveryAddress } = req.body;

//     if (!Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({ message: "Your cart is empty." });
//     }

//     const requiredAddressFields = [
//       "fullName", "phone", "addressLine",
//       "city", "state", "postalCode",
//     ];

//     if (
//       !deliveryAddress ||
//       requiredAddressFields.some(
//         (field) =>
//           typeof deliveryAddress[field] !== "string" ||
//           !deliveryAddress[field].trim()
//       )
//     ) {
//       return res.status(400).json({
//         message: "Please provide all delivery address details.",
//       });
//     }

//     const quantities = new Map();

//     for (const item of items) {
//       if (
//         !item.productId ||
//         !mongoose.Types.ObjectId.isValid(item.productId) ||
//         !Number.isSafeInteger(item.quantity) ||
//         item.quantity < 1
//       ) {
//         return res.status(400).json({
//           message: "Invalid product or quantity in your cart.",
//         });
//       }

//       const id = item.productId.toString();
//       quantities.set(id, (quantities.get(id) || 0) + item.quantity);
//     }

//     const productIds = [...quantities.keys()];
//     const products = await Product.find({
//       _id: { $in: productIds },
//     });

//     if (products.length !== productIds.length) {
//       return res.status(400).json({
//         message: "One or more products are no longer available.",
//       });
//     }

//     const orderItems = products.map((product) => ({
//       product: product._id,
//       name: product.name,
//       image: product.image || "",
//       price: Number(product.price),
//       quantity: quantities.get(product._id.toString()),
//     }));

//     if (
//       orderItems.some(
//         (item) => !Number.isFinite(item.price) || item.price < 0
//       )
//     ) {
//       return res.status(400).json({
//         message: "A product has an invalid price.",
//       });
//     }

//     const totalAmount = Number(
//       orderItems.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//       ).toFixed(2)
//     );

//     const order = await Order.create({
//       orderId: `ORD-${crypto.randomUUID()}`,
//       buyer: req.user.userId,
//       items: orderItems,
//       deliveryAddress: {
//         fullName: deliveryAddress.fullName.trim(),
//         phone: deliveryAddress.phone.trim(),
//         addressLine: deliveryAddress.addressLine.trim(),
//         city: deliveryAddress.city.trim(),
//         state: deliveryAddress.state.trim(),
//         postalCode: deliveryAddress.postalCode.trim(),
//       },
//       paymentMethod: "COD",
//       paymentStatus: "Pending",
//       totalAmount,
//       orderStatus: "Placed",
//     });

//     return res.status(201).json({
//       message: "Order placed successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Place order error:", error.message);
//     return res.status(500).json({
//       message: "Unable to place your order.",
//     });
//   }
// };

// const getMyOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       buyer: req.user.userId,
//     }).sort({ createdAt: -1 });

//     return res.status(200).json({
//       message: "Orders fetched successfully.",
//       orders,
//     });
//   } catch (error) {
//     console.error("Fetch orders error:", error.message);
//     return res.status(500).json({
//       message: "Unable to fetch your orders.",
//     });
//   }
// };

// const cancelOrder = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid order ID." });
//     }

//     const order = await Order.findOne({
//       _id: id,
//       buyer: req.user.userId,
//     });

//     if (!order) {
//       return res.status(404).json({ message: "Order not found." });
//     }

//     if (order.orderStatus !== "Placed") {
//       return res.status(400).json({
//         message:
//           "This order can no longer be cancelled because its status has changed.",
//       });
//     }

//     order.orderStatus = "Cancelled";
//     await order.save();

//     return res.status(200).json({
//       message: "Order cancelled successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Cancel order error:", error.message);
//     return res.status(500).json({
//       message: "Unable to cancel your order.",
//     });
//   }
// };

// // Fetch only orders that contain products belonging to this seller.
// const getSellerOrders = async (req, res) => {
//   try {
//     const sellerId = req.user.userId;

//     if (!mongoose.Types.ObjectId.isValid(sellerId)) {
//       return res.status(401).json({ message: "Invalid user account." });
//     }

//     const sellerProducts = await Product.find({
//       seller: sellerId,
//     }).select("_id");

//     const sellerProductIds = sellerProducts.map((product) =>
//       product._id.toString()
//     );

//     if (sellerProductIds.length === 0) {
//       return res.status(200).json({
//         message: "Seller orders fetched successfully.",
//         orders: [],
//       });
//     }

//     const orders = await Order.find({
//       "items.product": { $in: sellerProductIds },
//     }).sort({ createdAt: -1 }).lean();

//     const results = await Promise.all(
//       orders.map(async (order) => {
//         const allProductIds = order.items.map((item) => item.product);

//         const allProducts = await Product.find({
//           _id: { $in: allProductIds },
//         }).select("_id seller").lean();

//         const productSellerMap = new Map(
//           allProducts.map((product) => [
//             product._id.toString(),
//             product.seller?.toString(),
//           ])
//         );

//         const sellerItems = order.items.filter((item) =>
//           sellerProductIds.includes(item.product.toString())
//         );

//         const belongsEntirelyToSeller =
//           order.items.every((item) =>
//             productSellerMap.get(item.product.toString()) ===
//             sellerId.toString()
//           );

//         return {
//           ...order,
//           items: sellerItems,
//           sellerTotal: Number(
//             sellerItems.reduce(
//               (total, item) => total + item.price * item.quantity,
//               0
//             ).toFixed(2)
//           ),
//           sellerCanUpdateStatus: belongsEntirelyToSeller,
//         };
//       })
//     );

//     return res.status(200).json({
//       message: "Seller orders fetched successfully.",
//       orders: results,
//     });
//   } catch (error) {
//     console.error("Fetch seller orders error:", error.message);
//     return res.status(500).json({
//       message: "Unable to fetch seller orders.",
//     });
//   }
// };

// // Only the owner of every product in an order can update its overall status.
// const updateSellerOrderStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { orderStatus } = req.body;
//     const sellerId = req.user.userId;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid order ID." });
//     }

//     const allowedNextStatus = {
//       Placed: "Confirmed",
//       Confirmed: "Shipped",
//       Shipped: "Delivered",
//     };

//     const order = await Order.findById(id);

//     if (!order) {
//       return res.status(404).json({ message: "Order not found." });
//     }

//     const productIds = order.items.map((item) => item.product);

//     const products = await Product.find({
//       _id: { $in: productIds },
//     }).select("_id seller");

//     // If any product is missing or belongs to another seller, reject the update.
//     const ownsEntireOrder =
//       products.length === productIds.length &&
//       products.every(
//         (product) =>
//           product.seller &&
//           product.seller.toString() === sellerId.toString()
//       );

//     if (!ownsEntireOrder) {
//       return res.status(403).json({
//         message:
//           "You cannot update this order because it contains products that you do not own, or a product is no longer available.",
//       });
//     }

//     if (order.orderStatus === "Cancelled") {
//       return res.status(400).json({
//         message: "Cancelled orders cannot be updated.",
//       });
//     }

//     if (allowedNextStatus[order.orderStatus] !== orderStatus) {
//       return res.status(400).json({
//         message: `You can only move this order from ${order.orderStatus} to ${allowedNextStatus[order.orderStatus] || "no further status"}.`,
//       });
//     }

//     order.orderStatus = orderStatus;
//     await order.save();

//     return res.status(200).json({
//       message: "Order status updated successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Update seller order status error:", error.message);
//     return res.status(500).json({
//       message: "Unable to update order status.",
//     });
//   }
// };

// const createOrderNotification = async (order, status) => {
//   const messages = {
//     Placed: {
//       title: "Order placed successfully",
//       message: `Your order ${order.orderId} has been placed successfully.`,
//     },
//     Confirmed: {
//       title: "Order confirmed",
//       message: `Your order ${order.orderId} has been confirmed by the seller.`,
//     },
//     Shipped: {
//       title: "Order shipped",
//       message: `Your order ${order.orderId} has been shipped.`,
//     },
//     Delivered: {
//       title: "Order delivered",
//       message: `Your order ${order.orderId} has been delivered.`,
//     },
//     Cancelled: {
//       title: "Order cancelled",
//       message: `Your order ${order.orderId} has been cancelled.`,
//     },
//   };

//   const notification = messages[status];

//   if (!notification) return;

//   await Notification.create({
//     user: order.buyer,
//     order: order._id,
//     title: notification.title,
//     message: notification.message,
//     orderStatus: status,
//   });
// };


// module.exports = {
//   placeOrder,
//   getMyOrders,
//   cancelOrder,
//   getSellerOrders,
//   updateSellerOrderStatus,
//   createOrderNotification,
// };


// const crypto = require("crypto");
// const mongoose = require("mongoose");
// const Order = require("../models/Order");
// const Product = require("../models/Product");
// const Notification = require("../models/Notification");

// // Create a notification for the buyer without interrupting order operations.
// const createOrderNotification = async (order, status) => {
//   try {
//     const messages = {
//       Placed: {
//         title: "Order placed successfully",
//         message: `Your order ${order.orderId} has been placed successfully.`,
//       },
//       Confirmed: {
//         title: "Order confirmed",
//         message: `Your order ${order.orderId} has been confirmed by the seller.`,
//       },
//       Shipped: {
//         title: "Order shipped",
//         message: `Your order ${order.orderId} has been shipped.`,
//       },
//       Delivered: {
//         title: "Order delivered",
//         message: `Your order ${order.orderId} has been delivered.`,
//       },
//       Cancelled: {
//         title: "Order cancelled",
//         message: `Your order ${order.orderId} has been cancelled.`,
//       },
//     };

//     const notification = messages[status];

//     if (!notification) return;

//     await Notification.create({
//       user: order.buyer,
//       order: order._id,
//       title: notification.title,
//       message: notification.message,
//       orderStatus: status,
//     });
//   } catch (error) {
//     console.error("Create order notification error:", error.message);
//   }
// };

// // Place a new order.
// const placeOrder = async (req, res) => {
//   try {
//     const { items, deliveryAddress } = req.body;

//     if (!Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({
//         message: "Your cart is empty.",
//       });
//     }

//     const requiredAddressFields = [
//       "fullName",
//       "phone",
//       "addressLine",
//       "city",
//       "state",
//       "postalCode",
//     ];

//     if (
//       !deliveryAddress ||
//       requiredAddressFields.some(
//         (field) =>
//           typeof deliveryAddress[field] !== "string" ||
//           !deliveryAddress[field].trim()
//       )
//     ) {
//       return res.status(400).json({
//         message: "Please provide all delivery address details.",
//       });
//     }

//     const quantities = new Map();

//     for (const item of items) {
//       if (
//         !item.productId ||
//         !mongoose.Types.ObjectId.isValid(item.productId) ||
//         !Number.isSafeInteger(item.quantity) ||
//         item.quantity < 1
//       ) {
//         return res.status(400).json({
//           message: "Invalid product or quantity in your cart.",
//         });
//       }

//       const productId = item.productId.toString();

//       quantities.set(
//         productId,
//         (quantities.get(productId) || 0) + item.quantity
//       );
//     }

//     const productIds = [...quantities.keys()];

//     const products = await Product.find({
//       _id: { $in: productIds },
//     });

//     if (products.length !== productIds.length) {
//       return res.status(400).json({
//         message: "One or more products are no longer available.",
//       });
//     }

//     const orderItems = products.map((product) => ({
//       product: product._id,
//       name: product.name,
//       image: product.image || "",
//       price: Number(product.price),
//       quantity: quantities.get(product._id.toString()),
//     }));

//     if (
//       orderItems.some(
//         (item) =>
//           !Number.isFinite(item.price) ||
//           item.price < 0
//       )
//     ) {
//       return res.status(400).json({
//         message: "A product has an invalid price.",
//       });
//     }

//     const totalAmount = Number(
//       orderItems
//         .reduce(
//           (total, item) =>
//             total + item.price * item.quantity,
//           0
//         )
//         .toFixed(2)
//     );

//     const order = await Order.create({
//       orderId: `ORD-${crypto.randomUUID()}`,
//       buyer: req.user.userId,
//       items: orderItems,
//       deliveryAddress: {
//         fullName: deliveryAddress.fullName.trim(),
//         phone: deliveryAddress.phone.trim(),
//         addressLine: deliveryAddress.addressLine.trim(),
//         city: deliveryAddress.city.trim(),
//         state: deliveryAddress.state.trim(),
//         postalCode: deliveryAddress.postalCode.trim(),
//       },
//       paymentMethod: "COD",
//       paymentStatus: "Pending",
//       totalAmount,
//       orderStatus: "Placed",
//     });

//     // Notify the buyer that the order was placed.
//     await createOrderNotification(order, "Placed");

//     return res.status(201).json({
//       message: "Order placed successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Place order error:", error.message);

//     return res.status(500).json({
//       message: "Unable to place your order.",
//     });
//   }
// };

// // Fetch orders belonging to the logged-in buyer.
// const getMyOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       buyer: req.user.userId,
//     }).sort({ createdAt: -1 });

//     return res.status(200).json({
//       message: "Orders fetched successfully.",
//       orders,
//     });
//   } catch (error) {
//     console.error("Fetch orders error:", error.message);

//     return res.status(500).json({
//       message: "Unable to fetch your orders.",
//     });
//   }
// };

// // Cancel an order belonging to the logged-in buyer.
// const cancelOrder = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({
//         message: "Invalid order ID.",
//       });
//     }

//     const order = await Order.findOne({
//       _id: id,
//       buyer: req.user.userId,
//     });

//     if (!order) {
//       return res.status(404).json({
//         message: "Order not found.",
//       });
//     }

//     if (order.orderStatus !== "Placed") {
//       return res.status(400).json({
//         message:
//           "This order can no longer be cancelled because its status has changed.",
//       });
//     }

//     order.orderStatus = "Cancelled";
//     await order.save();

//     // Notify the buyer that the order was cancelled.
//     await createOrderNotification(order, "Cancelled");

//     return res.status(200).json({
//       message: "Order cancelled successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Cancel order error:", error.message);

//     return res.status(500).json({
//       message: "Unable to cancel your order.",
//     });
//   }
// };

// // Fetch orders containing products belonging to this seller.
// const getSellerOrders = async (req, res) => {
//   try {
//     const sellerId = req.user.userId;

//     if (!mongoose.Types.ObjectId.isValid(sellerId)) {
//       return res.status(401).json({
//         message: "Invalid user account.",
//       });
//     }

//     const sellerProducts = await Product.find({
//       seller: sellerId,
//     }).select("_id");

//     const sellerProductIds = sellerProducts.map(
//       (product) => product._id.toString()
//     );

//     if (sellerProductIds.length === 0) {
//       return res.status(200).json({
//         message: "Seller orders fetched successfully.",
//         orders: [],
//       });
//     }

//     const orders = await Order.find({
//       "items.product": { $in: sellerProductIds },
//     })
//       .sort({ createdAt: -1 })
//       .lean();

//     const results = await Promise.all(
//       orders.map(async (order) => {
//         const allProductIds = order.items.map(
//           (item) => item.product
//         );

//         const allProducts = await Product.find({
//           _id: { $in: allProductIds },
//         })
//           .select("_id seller")
//           .lean();

//         const productSellerMap = new Map(
//           allProducts.map((product) => [
//             product._id.toString(),
//             product.seller?.toString(),
//           ])
//         );

//         const sellerItems = order.items.filter((item) =>
//           sellerProductIds.includes(item.product.toString())
//         );

//         const belongsEntirelyToSeller = order.items.every(
//           (item) =>
//             productSellerMap.get(item.product.toString()) ===
//             sellerId.toString()
//         );

//         return {
//           ...order,
//           items: sellerItems,
//           sellerTotal: Number(
//             sellerItems
//               .reduce(
//                 (total, item) =>
//                   total + item.price * item.quantity,
//                 0
//               )
//               .toFixed(2)
//           ),
//           sellerCanUpdateStatus: belongsEntirelyToSeller,
//         };
//       })
//     );

//     return res.status(200).json({
//       message: "Seller orders fetched successfully.",
//       orders: results,
//     });
//   } catch (error) {
//     console.error("Fetch seller orders error:", error.message);

//     return res.status(500).json({
//       message: "Unable to fetch seller orders.",
//     });
//   }
// };

// // Only a seller who owns every product in an order can update its status.
// const updateSellerOrderStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { orderStatus } = req.body;
//     const sellerId = req.user.userId;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({
//         message: "Invalid order ID.",
//       });
//     }

//     const allowedNextStatus = {
//       Placed: "Confirmed",
//       Confirmed: "Shipped",
//       Shipped: "Delivered",
//     };

//     const order = await Order.findById(id);

//     if (!order) {
//       return res.status(404).json({
//         message: "Order not found.",
//       });
//     }

//     const productIds = order.items.map(
//       (item) => item.product
//     );

//     const products = await Product.find({
//       _id: { $in: productIds },
//     }).select("_id seller");

//     const ownsEntireOrder =
//       products.length === productIds.length &&
//       products.every(
//         (product) =>
//           product.seller &&
//           product.seller.toString() === sellerId.toString()
//       );

//     if (!ownsEntireOrder) {
//       return res.status(403).json({
//         message:
//           "You cannot update this order because it contains products that you do not own, or a product is no longer available.",
//       });
//     }

//     if (order.orderStatus === "Cancelled") {
//       return res.status(400).json({
//         message: "Cancelled orders cannot be updated.",
//       });
//     }

//     if (allowedNextStatus[order.orderStatus] !== orderStatus) {
//       return res.status(400).json({
//         message: `You can only move this order from ${order.orderStatus} to ${
//           allowedNextStatus[order.orderStatus] || "no further status"
//         }.`,
//       });
//     }

//     order.orderStatus = orderStatus;
//     await order.save();

//     // Notify the buyer about the new order status.
//     await createOrderNotification(order, orderStatus);

//     return res.status(200).json({
//       message: "Order status updated successfully.",
//       order,
//     });
//   } catch (error) {
//     console.error("Update seller order status error:", error.message);

//     return res.status(500).json({
//       message: "Unable to update order status.",
//     });
//   }
// };

// const createSellerOrderNotifications = async (order, products) => {
//   try {
//     const sellerOrders = new Map();

//     for (const item of order.items) {
//       const product = products.find(
//         (product) =>
//           product._id.toString() === item.product.toString()
//       );

//       if (!product || !product.seller) {
//         continue;
//       }

//       const sellerId = product.seller.toString();

//       if (!sellerOrders.has(sellerId)) {
//         sellerOrders.set(sellerId, []);
//       }

//       sellerOrders.get(sellerId).push(item.name);
//     }

//     const notifications = [];

//     for (const [sellerId, productNames] of sellerOrders) {
//       notifications.push({
//         user: sellerId,
//         order: order._id,
//         title: "New order received",
//         message: `A buyer placed order ${order.orderId} for: ${productNames.join(", ")}.`,
//         orderStatus: "Placed",
//       });
//     }

//     if (notifications.length > 0) {
//       await Notification.insertMany(notifications);
//     }
//   } catch (error) {
//     console.error(
//       "Create seller order notifications error:",
//       error.message
//     );
//   }
// };


// module.exports = {
//   placeOrder,
//   getMyOrders,
//   cancelOrder,
//   getSellerOrders,
//   updateSellerOrderStatus,
//   createSellerOrderNotifications
// };




const crypto = require("crypto");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Notification = require("../models/Notification");

// Create a notification for the buyer.
const createOrderNotification = async (order, status) => {
  try {
    const messages = {
      Placed: {
        title: "Order placed successfully",
        message: `Your order ${order.orderId} has been placed successfully.`,
      },
      Confirmed: {
        title: "Order confirmed",
        message: `Your order ${order.orderId} has been confirmed by the seller.`,
      },
      Shipped: {
        title: "Order shipped",
        message: `Your order ${order.orderId} has been shipped.`,
      },
      Delivered: {
        title: "Order delivered",
        message: `Your order ${order.orderId} has been delivered.`,
      },
      Cancelled: {
        title: "Order cancelled",
        message: `Your order ${order.orderId} has been cancelled.`,
      },
    };

    const notification = messages[status];

    if (!notification) return;

    await Notification.create({
      user: order.buyer,
      order: order._id,
      title: notification.title,
      message: notification.message,
      orderStatus: status,
    });
  } catch (error) {
    console.error("Create buyer notification error:", error.message);
  }
};

// Create notifications for sellers whose products were ordered.
const createSellerOrderNotifications = async (order, products) => {
  try {
    const sellerProducts = new Map();

    for (const product of products) {
      if (!product.seller) continue;

      const sellerId = product.seller.toString();

      if (!sellerProducts.has(sellerId)) {
        sellerProducts.set(sellerId, []);
      }

      sellerProducts.get(sellerId).push(product._id.toString());
    }

    const notifications = [];

    for (const [sellerId, productIds] of sellerProducts) {
      const productIdSet = new Set(productIds);

      const sellerItems = order.items.filter((item) =>
        productIdSet.has(item.product.toString())
      );

      if (sellerItems.length === 0) continue;

      const productNames = sellerItems.map((item) => item.name);

      notifications.push({
        user: sellerId,
        order: order._id,
        title: "New order received",
        message: `A buyer placed order ${order.orderId} for: ${productNames.join(", ")}.`,
        orderStatus: "Placed",
      });
    }

    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }
  } catch (error) {
    console.error(
      "Create seller order notifications error:",
      error.message
    );
  }
};

// Place a new order.
const placeOrder = async (req, res) => {
  try {
    const { items, deliveryAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    const requiredAddressFields = [
      "fullName",
      "phone",
      "addressLine",
      "city",
      "state",
      "postalCode",
    ];

    if (
      !deliveryAddress ||
      requiredAddressFields.some(
        (field) =>
          typeof deliveryAddress[field] !== "string" ||
          !deliveryAddress[field].trim()
      )
    ) {
      return res.status(400).json({
        message: "Please provide all delivery address details.",
      });
    }

    const quantities = new Map();

    for (const item of items) {
      if (
        !item.productId ||
        !mongoose.Types.ObjectId.isValid(item.productId) ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity in your cart.",
        });
      }

      const productId = item.productId.toString();

      quantities.set(
        productId,
        (quantities.get(productId) || 0) + item.quantity
      );
    }

    const productIds = [...quantities.keys()];

    const products = await Product.find({
      _id: { $in: productIds },
    });

    if (products.length !== productIds.length) {
      return res.status(400).json({
        message: "One or more products are no longer available.",
      });
    }

    const orderItems = products.map((product) => ({
      product: product._id,
      name: product.name,
      image: product.image || "",
      price: Number(product.price),
      quantity: quantities.get(product._id.toString()),
    }));

    if (
      orderItems.some(
        (item) =>
          !Number.isFinite(item.price) ||
          item.price < 0
      )
    ) {
      return res.status(400).json({
        message: "A product has an invalid price.",
      });
    }

    const totalAmount = Number(
      orderItems
        .reduce(
          (total, item) =>
            total + item.price * item.quantity,
          0
        )
        .toFixed(2)
    );

    const order = await Order.create({
      orderId: `ORD-${crypto.randomUUID()}`,
      buyer: req.user.userId,
      items: orderItems,
      deliveryAddress: {
        fullName: deliveryAddress.fullName.trim(),
        phone: deliveryAddress.phone.trim(),
        addressLine: deliveryAddress.addressLine.trim(),
        city: deliveryAddress.city.trim(),
        state: deliveryAddress.state.trim(),
        postalCode: deliveryAddress.postalCode.trim(),
      },
      paymentMethod: "COD",
      paymentStatus: "Pending",
      totalAmount,
      orderStatus: "Placed",
    });

    // Notify the buyer.
    await createOrderNotification(order, "Placed");

    // Notify the sellers whose products were ordered.
    await createSellerOrderNotifications(order, products);

    return res.status(201).json({
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    console.error("Place order error:", error.message);

    return res.status(500).json({
      message: "Unable to place your order.",
    });
  }
};

// Fetch orders belonging to the logged-in buyer.
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      buyer: req.user.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Orders fetched successfully.",
      orders,
    });
  } catch (error) {
    console.error("Fetch orders error:", error.message);

    return res.status(500).json({
      message: "Unable to fetch your orders.",
    });
  }
};

// Cancel an order belonging to the logged-in buyer.
const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: id,
      buyer: req.user.userId,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    if (order.orderStatus !== "Placed") {
      return res.status(400).json({
        message:
          "This order can no longer be cancelled because its status has changed.",
      });
    }

    order.orderStatus = "Cancelled";
    await order.save();

    await createOrderNotification(order, "Cancelled");

    // Notify the affected sellers about the cancellation.
    const productIds = order.items.map((item) => item.product);

    const products = await Product.find({
      _id: { $in: productIds },
    });

    await createSellerOrderNotificationsWithStatus(
      order,
      products,
      "Cancelled"
    );

    return res.status(200).json({
      message: "Order cancelled successfully.",
      order,
    });
  } catch (error) {
    console.error("Cancel order error:", error.message);

    return res.status(500).json({
      message: "Unable to cancel your order.",
    });
  }
};

// Fetch orders containing products belonging to this seller.
const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user.userId;

    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(401).json({
        message: "Invalid user account.",
      });
    }

    const sellerProducts = await Product.find({
      seller: sellerId,
    }).select("_id");

    const sellerProductIds = sellerProducts.map(
      (product) => product._id.toString()
    );

    if (sellerProductIds.length === 0) {
      return res.status(200).json({
        message: "Seller orders fetched successfully.",
        orders: [],
      });
    }

    const orders = await Order.find({
      "items.product": { $in: sellerProductIds },
    })
      .sort({ createdAt: -1 })
      .lean();

    const results = await Promise.all(
      orders.map(async (order) => {
        const allProductIds = order.items.map(
          (item) => item.product
        );

        const allProducts = await Product.find({
          _id: { $in: allProductIds },
        })
          .select("_id seller")
          .lean();

        const productSellerMap = new Map(
          allProducts.map((product) => [
            product._id.toString(),
            product.seller?.toString(),
          ])
        );

        const sellerItems = order.items.filter((item) =>
          sellerProductIds.includes(item.product.toString())
        );

        const belongsEntirelyToSeller = order.items.every(
          (item) =>
            productSellerMap.get(item.product.toString()) ===
            sellerId.toString()
        );

        return {
          ...order,
          items: sellerItems,
          sellerTotal: Number(
            sellerItems
              .reduce(
                (total, item) =>
                  total + item.price * item.quantity,
                0
              )
              .toFixed(2)
          ),
          sellerCanUpdateStatus: belongsEntirelyToSeller,
        };
      })
    );

    return res.status(200).json({
      message: "Seller orders fetched successfully.",
      orders: results,
    });
  } catch (error) {
    console.error("Fetch seller orders error:", error.message);

    return res.status(500).json({
      message: "Unable to fetch seller orders.",
    });
  }
};

// Create seller notifications for order status changes.
const createSellerOrderNotificationsWithStatus = async (
  order,
  products,
  status
) => {
  try {
    const sellerProducts = new Map();

    for (const product of products) {
      if (!product.seller) continue;

      const sellerId = product.seller.toString();

      if (!sellerProducts.has(sellerId)) {
        sellerProducts.set(sellerId, []);
      }

      sellerProducts.get(sellerId).push(product._id.toString());
    }

    const notifications = [];

    for (const [sellerId, productIds] of sellerProducts) {
      const productIdSet = new Set(productIds);

      const sellerItems = order.items.filter((item) =>
        productIdSet.has(item.product.toString())
      );

      if (sellerItems.length === 0) continue;

      const titles = {
        Cancelled: "Order cancelled",
      };

      notifications.push({
        user: sellerId,
        order: order._id,
        title: titles[status] || "Order updated",
        message: `Order ${order.orderId} status changed to ${status}. Products: ${sellerItems
          .map((item) => item.name)
          .join(", ")}.`,
        orderStatus: status,
      });
    }

    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }
  } catch (error) {
    console.error(
      "Create seller status notifications error:",
      error.message
    );
  }
};

// Only a seller who owns every product in an order can update its status.
const updateSellerOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;
    const sellerId = req.user.userId;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid order ID.",
      });
    }

    const allowedNextStatus = {
      Placed: "Confirmed",
      Confirmed: "Shipped",
      Shipped: "Delivered",
    };

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    const productIds = order.items.map(
      (item) => item.product
    );

    const products = await Product.find({
      _id: { $in: productIds },
    }).select("_id seller");

    const ownsEntireOrder =
      products.length === productIds.length &&
      products.every(
        (product) =>
          product.seller &&
          product.seller.toString() === sellerId.toString()
      );

    if (!ownsEntireOrder) {
      return res.status(403).json({
        message:
          "You cannot update this order because it contains products that you do not own, or a product is no longer available.",
      });
    }

    if (order.orderStatus === "Cancelled") {
      return res.status(400).json({
        message: "Cancelled orders cannot be updated.",
      });
    }

    if (allowedNextStatus[order.orderStatus] !== orderStatus) {
      return res.status(400).json({
        message: `You can only move this order from ${order.orderStatus} to ${
          allowedNextStatus[order.orderStatus] || "no further status"
        }.`,
      });
    }

    order.orderStatus = orderStatus;
    await order.save();

    // Notify the buyer about the new order status.
    await createOrderNotification(order, orderStatus);

    return res.status(200).json({
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    console.error("Update seller order status error:", error.message);

    return res.status(500).json({
      message: "Unable to update order status.",
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  cancelOrder,
  getSellerOrders,
  updateSellerOrderStatus,
};

