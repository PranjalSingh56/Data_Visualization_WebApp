const express = require("express");
const { getAllData } = require("../controller/dataController");
const { yearFilter } = require("../controller/yearController");
const { topicFilter } = require("../controller/topicController");
const { titleFilter } = require("../controller/titleController");
const { sectorFilter } = require("../controller/sectorController");
const { regionFilter } = require("../controller/regionController");
const {
  countryFilter,
  pestleFilter,
  sourceFilter,
  intensityFilter,
  likelihoodFilter,
  anyFilter,
} = require("../controller/someOtherController");

const router = express.Router();

router.get("/all", getAllData);

router.get("/year/:year", yearFilter);

router.get("/topic/:topic", topicFilter);

router.get("/title/:title", titleFilter); 

router.get("/sector/:sector", sectorFilter);

router.get("/region/:region", regionFilter);

router.get("/country/:country", countryFilter);

router.get("/pestle/:pestle", pestleFilter);

router.get("/source/:source", sourceFilter);

router.get("/intensity/:intensity", intensityFilter);

router.get("/likelihood/:likelihood", likelihoodFilter);

router.get("/any/:search", anyFilter);

module.exports = router;
