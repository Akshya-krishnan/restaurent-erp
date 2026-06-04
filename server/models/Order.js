const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        menuId: String,
        name: String,
        price: Number,
        quantity: Number
      }
    ],

    totalAmount: Number,

    status: {
      type: String,
      enum: ["pending", "served", "paid"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);