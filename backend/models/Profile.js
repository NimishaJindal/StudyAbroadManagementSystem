const mongoose =
  require("mongoose");

const profileSchema =
  new mongoose.Schema({

    /* USER */

    userId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,

    },

    /* =========================
       PERSONAL DETAILS
    ========================= */

    fullName: String,

    age: Number,

    dob: String,

    aadhaar: String,

    gender: String,

    phone: String,

    address: String,

    city: String,

    state: String,

    country: String,

    /* =========================
       FAMILY DETAILS
    ========================= */

    fatherName: String,

    motherName: String,

    parentPhone: String,

    familyIncome: String,

    /* =========================
       10TH DETAILS
    ========================= */

    tenthSchool: String,

    tenthBoard: String,

    tenthPercentage: String,

    tenthYear: String,

    /* =========================
       12TH DETAILS
    ========================= */

    twelfthSchool: String,

    twelfthBoard: String,

    twelfthPercentage: String,

    twelfthYear: String,

    /* =========================
       GRADUATION DETAILS
    ========================= */

    graduationCollege: String,

    graduationDegree: String,

    graduationCGPA: String,

    graduationYear: String,

    /* =========================
       MASTERS DETAILS
    ========================= */

    mastersCollege: String,

    mastersDegree: String,

    mastersCGPA: String,

    mastersYear: String,

    /* =========================
       STUDY ABROAD
    ========================= */

    toeflScore: String,

    /* =========================
       DOCUMENTS
    ========================= */

    aadhaarDoc: String,

    tenthDoc: String,

    twelfthDoc: String,

    graduationDoc: String,

    mastersDoc: String,

    resumeDoc: String,

    sopDoc: String,

    /* =========================
       STATUS
    ========================= */

    applicationStatus: {

      type: String,

      default: "Draft",

    },

  },

  {

    timestamps: true,

  }

);

module.exports =
  mongoose.model(

    "Profile",

    profileSchema

  );