import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import coverLetterRouter from "./routes/coverLetterRoutes.js";
import paymentRouter from "./routes/paymentRoutes.js";
import contactRouter from "./routes/contactRoutes.js";
import applicationRouter from "./routes/applicationRoutes.js";
import { handleDodoWebhook } from "./controllers/paymentController.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
await connectDB()

// Dodo Payments webhook must receive raw JSON body before express.json()
app.post('/api/payments/dodo-webhook', express.raw({ type: 'application/json' }), handleDodoWebhook);

app.use(express.json())
app.use(cors())

app.get('/', (req, res)=> res.send("Server is live..."))
app.use('/api/users', userRouter)
app.use('/api/resumes', resumeRouter)
app.use('/api/ai', aiRouter)
app.use('/api/cover-letters', coverLetterRouter)
app.use('/api/payments', paymentRouter)
app.use('/api/contact', contactRouter)
app.use('/api/applications', applicationRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    
});