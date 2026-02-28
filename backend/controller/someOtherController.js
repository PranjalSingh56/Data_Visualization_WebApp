const reportModel = require("../models/dbModel");

// get data filtered by country.................
exports.countryFilter = async (req, res) => {
    try {
        const { country } = req.params;
        if (country.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Invalid country",
            })
        }
   
        const data = await reportModel.find({ country: { $regex: country, $options: 'i' } });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: " Data not Found",
            })
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by country: ${country}`,
             data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

//  get data filtered by pestle............
exports.pestleFilter = async (req, res) => {
    try {
        const { pestle } = req.params;
        if (pestle.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Invalid pestle",
            })
        }
    
        const data = await reportModel.find({ pestle: { $regex: pestle, $options: 'i' } });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Data not Found",
            }) 
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by pestle: ${pestle}`,
            data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

//  get data filtered by source
exports.sourceFilter = async (req, res) => {
    try {
        const { source } = req.params;
        if (source.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Invalid source",
            })
        }
  
        const data = await reportModel.find({ source: { $regex: source, $options: 'i' } });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Data not Found",
            })
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by source: ${source}`,
           data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

// get data filtered by intensity
exports.intensityFilter = async (req, res) => {
    try {
        const { intensity } = req.params;
        const data = await reportModel.find({ intensity: parseInt(intensity) });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Data not Found",
            })
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by intensity: ${intensity}`,
             data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

// get data filtered by likelihood
exports.likelihoodFilter = async (req, res) => {
    try {
        const { likelihood } = req.params;
        const data = await reportModel.find({ likelihood: parseInt(likelihood) });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Data not Found",
            })
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by likelihood: ${likelihood}`,
            data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

//get data filtered by search
exports.anyFilter = async (req, res) => {
    try {
        const { search } = req.params;
        if (search.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Invalid search",
            })
        }
    
        const data = await reportModel.find({
            $or: [{ sector: { $regex: search, $options: 'i' } }, { topic: { $regex: search, $options: 'i' } },
            { insight: { $regex: search, $options: 'i' } }, { title: { $regex: search, $options: 'i' } },
            { pestle: { $regex: search, $options: 'i' } }, { source: { $regex: search, $options: 'i' } },
            { url: { $regex: search, $options: 'i' } }]
        });
        if (!data || data.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Data not Found",
            })
        }
        return res.status(200).json({
            success: true,
            message: `Data filtered by search ${search}`,
            data,
        })
    } catch (e) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}