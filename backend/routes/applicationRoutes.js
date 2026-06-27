const express = require("express");

const router = express.Router();

const Application = require("../models/Application");

const Profile = require("../models/Profile");



/* APPLY */

router.post(
  "/apply",

  async (req, res) => {

    try {

      const {
        userId,
        university,
        program,
        country,
        email,
      } = req.body;

      /* CHECK ALREADY APPLIED */

      const existing =
        await Application.findOne({

          userId,
          university,
          program,

        });

      if (existing) {

        return res.status(400).json({
          message:
            "Already Applied",
        });

      }

      /* FETCH PROFILE */

      const profile =
        await Profile.findOne({
          userId,
        });

      if (!profile) {

        return res.status(400).json({
          message:
            "Please Complete Profile First",
        });

      }

      /* SAVE */

      const application =
        new Application({

          userId,

          studentName:
            profile.fullName,

          studentEmail:
            email,

          university,

          program,

          country,

          profileData:
            profile,

        });

      await application.save();

      res.status(200).json({
        message:
          "Application Submitted",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);



/* GET ALL APPLICATIONS */

router.get(
  "/",

  async (req, res) => {

    try {

      const applications =
        await Application.find();

      res.json(applications);

    } catch (error) {

      console.log(error);

    }

  }
);



/* CHECK APPLICATION */

router.get(
  "/check/:userId/:program/:university",

  async (req, res) => {

    try {

      const application =
        await Application.findOne({

          userId:
            req.params.userId,

          program:
            req.params.program,

          university:
            req.params.university,

        });

      res.json({
        applied:
          !!application,
      });

    } catch (error) {

      console.log(error);

    }

  }
);

/* UPDATE STATUS */

router.put(
  "/status/:id",

  async (req, res) => {

    try {

      await Application.findByIdAndUpdate(

        req.params.id,

        {
          status: req.body.status,
        }

      );

      res.json({
        message:
          "Status Updated",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

/* OFFER RESPONSE */

router.put(
  "/offer-response/:id",

  async (req, res) => {

    try {

      const {
        offerResponse,
      } = req.body;

      /* CURRENT APPLICATION */

      const currentApplication =
        await Application.findById(
          req.params.id
        );

      if (!currentApplication) {

        return res.status(404).json({
          message:
            "Application not found",
        });

      }

      /* CHECK IF USER ALREADY ACCEPTED ANOTHER OFFER */

      if (
        offerResponse ===
        "Accepted"
      ) {

        const alreadyAccepted =
          await Application.findOne({

            userId:
              currentApplication.userId,

            offerResponse:
              "Accepted",

            _id: {
              $ne:
                currentApplication._id,
            },

          });

        if (alreadyAccepted) {

          return res.status(400).json({
            message:
              "You have already accepted another offer",
          });

        }

      }

      /* UPDATE */

      currentApplication.offerResponse =
        offerResponse;

      await currentApplication.save();

      res.json({
        message:
          "Offer Response Updated",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

/* GET USER APPLICATIONS */

router.get(
  "/student/:userId",

  async (req, res) => {

    try {

      const applications =
        await Application.find({

          userId:
            req.params.userId,

        });

      res.json(applications);

    } catch (error) {

      console.log(error);

    }

  }
);

module.exports = router;