
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoDB = require('./config/database');
const router = require('./routes/dataRoutes')

dotenv.config();

const app = express();
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));


mongoDB();

app.use('/api/v1/data',router);

app.get("/api/v1/data", (req,res)=>{ 

    return res.send(`
    <div style = "background:magenta;padding:100px;">
    <h2>Welcome to Data Virtualization Server</h2>
    <p>Below are the some examples of supported routes...</p>
        <div><ul>
            <li>GET all data from the database - /api/data</li>
            <li>GET data filtered by year - /api/data/year/:year</li>
            <li>GET data filtered by region - /api/data/region/:region</li>
            <li>Much more...</li>
        </ul></div>
    </div>`)


})

const PORT = process.env.PORT || 6000 ;

app.listen(PORT,()=>{ 
    console.log(`server is starting on port ${PORT} `);
})