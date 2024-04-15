import meteoDataByCity from "../data/meteo-data";
import Chart from "./chartZoneDemo.component.jsx";
import React, { useState } from 'react';
const App = () => {
  return (
    <div>App
      < Chart meteoData={meteoDataByCity} />
    </div>
  
  );
}
export default App;
