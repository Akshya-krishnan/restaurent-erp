const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    category: String,
    description: String,
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);