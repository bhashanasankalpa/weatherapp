import express from "express";
import dotenv from "dotenv";
import routerWeather from "./routes/WeatherRoutes.js";
import cors from "cors";

dotenv.config();

const port = process.env.PORT || 8000;

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: " http://localhost:3000",
  })
);

app.use("/", routerWeather);

app.listen(port, () => {
  console.log(`Server is Running on ${port}`);
});
