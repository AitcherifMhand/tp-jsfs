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

    return (
      <>
        <tr>
          <td>Temp minimale (°C)</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.temp_min}</td>
          ))}
        </tr>
        <tr>
          <td>Temp maximale (°C)</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.temp_max}</td>
          ))}
        </tr>
        <tr>
          <td>Pluviometrie (mm)</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.pluviometrie}</td>
          ))}
        </tr>
        <tr>
          <td>Ensoleillement</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.ensoleillement}</td>
          ))}
        </tr>
        <tr>
          <td>Jours de gel</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.jours_gel}</td>
          ))}
        </tr>
      </>
    );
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
                {meteoDataByCity.find((item) => item.city === selectedCity).data.map((monthData) => (
                  <th key={monthData.pour}>{monthData.pour}</th>
                ))}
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
