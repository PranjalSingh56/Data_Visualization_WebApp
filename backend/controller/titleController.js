const reportModel = require("../models/dbModel");

exports.titleFilter = async (req, res) => {
  try {
    const { title } = req.params;

    if (title.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Invalid title",
      });
    }

    const data = await reportModel.find({
      title: { $regex: title, $options: "i" },
    });

    if (!data || data.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Data not Found",
      });
    }
    return res.status(200).json({
      success: true,
      message: `Data filtered by title ${title}`,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};