import express from 'express'
import dotenv from "dotenv"
import connectDB from './Database/db.js'
import userRoute from './routes/userRoute.js'
import cors from 'cors'
import productRoute from './routes/productRoute.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

//middleware
app.use(express.json())
app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    credentials:true
}))

app.use('/api/v1/user',userRoute)
app.use('/api/v1/product', productRoute) 

// http://localhost:8000/api/v1/user/register

app.listen(PORT, () => {
    connectDB()
    console.log(`server is listening at port:${PORT}`);
})