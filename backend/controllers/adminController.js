import jwt from "jsonwebtoken";
import Category from "../models/Category.js";

/**
 * @desc    Admin login (simple password check)
 * @route   POST /api/admin/login
 * @access  Public
 */
export const adminLogin = async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    // Generate a simple JWT token
    const token = jwt.sign({ isAdmin: true }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/admin/dashboard
 * @access  Admin
 */
export const getDashboard = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });

    const totalVotes = categories.reduce((sum, cat) => {
      return (
        sum + cat.nominees.reduce((s, n) => s + n.voteCount, 0)
      );
    }, 0);

    const totalCategories = categories.length;
    const activeCategories = categories.filter((c) => c.isActive).length;

    // Get top 5 nominees across all categories
    const allNominees = [];
    categories.forEach((cat) => {
      cat.nominees.forEach((nominee) => {
        allNominees.push({
          name: nominee.name,
          category: cat.name,
          voteCount: nominee.voteCount,
        });
      });
    });
    allNominees.sort((a, b) => b.voteCount - a.voteCount);
    const topNominees = allNominees.slice(0, 5);

    res.status(200).json({
      success: true,
      data: {
        totalVotes,
        totalCategories,
        activeCategories,
        topNominees,
        categories,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a nominee's vote count
 * @route   PUT /api/admin/vote
 * @access  Admin
 */
export const updateVoteCount = async (req, res, next) => {
  try {
    const { categoryId, nomineeId, voteCount } = req.body;

    if (!categoryId || !nomineeId || voteCount === undefined) {
      return res.status(400).json({
        success: false,
        message: "categoryId, nomineeId, and voteCount are required",
      });
    }

    if (typeof voteCount !== "number" || voteCount < 0) {
      return res.status(400).json({
        success: false,
        message: "voteCount must be a non-negative number",
      });
    }

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const nominee = category.nominees.id(nomineeId);

    if (!nominee) {
      return res.status(404).json({
        success: false,
        message: "Nominee not found in this category",
      });
    }

    nominee.voteCount = voteCount;
    await category.save();

    res.status(200).json({
      success: true,
      message: `Vote count for ${nominee.name} updated to ${voteCount}`,
      data: {
        category: category.name,
        nominee: nominee.name,
        voteCount: nominee.voteCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle category active status
 * @route   PATCH /api/admin/category/:id
 * @access  Admin
 */
export const toggleCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    category.isActive = !category.isActive;
    await category.save();

    res.status(200).json({
      success: true,
      message: `Category "${category.name}" is now ${category.isActive ? "active" : "inactive"}`,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};
