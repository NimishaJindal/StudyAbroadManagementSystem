const express = require("express");

const router =
  express.Router();

const {

  addProgram,

  getPrograms,

} = require(
  "../controllers/programController"
);

router.post(
  "/add",
  addProgram
);

router.get(
  "/",
  getPrograms
);

module.exports = router;