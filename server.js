require("dotenv").config();
const express = require("express");
const connectDB = require("./database/connection");
const bookRoutes = require("./routes/bookRoutes");
const app = express();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());

app.use("/api/books", bookRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});