import express from "express";
import { chekWeather } from "../Service/WeatherService.js";

const routerWeather = express.Router();

routerWeather.get("/", chekWeather);

export default routerWeather;
