require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const router = require("./routes/index");
const errorHandler = require("./middleware/ErrorHandingMiddleware")
const path = require("path");

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors())
app.use(express.json());
app.use('/api', router)
app.use('/api/static', express.static(path.resolve(__dirname, 'static')))

// Обработка ошибок
app.use(errorHandler)

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}...`));
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });
