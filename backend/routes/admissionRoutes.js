const express = require("express");

const router = express.Router();

const Program =
  require("../models/Program");

/* UPDATE ADMISSION */

router.put(
  "/update/:id",

  async (req, res) => {

    try {

      const updatedProgram =
        await Program.findByIdAndUpdate(

          req.params.id,

          req.body,

          { new: true }

        );

      res.json(updatedProgram);

    } catch (error) {

      res.status(500).json({
        message:
          "Error Updating Admission",
      });

    }

  }

);

module.exports = router;