const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({

  name: {
    type: String,
  },

  price: {
    type: Number,
  },

  image: {
    type: String,
  },

  description: {
    type: String,
  },

  category: {
    type: String,
  },

});

module.exports = mongoose.model(
  "Product",
  ProductSchema
);