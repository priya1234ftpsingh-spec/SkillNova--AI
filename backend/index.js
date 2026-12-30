import  express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import chatbotRoutes from './routes/chatbot.route.js';
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import cors from 'cors';
const app = express()
dotenv.config()
const port = process.env.PORT|| 3000


// middleware
app.use(express.json());
app.use(cors())
// database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Database Connected successfully");
})
.catch((err) => {
    console.error("Database Connection Failed:", err);
});
// (removed console.log of GROQ_API_KEY for security)
//routes 
app.use('/bot/v1/',chatbotRoutes)
app.listen(port,() => {
    console.log(`Server is running on port  ${port}`)
})