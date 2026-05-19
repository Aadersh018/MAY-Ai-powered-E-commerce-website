import express from"express"
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import cookiesParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())
app.use(cookiesParser())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))

app.use("/api/auth", authRoutes)



app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);
  connectDb();
})