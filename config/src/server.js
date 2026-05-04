import express from "express";
import bodyParser from "body-parser";
import configViewEngine from "./config/viewEngine.js";
import initWebRoutes from "./route/web.js";
import connectDB from "./config/configdb.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// config body parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// config view engine
configViewEngine(app);

// routes
initWebRoutes(app);

// connect database
connectDB();

// port
const port = process.env.PORT || 8088;

// run server
app.listen(port, () => {
  console.log("🚀 Backend running at http://localhost:" + port);
});