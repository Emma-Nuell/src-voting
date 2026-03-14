import mongoose from "mongoose";

const nomineeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Nominee name is required"],
    trim: true,
  },
  voteCount: {
    type: Number,
    default: 0,
    min: 0,
  },
});

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: {
      type: String,
      default: null,
    },
    nominees: [nomineeSchema],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual to get total votes for a category
categorySchema.virtual("totalVotes").get(function () {
  return this.nominees.reduce((sum, nominee) => sum + nominee.voteCount, 0);
});

// Ensure virtuals are included in JSON
categorySchema.set("toJSON", { virtuals: true });
categorySchema.set("toObject", { virtuals: true });

const Category = mongoose.model("Category", categorySchema);

export default Category;
