const mongoose = require("mongoose");

const programSchema =
  new mongoose.Schema({

    university: {
      type: String,
      required: true,
    },

    programName: {
      type: String,
      required: true,
    },

    degree: {
      type: String,
      required: true,
    },

    duration: {
      type: String,
      required: true,
    },

    fees: {
      type: Number,
      required: true,
    },






    admissionStatus: {
  type: String,
  default: "Closed",
},

admissionDeadline: {
  type: String,
},

intake: {
  type: String,
},

seatsAvailable: {
  type: Number,
},





  });

module.exports =
  mongoose.model(
    "Program",
    programSchema
  );