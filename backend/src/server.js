// // const express = require("express");
// // const cors = require("cors");
// // const dotenv = require("dotenv");

// // const connectDB = require("../config/db");
// // const authRoutes = require("../routes/authRoutes");
// // const productRoutes = require("../routes/productRoutes");
// // dotenv.config();

// // const app = express();

// // connectDB();

// // app.use(cors());
// // app.use(express.json());
// // app.use("/api/auth", authRoutes);
// // app.use("/api/products", productRoutes);
// // app.get("/", (req, res) => {
// //   res.json({
// //     message: "Product Selling Website API is running",
// //   });
// // });

// // const PORT = process.env.PORT || 5000;

// // app.listen(PORT, () => {
// //   console.log(`Server running on port ${PORT}`);
// // });

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const connectDB = require("../config/db");
// const authRoutes = require("../routes/authRoutes");
// const productRoutes = require("../routes/productRoutes");
// const categoryRoutes = require("../routes/categoryRoutes");
// const app = express();

// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/categories", categoryRoutes);
// app.get("/", (req, res) => {
//   res.json({
//     message: "Product Selling Website API is running",
//   });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");
const authRoutes = require("../routes/authRoutes");
const productRoutes = require("../routes/productRoutes");
const categoryRoutes = require("../routes/categoryRoutes");
const orderRoutes = require("../routes/orderRoutes");
const notificationRoutes = require("../routes/notificationRoutes");

const app = express();

const assignSellerRoles = async () => {
  try {
    const sellerEmails = [
      "divya@gmail.com",
      "logesh@gmail.com",
    ];

    const result = await User.updateMany(
      {
        email: {
          $in: sellerEmails,
        },
      },
      {
        $set: {
          role: "seller",
        },
      }
    );

    console.log(
      `Seller roles assigned. Matched: ${result.matchedCount}, Updated: ${result.modifiedCount}`
    );
  } catch (error) {
    console.error("Error assigning seller roles:", error.message);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    await assignSellerRoles();

    app.use(cors());
    app.use(express.json());

    app.use("/api/auth", authRoutes);
    app.use("/api/products", productRoutes);
    app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
 app.use("/api/notifications", notificationRoutes);
    app.get("/", (req, res) => {
      res.json({
        message: "Product Selling Website API is running",
      });
    });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();

