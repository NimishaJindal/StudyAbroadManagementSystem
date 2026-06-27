const Program =
  require("../models/Program");

/* ADD PROGRAM */

const addProgram =
  async (req, res) => {

    try {

      const newProgram =
        new Program(req.body);

      await newProgram.save();

      res.status(201).json({

        message:
          "Program Added",

      });

    } catch (error) {

      res.status(500).json({

        message:
          "Server Error",

      });

    }

  };

/* GET PROGRAMS */

const getPrograms =
  async (req, res) => {

    try {

      const programs =
        await Program.find();

      res.json(programs);

    } catch (error) {

      res.status(500).json({

        message:
          "Server Error",

      });

    }

  };

module.exports = {

  addProgram,

  getPrograms,

};