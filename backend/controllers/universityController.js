const University =
require("../models/University");

/* ADD UNIVERSITY */

const addUniversity =
async (req, res) => {

  try {

    const newUniversity =
      new University(req.body);

    await newUniversity.save();

    res.status(201).json({

      message:
        "University Added",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }

};

/* GET UNIVERSITIES */

const getUniversities =
async (req, res) => {

  try {

    const universities =
      await University.find();

    res.json(universities);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server Error",

    });

  }

};

module.exports = {

  addUniversity,

  getUniversities,

};