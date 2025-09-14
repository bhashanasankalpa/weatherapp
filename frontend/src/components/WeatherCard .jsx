import axios from "axios";
import React, { useEffect, useState } from "react";

const WeatherCard = () => {
  const [details, setDetails] = useState([]);

  useEffect(() => {
    loadDetails();
  }, []);
  async function loadDetails() {
    const res = await axios.get("http://localhost:8000");
    setDetails(res.data);
  }
  return (
    <>
      <div>
        <div className="flex flex-wrap justify-center">
          {details &&
            details.map((det) => {
              return (
                <div className="  bg-amber-200 w-[400px]  py-20 px-5  m-2  ">
                  <div className="">
                    <h3 className="text-gray-700 mt-2 text-2xl font-bold text-center">
                      {det.name}, {det.country}
                    </h3>
                    <h3 className="text-gray-700 mt-2 text-xl font-semibold text-center">
                      {det.weatherCondition} | {det.temperature}°C
                    </h3>
                    <h3></h3>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
};

export default WeatherCard;
