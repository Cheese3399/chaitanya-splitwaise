import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import expenseRoutes from "./routes/expenseRoutes.js"
import dns from 'dns'

// change dns
dns.setServers(["1.1.1.1", "8.8.8.8"])


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/expenses', expenseRoutes);






app.get('/',(req,res)=>{
    res.send("api is running")
})

connectDB()

app.listen(5001, ()=>{
    console.log(`server is runnning  `)
})