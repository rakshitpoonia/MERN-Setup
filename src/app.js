// configure env
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

// import db config function
import connectDB from "./db/db.js";

dotenv.config({
  path: "./.env",
});
// process.env.{variable name} to access env variables

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// cors setup
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "https://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Example app listening on port http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });
