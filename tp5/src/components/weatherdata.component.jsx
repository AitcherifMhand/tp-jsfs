import React, { useState } from 'react';
import meteoDataByCity from '../data/meteo-data';

const WeatherDataComponent = () => {
  const [selectedCity, setSelectedCity] = useState(null); 
  const handleCitySelect = (city) => {
    setSelectedCity(city);
  };

  const generateTableRows = () => {
    if (!selectedCity) return null;

    const cityData = meteoDataByCity.find((item) => item.city === selectedCity); 
    if (!cityData) return null;

    return cityData.data.map((monthData) => (
      <tr key={monthData.pour}>
        <td>{monthData.pour}</td>
        <td>{monthData.temp_min}</td>
        <td>{monthData.temp_max}</td>
        <td>{monthData.pluviometrie}</td>
        <td>{monthData.ensoleillement}</td>
        <td>{monthData.jours_gel}</td>
      </tr>
    ));
  };

  return (
    <div>
      <h2>Weather Data</h2>
      <div>
        <select value={selectedCity} onChange={(e) => handleCitySelect(e.target.value)}>
          <option value="">Select a city</option>
          {meteoDataByCity.map((city) => (
            <option key={city.city} value={city.city}>
              {city.city}
            </option>
          ))}
        </select>
      </div>
      {selectedCity && (
        <div>
          <h3>{selectedCity}</h3>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Temp min (°C)</th>
                <th>Temps max (°C)</th>
                <th>pluviometrie (mm)</th>
                <th>jours_gel </th>
                <th>ensoleillement </th>
              </tr>
            </thead>
            <tbody>{generateTableRows()}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default WeatherDataComponent;
