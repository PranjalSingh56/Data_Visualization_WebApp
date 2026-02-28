const reportModel = require('../models/dbModel');


exports.getAllData = async (req, res)=>{

    try {
         const data = await reportModel.find();
         if(!data || data.length == 0 ){
            return res.status(400).json({
                success: false,
                message:"Data not found"
            })
         }

         return res.status(200).json({
            success:true,
            message: "All Data Found",
            data,
         })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
        
    }

}