import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  quantity: {
    type: Number,
    required: true,
    min: 0
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  likes: {
    type: Number,
    default: 0
  },

  dislikes:{
    type:Number,
    default:0
  },

}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
export default Product;