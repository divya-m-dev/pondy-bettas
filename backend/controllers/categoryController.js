
// const Category = require("../models/Category");

// // Get all active categories
// const getCategories = async (req, res) => {
//   try {
//     const categories = await Category.find({
//       isActive: true,
//     }).sort({ name: 1 });

//     return res.status(200).json({
//       categories,
//     });
//   } catch (error) {
//     console.error("Get categories error:", error.message);

//     return res.status(500).json({
//       message: "Failed to get categories",
//     });
//   }
// };

// // Add a new category
// const addCategory = async (req, res) => {
//   try {
//     const { name, description = "" } = req.body;

//     if (!name || !name.trim()) {
//       return res.status(400).json({
//         message: "Category name is required",
//       });
//     }

//     const normalizedName = name.trim();

//     const existingCategory = await Category.findOne({
//       name: {
//         $regex: `^${normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
//         $options: "i",
//       },
//     });

//     if (existingCategory) {
//       return res.status(409).json({
//         message: "This category already exists",
//       });
//     }

//     const category = await Category.create({
//       name: normalizedName,
//       description: description.trim(),
//     });

//     return res.status(201).json({
//       message: "Category added successfully",
//       category,
//     });
//   } catch (error) {
//     console.error("Add category error:", error.message);

//     return res.status(500).json({
//       message: "Failed to add category",
//     });
//   }
// };

// // Edit a category
// const updateCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, description } = req.body;

//     if (!name || !name.trim()) {
//       return res.status(400).json({
//         message: "Category name is required",
//       });
//     }

//     const category = await Category.findById(id);

//     if (!category) {
//       return res.status(404).json({
//         message: "Category not found",
//       });
//     }

//     const normalizedName = name.trim();

//     const duplicate = await Category.findOne({
//       _id: { $ne: id },
//       name: {
//         $regex: `^${normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
//         $options: "i",
//       },
//     });

//     if (duplicate) {
//       return res.status(409).json({
//         message: "This category name already exists",
//       });
//     }

//     category.name = normalizedName;

//     if (description !== undefined) {
//       category.description = description.trim();
//     }

//     await category.save();

//     return res.status(200).json({
//       message: "Category updated successfully",
//       category,
//     });
//   } catch (error) {
//     console.error("Update category error:", error.message);

//     return res.status(500).json({
//       message: "Failed to update category",
//     });
//   }
// };

// // Deactivate a category without deleting its data
// const deactivateCategory = async (req, res) => {
//   try {
//     const category = await Category.findById(req.params.id);

//     if (!category) {
//       return res.status(404).json({
//         message: "Category not found",
//       });
//     }

//     category.isActive = false;
//     await category.save();

//     return res.status(200).json({
//       message: "Category deactivated successfully",
//       category,
//     });
//   } catch (error) {
//     console.error("Deactivate category error:", error);

//     return res.status(500).json({
//       message: "Failed to deactivate category",
//       error: error.message,
//     });
//   }
// };


// module.exports = {
//   getCategories,
//   addCategory,
//   updateCategory,
//   deactivateCategory,
// };

const mongoose = require("mongoose");
const Category = require("../models/Category");

// Escape special characters before using a category name in a regex
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Validate category ID
const isValidCategoryId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

// Get all active categories
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({
            isActive: true,
        }).sort({ name: 1 });

        return res.status(200).json({
            categories,
        });
    } catch (error) {
        console.error("Get categories error:", error.message);

        return res.status(500).json({
            message: "Failed to get categories",
        });
    }
};

// Add a new category
const addCategory = async (req, res) => {
    try {
        const { name, description = "" } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        if (typeof description !== "string") {
            return res.status(400).json({
                message: "Category description must be text",
            });
        }

        const normalizedName = name.trim();

        const existingCategory = await Category.findOne({
            name: {
                $regex: `^${escapeRegex(normalizedName)}$`,
                $options: "i",
            },
        });

        if (existingCategory) {
            return res.status(409).json({
                message: "This category already exists",
            });
        }

        const category = await Category.create({
            name: normalizedName,
            description: description.trim(),
        });

        return res.status(201).json({
            message: "Category added successfully",
            category,
        });
    } catch (error) {
        console.error("Add category error:", error.message);

        // Handles duplicate-key errors if a unique index exists
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This category already exists",
            });
        }

        return res.status(500).json({
            message: "Failed to add category",
        });
    }
};

// Edit a category
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        if (!isValidCategoryId(id)) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        if (
            description !== undefined &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                message: "Category description must be text",
            });
        }

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        const normalizedName = name.trim();

        const duplicate = await Category.findOne({
            _id: { $ne: id },
            name: {
                $regex: `^${escapeRegex(normalizedName)}$`,
                $options: "i",
            },
        });

        if (duplicate) {
            return res.status(409).json({
                message: "This category name already exists",
            });
        }

        category.name = normalizedName;

        if (description !== undefined) {
            category.description = description.trim();
        }

        await category.save();

        return res.status(200).json({
            message: "Category updated successfully",
            category,
        });
    } catch (error) {
        console.error("Update category error:", error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "This category name already exists",
            });
        }

        return res.status(500).json({
            message: "Failed to update category",
        });
    }
};

// Deactivate a category without deleting its data
const deactivateCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidCategoryId(id)) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        if (!category.isActive) {
            return res.status(200).json({
                message: "Category is already deactivated",
                category,
            });
        }

        category.isActive = false;

        await category.save();

        return res.status(200).json({
            message: "Category deactivated successfully",
            category,
        });
    } catch (error) {
        console.error("Deactivate category error:", error.message);

        return res.status(500).json({
            message: "Failed to deactivate category",
        });
    }
};

module.exports = {
    getCategories,
    addCategory,
    updateCategory,
    deactivateCategory,
};
