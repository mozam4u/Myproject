// import express from "express" ;
// import mongoose from "mongoose";
// import bodyParser from "body-parser";
// import cors from "cors";
// import dotenv from "dotenv";
// import route from "./routes/userRoute.js";


// // initialze app
// const app = express();
// app.use(bodyParser.json());
// app.use(cors());
// app.use(express.json());
// app.use('/auth',route);

// dotenv.config();

// app.get("/", (req, res) => {
//     res.send("Server is up and running!");
//   });

  
// const PORT = process.env.PORT || 7000;
// const URL =process.env.MONGO_URL;

// mongoose.connect(URL).then(()=>{
//     console.log("DB connected successfully");
// app.listen(PORT,()=>{
//     console.log(`server is running on PORT : ${PORT}`)

// })

// }).catch(error=>console(error));

// app.use("/api",route);
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import route from "./routes/userRoute.js";

dotenv.config();

// Initialize app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Handles JSON body parsing

// Routes
app.use("/api", route); // All routes prefixed with /api

// Health check
app.get("/", (req, res) => {
  res.send("Server is up and running!");
});

// Database connection and server start
const PORT = process.env.PORT || 7000;
const URL = process.env.MONGO_URL;

mongoose
  .connect(URL)
  .then(() => {
    console.log("✅ DB connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on PORT: ${PORT}`);
    });
  })
  .catch((error) => console.error("❌ DB connection error:", error));


