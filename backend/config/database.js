const mongoose = require ("mongoose");

// database connection
 const mongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDb database is connected ");
    } catch (error) {
        console.log(`MONGO Connect Error ${error}`);
    }
    
}

module.exports = mongoDB;