const express = require("express");

const router =
  express.Router();

const {

  addUniversity,

  getUniversities,

} = require(
  "../controllers/universityController"
);

/* ADD */

router.post(
  "/add",
  addUniversity
);

/* GET */

router.get(
  "/",
  getUniversities
);

module.exports = router;