// const Product = require("../models/Product");
// const cloudinary = require("../config/cloudinary");

// const uploadImageToCloudinary = async (file) => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(
//       {
//         folder: "product-store/products",
//         resource_type: "image",
//       },
//       (error, result) => {
//         if (error) {
//           reject(error);
//         } else {
//           resolve(result);
//         }
//       }
//     );

//     stream.end(file.buffer);
//   });
// };

// const deleteImageFromCloudinary = async (imageUrl) => {
//   if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) {
//     return;
//   }

//   try {
//     const parts = imageUrl.split("/upload/")[1];

//     if (!parts) {
//       return;
//     }

//     const pathWithoutVersion = parts.replace(
//       /^v\d+\//,
//       ""
//     );

//     const publicIdWithExtension =
//       pathWithoutVersion.substring(
//         0,
//         pathWithoutVersion.lastIndexOf(".")
//       );

//     await cloudinary.uploader.destroy(
//       publicIdWithExtension,
//       {
//         resource_type: "image",
//       }
//     );
//   } catch (error) {
//     console.error(
//       "Cloudinary delete error:",
//       error.message
//     );
//   }
// };

// const addProduct = async (req, res) => {
//   try {
//     const { name, category, price } = req.body;

//     if (!name || !category || price === undefined) {
//       return res.status(400).json({
//         message:
//           "Name, category and price are required",
//       });
//     }

//     if (!req.file) {
//       return res.status(400).json({
//         message: "Product image is required",
//       });
//     }

//     const uploadResult =
//       await uploadImageToCloudinary(req.file);

//     const product = await Product.create({
//       name,
//       category,
//       price: Number(price),
//       image: uploadResult.secure_url,
//     });

//     res.status(201).json({
//       message: "Product added successfully",
//       product,
//     });
//   } catch (error) {
//     console.error("Add product error:", error);

//     res.status(500).json({
//       message: "Failed to add product",
//     });
//   }
// };

// const getProducts = async (req, res) => {
//   try {
//     const products = await Product.find().sort({
//       createdAt: -1,
//     });

//     res.status(200).json({
//       products,
//     });
//   } catch (error) {
//     console.error("Get products error:", error);

//     res.status(500).json({
//       message: "Failed to get products",
//     });
//   }
// };

// const updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, category, price } = req.body;

//     const product = await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     if (!name || !category || price === undefined) {
//       return res.status(400).json({
//         message:
//           "Name, category and price are required",
//       });
//     }

//     product.name = name;
//     product.category = category;
//     product.price = Number(price);

//     if (req.file) {
//       const oldImage = product.image;

//       const uploadResult =
//         await uploadImageToCloudinary(req.file);

//       product.image = uploadResult.secure_url;

//       await deleteImageFromCloudinary(oldImage);
//     }

//     await product.save();

//     res.status(200).json({
//       message: "Product updated successfully",
//       product,
//     });
//   } catch (error) {
//     console.error("Update product error:", error);

//     res.status(500).json({
//       message: "Failed to update product",
//     });
//   }
// };

// const deleteProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const product = await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     await deleteImageFromCloudinary(product.image);

//     await Product.findByIdAndDelete(id);

//     res.status(200).json({
//       message: "Product deleted successfully",
//     });
//   } catch (error) {
//     console.error("Delete product error:", error);

//     res.status(500).json({
//       message: "Failed to delete product",
//     });
//   }
// };

// module.exports = {
//   addProduct,
//   getProducts,
//   updateProduct,
//   deleteProduct,
// };
// const Product = require("../models/Product");
// const cloudinary = require("../config/cloudinary");

// const uploadImageToCloudinary = async (file) => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(
//       {
//         folder: "product-store/products",
//         resource_type: "image",
//       },
//       (error, result) => {
//         if (error) {
//           reject(error);
//         } else {
//           resolve(result);
//         }
//       }
//     );

//     stream.end(file.buffer);
//   });
// };

// const deleteImageFromCloudinary = async (imageUrl) => {
//   if (
//     !imageUrl ||
//     !imageUrl.includes("res.cloudinary.com")
//   ) {
//     return;
//   }

//   try {
//     const parts = imageUrl.split("/upload/")[1];

//     if (!parts) {
//       return;
//     }

//     const pathWithoutVersion = parts.replace(
//       /^v\d+\//,
//       ""
//     );

//     const lastDot =
//       pathWithoutVersion.lastIndexOf(".");

//     const publicId =
//       lastDot !== -1
//         ? pathWithoutVersion.substring(
//             0,
//             lastDot
//           )
//         : pathWithoutVersion;

//     await cloudinary.uploader.destroy(
//       publicId,
//       {
//         resource_type: "image",
//       }
//     );
//   } catch (error) {
//     console.error(
//       "Cloudinary delete error:",
//       error.message
//     );
//   }
// };

// const addProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       category,
//       price,
//     } = req.body;

//     if (
//       !name ||
//       !category ||
//       price === undefined
//     ) {
//       return res.status(400).json({
//         message:
//           "Name, category and price are required",
//       });
//     }

//     if (!req.file) {
//       return res.status(400).json({
//         message: "Product image is required",
//       });
//     }

//     const uploadResult =
//       await uploadImageToCloudinary(
//         req.file
//       );

//     const product = await Product.create({
//       name,
//       category,
//       price: Number(price),
//       image: uploadResult.secure_url,
//     });

//     res.status(201).json({
//       message: "Product added successfully",
//       product,
//     });
//   } catch (error) {
//     console.error(
//       "Add product error:",
//       error
//     );

//     res.status(500).json({
//       message: "Failed to add product",
//     });
//   }
// };

// const getProducts = async (req, res) => {
//   try {
//     const products =
//       await Product.find().sort({
//         createdAt: -1,
//       });

//     res.status(200).json({
//       products,
//     });
//   } catch (error) {
//     console.error(
//       "Get products error:",
//       error
//     );

//     res.status(500).json({
//       message: "Failed to get products",
//     });
//   }
// };

// const getProductById = async (
//   req,
//   res
// ) => {
//   try {
//     const { id } = req.params;

//     const product =
//       await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.status(200).json({
//       product,
//     });
//   } catch (error) {
//     console.error(
//       "Get product by ID error:",
//       error
//     );

//     res.status(500).json({
//       message: "Failed to get product",
//     });
//   }
// };

// const updateProduct = async (
//   req,
//   res
// ) => {
//   try {
//     const { id } = req.params;

//     const {
//       name,
//       category,
//       price,
//     } = req.body;

//     const product =
//       await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     if (
//       !name ||
//       !category ||
//       price === undefined
//     ) {
//       return res.status(400).json({
//         message:
//           "Name, category and price are required",
//       });
//     }

//     product.name = name;
//     product.category = category;
//     product.price = Number(price);

//     if (req.file) {
//       const oldImage =
//         product.image;

//       const uploadResult =
//         await uploadImageToCloudinary(
//           req.file
//         );

//       product.image =
//         uploadResult.secure_url;

//       await deleteImageFromCloudinary(
//         oldImage
//       );
//     }

//     await product.save();

//     res.status(200).json({
//       message:
//         "Product updated successfully",
//       product,
//     });
//   } catch (error) {
//     console.error(
//       "Update product error:",
//       error
//     );

//     res.status(500).json({
//       message:
//         "Failed to update product",
//     });
//   }
// };

// const deleteProduct = async (
//   req,
//   res
// ) => {
//   try {
//     const { id } = req.params;

//     const product =
//       await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     await deleteImageFromCloudinary(
//       product.image
//     );

//     await Product.findByIdAndDelete(id);

//     res.status(200).json({
//       message:
//         "Product deleted successfully",
//     });
//   } catch (error) {
//     console.error(
//       "Delete product error:",
//       error
//     );

//     res.status(500).json({
//       message:
//         "Failed to delete product",
//     });
//   }
// };

// module.exports = {
//   addProduct,
//   getProducts,
//   getProductById,
//   updateProduct,
//   deleteProduct,
// };

// const Product = require("../models/Product");
// const cloudinary = require("../config/cloudinary");

// // Upload image to Cloudinary
// const uploadImageToCloudinary = (file) => {
//     return new Promise((resolve, reject) => {
//         const uploadStream = cloudinary.uploader.upload_stream(
//             {
//                 folder: "product-store/products",
//                 resource_type: "image",
//             },
//             (error, result) => {
//                 if (error) {
//                     return reject(error);
//                 }

//                 resolve(result);
//             }
//         );

//         uploadStream.end(file.buffer);
//     });
// };

// // Delete image from Cloudinary
// const deleteImageFromCloudinary = async (imageUrl) => {
//     try {
//         if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) {
//             return;
//         }

//         const uploadPath = imageUrl.split("/upload/")[1];

//         if (!uploadPath) {
//             return;
//         }

//         // Remove the version prefix, such as v1791358221/
//         const pathWithoutVersion = uploadPath.replace(/^v\d+\//, "");

//         // Remove the file extension
//         const publicId = pathWithoutVersion.replace(/\.[^/.]+$/, "");

//         await cloudinary.uploader.destroy(publicId, {
//             resource_type: "image",
//         });
//     } catch (error) {
//         console.error("Cloudinary image deletion error:", error);
//     }
// };

// // Add a new product
// const addProduct = async (req, res) => {
//     try {
//         const { name, category, price } = req.body;

//         if (!name || !category || price === undefined || price === "") {
//             return res.status(400).json({
//                 message: "Name, category, and price are required",
//             });
//         }

//         if (!req.user || !req.user.userId) {
//             return res.status(401).json({
//                 message: "Please log in to add a product",
//             });
//         }

//         if (!req.file) {
//             return res.status(400).json({
//                 message: "Please upload a product image",
//             });
//         }

//         const numericPrice = Number(price);

//         if (!Number.isFinite(numericPrice) || numericPrice < 0) {
//             return res.status(400).json({
//                 message: "Please enter a valid price",
//             });
//         }

//         const uploadResult = await uploadImageToCloudinary(req.file);

//         const product = await Product.create({
//             name: name.trim(),
//             category: category.trim(),
//             price: numericPrice,
//             image: uploadResult.secure_url,
//             seller: req.user.userId,
//         });

//         return res.status(201).json({
//             message: "Product added successfully",
//             product,
//         });
//     } catch (error) {
//         console.error("Add product error:", error);

//         return res.status(500).json({
//             message: "Failed to add product",
//         });
//     }
// };

// // Get all products
// const getProducts = async (req, res) => {
//     try {
//         const products = await Product.find().sort({
//             createdAt: -1,
//         });

//         return res.status(200).json({
//             products,
//         });
//     } catch (error) {
//         console.error("Get products error:", error);

//         return res.status(500).json({
//             message: "Failed to fetch products",
//         });
//     }
// };

// // Get a single product by ID
// const getProductById = async (req, res) => {
//     try {
//         const product = await Product.findById(req.params.id);

//         if (!product) {
//             return res.status(404).json({
//                 message: "Product not found",
//             });
//         }

//         return res.status(200).json({
//             product,
//         });
//     } catch (error) {
//         console.error("Get product error:", error);

//         if (error.name === "CastError") {
//             return res.status(400).json({
//                 message: "Invalid product ID",
//             });
//         }

//         return res.status(500).json({
//             message: "Failed to fetch product",
//         });
//     }
// };

// // Update a product
// const updateProduct = async (req, res) => {
//     try {
//         const { name, category, price } = req.body;

//         const product = await Product.findById(req.params.id);

//         if (!product) {
//             return res.status(404).json({
//                 message: "Product not found",
//             });
//         }

//         if (name !== undefined) {
//             if (!name.trim()) {
//                 return res.status(400).json({
//                     message: "Product name cannot be empty",
//                 });
//             }

//             product.name = name.trim();
//         }

//         if (category !== undefined) {
//             if (!category.trim()) {
//                 return res.status(400).json({
//                     message: "Product category cannot be empty",
//                 });
//             }

//             product.category = category.trim();
//         }

//         if (price !== undefined) {
//             const numericPrice = Number(price);

//             if (price === "" || !Number.isFinite(numericPrice) || numericPrice < 0) {
//                 return res.status(400).json({
//                     message: "Please enter a valid price",
//                 });
//             }

//             product.price = numericPrice;
//         }

//         if (req.file) {
//             const uploadResult = await uploadImageToCloudinary(req.file);

//             const oldImage = product.image;

//             product.image = uploadResult.secure_url;

//             await deleteImageFromCloudinary(oldImage);
//         }

//         await product.save();

//         return res.status(200).json({
//             message: "Product updated successfully",
//             product,
//         });
//     } catch (error) {
//         console.error("Update product error:", error);

//         if (error.name === "CastError") {
//             return res.status(400).json({
//                 message: "Invalid product ID",
//             });
//         }

//         return res.status(500).json({
//             message: "Failed to update product",
//         });
//     }
// };

// // Delete a product
// const deleteProduct = async (req, res) => {
//     try {
//         const product = await Product.findById(req.params.id);

//         if (!product) {
//             return res.status(404).json({
//                 message: "Product not found",
//             });
//         }

//         await deleteImageFromCloudinary(product.image);

//         await Product.findByIdAndDelete(req.params.id);

//         return res.status(200).json({
//             message: "Product deleted successfully",
//         });
//     } catch (error) {
//         console.error("Delete product error:", error);

//         if (error.name === "CastError") {
//             return res.status(400).json({
//                 message: "Invalid product ID",
//             });
//         }

//         return res.status(500).json({
//             message: "Failed to delete product",
//         });
//     }
// };

// module.exports = {
//     addProduct,
//     getProducts,
//     getProductById,
//     updateProduct,
//     deleteProduct,
// };


const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");

// Upload image to Cloudinary
const uploadImageToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "product-store/products",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(file.buffer);
    });
};

// Delete image from Cloudinary
const deleteImageFromCloudinary = async (imageUrl) => {
    try {
        if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) {
            return;
        }

        const uploadPath = imageUrl.split("/upload/")[1];

        if (!uploadPath) {
            return;
        }

        // Remove the version prefix, such as v1791358221/
        const pathWithoutVersion = uploadPath.replace(/^v\d+\//, "");

        // Remove the file extension
        const publicId = pathWithoutVersion.replace(/\.[^/.]+$/, "");

        await cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
        });
    } catch (error) {
        console.error("Cloudinary image deletion error:", error);
    }
};

// Add a new product
const addProduct = async (req, res) => {
    try {
        const { name, category, price } = req.body;

        if (
            !name ||
            !name.trim() ||
            !category ||
            !category.trim() ||
            price === undefined ||
            price === ""
        ) {
            return res.status(400).json({
                message: "Name, category, and price are required",
            });
        }

        if (!req.user || !req.user.userId) {
            return res.status(401).json({
                message: "Please log in to add a product",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a product image",
            });
        }

        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice < 0) {
            return res.status(400).json({
                message: "Please enter a valid price",
            });
        }

        const uploadResult = await uploadImageToCloudinary(req.file);

        const product = await Product.create({
            name: name.trim(),
            category: category.trim(),
            price: numericPrice,
            image: uploadResult.secure_url,
            seller: req.user.userId,
        });

        return res.status(201).json({
            message: "Product added successfully",
            product,
        });
    } catch (error) {
        console.error("Add product error:", error);

        return res.status(500).json({
            message: "Failed to add product",
        });
    }
};

// Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({
            createdAt: -1,
        });

        return res.status(200).json({
            products,
        });
    } catch (error) {
        console.error("Get products error:", error);

        return res.status(500).json({
            message: "Failed to fetch products",
        });
    }
};

// Get a single product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        return res.status(200).json({
            product,
        });
    } catch (error) {
        console.error("Get product error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        return res.status(500).json({
            message: "Failed to fetch product",
        });
    }
};

// Update a product
const updateProduct = async (req, res) => {
    try {
        const { name, category, price } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        // Only the product's owner can update it
        if (product.seller.toString() !== req.user.userId) {
            return res.status(403).json({
                message: "You are not authorized to update this product",
            });
        }

        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    message: "Product name cannot be empty",
                });
            }

            product.name = name.trim();
        }

        if (category !== undefined) {
            if (typeof category !== "string" || !category.trim()) {
                return res.status(400).json({
                    message: "Product category cannot be empty",
                });
            }

            product.category = category.trim();
        }

        if (price !== undefined) {
            const numericPrice = Number(price);

            if (
                price === "" ||
                !Number.isFinite(numericPrice) ||
                numericPrice < 0
            ) {
                return res.status(400).json({
                    message: "Please enter a valid price",
                });
            }

            product.price = numericPrice;
        }

        if (req.file) {
            const uploadResult = await uploadImageToCloudinary(req.file);
            const oldImage = product.image;

            product.image = uploadResult.secure_url;

            await deleteImageFromCloudinary(oldImage);
        }

        await product.save();

        return res.status(200).json({
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        console.error("Update product error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        return res.status(500).json({
            message: "Failed to update product",
        });
    }
};

// Delete a product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        // Only the product's owner can delete it
        if (product.seller.toString() !== req.user.userId) {
            return res.status(403).json({
                message: "You are not authorized to delete this product",
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        await deleteImageFromCloudinary(product.image);

        return res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        console.error("Delete product error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        return res.status(500).json({
            message: "Failed to delete product",
        });
    }
};

module.exports = {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};
