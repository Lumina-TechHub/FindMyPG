const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const app = express()
const cors = require('cors')
const PORT = process.env.PORT || 5000
const connectDB = require('./config/db')
const cookieParser = require('cookie-parser')
const chokidar = require('chokidar');
const path = require("path");
const { syncPGs, jsonPath } = require("./utils/syncPGs");

//Importing Routes
const pgRouter = require("./routes/pgRoutes");
const authRouter = require('./routes/authRoutes')


//Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true
}))

//Routes
app.use('/api/auth', authRouter)
app.use("/api/pgs", pgRouter);



//Connect to Database
connectDB(process.env.MONGO_URI)
    .then(async () => {
        await syncPGs();

        // Watch pgList.json for changes in real-time
        chokidar.watch(jsonPath).on("change", async () => {
            console.log("📂 pgList.json changed — syncing...");
            await syncPGs();
        });
    })
    .catch((err) => console.error("❌ MongoDB connection error:", err));


app.get("/", (req, res) => {
    res.send("Lumina PG Finder Backend with Real-Time Sync ✅");})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})