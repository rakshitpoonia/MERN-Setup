// configure env
import dotenv from "dotenv";

import express from "express";

dotenv.config({
  path: "./.env",
});

// process.env.{variable name} to access env variables

const app = express();

const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
