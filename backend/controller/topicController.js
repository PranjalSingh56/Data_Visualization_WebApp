const reportModel = require("../models/dbModel");

exports.topicFilter = async (req, res) => {
  try {
    const { topic } = req.params;

    if (topic.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Invalid Topic",
      });
    }

    const data = await reportModel.find({
      topic: { $regex: topic, $options: "i" },
    });

    if (!data || data.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Data not Found",
      });
    }
    return res.status(200).json({
      success: true,
      message: `Data filtered by topic ${topic}`,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
