import meteoDataByCity from "../data/meteo-data";
import Chart from "./chartZoneDemo.component.jsx";
import Weather from "./weatherdata.component.jsx";
import React, { useState } from 'react';
const App = () => {
  return (
    <div className="dataForCity">App
      <Weather />
      <Chart/>
    </div>
  
  );
}
export default App;
