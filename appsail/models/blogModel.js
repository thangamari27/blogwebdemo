const mongoose = require('mongoose');
const { randomUUID } = require('crypto');

const ingredientSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    quantity: { type: String, required: true },
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema({
    blogId: {
        type: String,
        default: () => randomUUID(),
        unique: true,
        index: true,
    },
    blogName: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    ingredients: {
      type: [ingredientSchema],
      required: true,
    },
    steps: {
        type: [String],
        required: true,
    },
    servings: {
        type: Number,
        required: true,     
    },
    totaltime: {
        type: String,
        required: true,
    },
    cuisine: {
        type: String,
        required: true,
    },
}, {timestamps: true});

module.exports = mongoose.model('Blog', blogSchema)