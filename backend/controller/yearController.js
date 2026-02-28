const reportModel = require("../models/dbModel");

exports.yearFilter = async (req, res) => {
  try {
    const { year } = req.params;
    if (year.length !== 4) {
      return res.status(401).json({
        success: false,
        message: "Invalid Year",
      });
    }

    const Data = await reportModel.find({
      $or: [
        { start_year: year },
        { end_year: year },
        { published: { $regex: year, $options: "i" } },
        { added: { $regex: year, $options: "i" } },
      ],
    });
    if (!Data || Data.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Data not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Data filtered by year  ${year}`,
      data: Data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
