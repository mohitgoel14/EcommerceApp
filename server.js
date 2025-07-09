const express = require("express");
const app = express();
require("dotenv").config();

const db = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");

const port = process.env.PORT;
app.use(express.json());

const startServer = async () => {
  await db.ConnectDB();

  app.use("/auth", authRoutes);
  app.use("/product",productRoutes);

  app.listen(port, () => {
    console.log("server is running at Port", port);
  });
};

try {
  startServer();
} catch (error) {
  console.log(error);
}

