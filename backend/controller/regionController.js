const reportModel = require("../models/dbModel");

exports.regionFilter = async (req, res) => {
  try {
    const { region } = req.params;

    if (region.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Invalid region",
      });
    }

    const data = await reportModel.find({
      region: { $regex: region, $options: "i" },
    });

    if (!data || data.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Data not Found",
      });
    }
    return res.status(200).json({
      success: true,
      message: `Data filtered by region ${region}`,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
