import Category from "../models/Category.js";

/**
 * @desc    Get all categories with nominees
 * @route   GET /api/categories
 * @access  Public
 */
export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({
      name: 1,
    });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single category by slug
 * @route   GET /api/categories/:slug
 * @access  Public
 */
export const getCategoryBySlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cast a vote for a nominee
 * @route   POST /api/vote
 * @access  Public
 */
export const castVote = async (req, res, next) => {
  try {
    const { categoryId, nomineeId } = req.body;

    if (!categoryId || !nomineeId) {
      return res.status(400).json({
        success: false,
        message: "categoryId and nomineeId are required",
      });
    }

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (!category.isActive) {
      return res.status(403).json({
        success: false,
        message: "Voting is currently closed for this category",
      });
    }

    const nominee = category.nominees.id(nomineeId);

    if (!nominee) {
      return res.status(404).json({
        success: false,
        message: "Nominee not found in this category",
      });
    }

    nominee.voteCount += 1;
    await category.save();

    res.status(200).json({
      success: true,
      message: `Vote cast for ${nominee.name}`,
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
 * @desc    Get results for all categories (sorted by vote count)
 * @route   GET /api/results
 * @access  Public
 */
export const getResults = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({
      name: 1,
    });

    // Sort nominees within each category by voteCount descending
    const results = categories.map((category) => {
      const sorted = category.toObject();
      sorted.nominees.sort((a, b) => b.voteCount - a.voteCount);
      return sorted;
    });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};
