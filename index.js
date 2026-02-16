import express from "express";
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import todoRoutes from './routes/todoRoutes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());


// Routes
app.use('/todos', todoRoutes); // সব /todos রিকোয়েস্ট এখন todoRoutes দ্বারা হ্যান্ডেল হবে

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});