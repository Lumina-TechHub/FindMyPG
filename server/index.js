const dotenv=require('dotenv')
dotenv.config()
const express=require('express')
const app=express()
const cors=require('cors')
const PORT=process.env.PORT||5000
const connectDB=require('./config/db')
const cookieParser=require('cookie-parser')

//Importing Routes
const authRouter=require('./routes/authRoutes')


//Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({
    origin:process.env.CORS_ORIGIN||'http://localhost:5173',    
    credentials:true
}))

//Routes
app.use('/api/auth',authRouter)



//Connect to Database
connectDB(process.env.MONGO_URI)
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`)
    })
})
.catch((err)=>{
    console.error("Failed to connect to database",err)
})


