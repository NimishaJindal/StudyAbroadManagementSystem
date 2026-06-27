const express = require("express");

const router = express.Router();

const Profile = require("../models/Profile");

const upload = require("../middleware/multerConfig");

/* SAVE PROFILE */

router.post(
  "/save",

  upload.fields([
    {
      name: "aadhaarDoc",
    },

    {
      name: "tenthDoc",
    },

    {
      name: "twelfthDoc",
    },

    {
      name: "graduationDoc",
    },

    {
      name: "mastersDoc",
    },

    {
      name: "resumeDoc",
    },

    {
      name: "sopDoc",
    },
  ]),

  async (req, res) => {
    try {
      const data = req.body;

      /* FILE PATHS */

      if (req.files["aadhaarDoc"]) {
        data.aadhaarDoc = req.files["aadhaarDoc"][0].path;
      }

      if (req.files["tenthDoc"]) {
        data.tenthDoc = req.files["tenthDoc"][0].path;
      }

      if (req.files["twelfthDoc"]) {
        data.twelfthDoc = req.files["twelfthDoc"][0].path;
      }

      if (req.files["graduationDoc"]) {
        data.graduationDoc = req.files["graduationDoc"][0].path;
      }

      if (req.files["mastersDoc"]) {
        data.mastersDoc = req.files["mastersDoc"][0].path;
      }

      if (req.files["resumeDoc"]) {
        data.resumeDoc = req.files["resumeDoc"][0].path;
      }

      if (req.files["sopDoc"]) {
        data.sopDoc = req.files["sopDoc"][0].path;
      }

      let profile = await Profile.findOne({
        userId: data.userId,
      });

      if (profile) {
        profile = await Profile.findOneAndUpdate(
          {
            userId: data.userId,
          },

          data,

          {
            new: true,
          },
        );
      } else {
        profile = await Profile.create(data);
      }

      res.status(200).json(profile);
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "Server Error",
      });
    }
  },
);

/* GET PROFILE */

router.get(
  "/:userId",

  async (req, res) => {
    try {
      const profile = await Profile.findOne({
        userId: req.params.userId,
      });

      res.json(profile);
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "Error Fetching Profile",
      });
    }
  },
);

module.exports = router;
