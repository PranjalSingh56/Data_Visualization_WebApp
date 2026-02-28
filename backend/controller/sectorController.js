const reportModel = require("../models/dbModel");

exports.sectorFilter = async (req, res) => {
  try {
    const { sector } = req.params;

    if (sector.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Invalid sector",
      });
    }

    const data = await reportModel.find({
      sector: { $regex: sector, $options: "i" },
    });

    if (!data || data.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Data not Found",
      });
    }
    return res.status(200).json({
      success: true,
      message: `Data filtered by sector ${sector}`,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};