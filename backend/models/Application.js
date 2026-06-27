const mongoose = require("mongoose");

const applicationSchema =
  new mongoose.Schema({

    userId: String,

    studentName: String,

    studentEmail: String,

    university: String,

    program: String,

    country: String,

    profileData: Object,

    appliedAt: {
      type: Date,
      default: Date.now,
    },

    status: {
  type: String,
  default: "Pending",
},

offerResponse: {
  type: String,
  default: "Pending",
},

  });

module.exports =
  mongoose.model(
    "Application",
    applicationSchema
  );