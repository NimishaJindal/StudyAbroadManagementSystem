const mongoose = require("mongoose");

const universitySchema =
  new mongoose.Schema({

    country: {
      type: String,
      required: true,
    },

    universityName: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    flag: {
      type: String,
    },

  });

module.exports =
  mongoose.model(
    "University",
    universitySchema
  );