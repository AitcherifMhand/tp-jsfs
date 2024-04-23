import meteoDataByCity from "../data/meteo-data";
import Chart from "./chartZoneDemo.component.jsx";
import Weather from "./weatherdata.component.jsx";
import React, { useState } from 'react';
import WeatherDataComponent from "./weatherdata.component.jsx";
const App = () => {
  return (
    <div>App
      < Chart meteoData={meteoDataByCity} />
      <Weather />
    </div>
  
  );
}
export default App;
