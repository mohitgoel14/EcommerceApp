const express = require("express");
const app = express();
require("dotenv").config();

const db = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const logger = require("./src/utils/logger");
const redisUtil = require("./src/utils/redisUtils");

const port = process.env.PORT;
app.use(express.json());


const startServer = async () => {
  await db.ConnectDB();
  await redisUtil.connect();
  app.use((req, res, next)=>{
    console.log(req);
    next();
  })

  app.use("/auth", authRoutes);
  app.use("/product", productRoutes);
  app.use("/cart", cartRoutes);

  app.listen(port, () => {
    logger.info(`Server is running at http://localhost:${port}`);
  });
};

try {
  startServer();
} catch (error) {
  logger.error("Error starting server", { error: error.message });
}
