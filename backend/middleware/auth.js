// const jwt = require("jsonwebtoken");

// const protect = (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith("Bearer ")) {
//             return res.status(401).json({
//                 message: "Please log in to continue",
//             });
//         }

//         const token = authHeader.split(" ")[1];

//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         );

//         req.user = {
//             userId: decoded.userId,
//         };

//         next();
//     } catch (error) {
//         return res.status(401).json({
//             message: "Invalid or expired token. Please log in again.",
//         });
//     }
// };

// module.exports = protect;


const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Please log in to continue",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.userId).select(
            "_id name email role"
        );

        if (!user) {
            return res.status(401).json({
                message: "User account not found",
            });
        }

        req.user = {
            userId: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token. Please log in again.",
        });
    }
};

const requireSeller = (req, res, next) => {
    if (req.user?.role !== "seller") {
        return res.status(403).json({
            message: "Seller access required",
        });
    }

    next();
};

module.exports = protect;
module.exports.requireSeller = requireSeller;
