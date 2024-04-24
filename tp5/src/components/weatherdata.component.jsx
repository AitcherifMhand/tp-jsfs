import React, { useState } from 'react';
import meteoDataByCity from '../data/meteo-data';
import starOff from '../assets/images/star_off.png';
import starOn from '../assets/images/star_on.png';

const WeatherData = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [favorites, setFavorites] = useState([]);
  
  const handleCitySelect = (city) => {
    setSelectedCity(city);
  };

  const toggleFavorite = (city) => {
    if (favorites.includes(city)) {
      setFavorites(favorites.filter((fav) => fav !== city));
    } else {
      setFavorites([...favorites, city]);
    }
  };

  const isFavorite = (city) => {
    return favorites.includes(city);
  };

  const generateTableRows = () => {
    if (!selectedCity) return null;

    const cityData = meteoDataByCity.find((item) => item.city === selectedCity);
    if (!cityData) return null;

    return (
      <>
        <tr>
          <td>Temp minimale</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.temp_min}°C</td>
          ))}
        </tr>
        <tr>
          <td>Temp maximale</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.temp_max}°C</td>
          ))}
        </tr>
        <tr>
          <td>Pluviometrie </td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.pluviometrie}mm</td>
          ))}
        </tr>
        <tr>
          <td>Ensoleillement</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.ensoleillement}h</td>
          ))}
        </tr>
        <tr>
          <td>Jours de gel</td>
          {cityData.data.map((monthData) => (
            <td key={monthData.pour}>{monthData.jours_gel}j</td>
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
        {selectedCity && (
          <img
            src={isFavorite(selectedCity) ? starOn : starOff}
            alt="Favorite"
            onClick={() => toggleFavorite(selectedCity)}
            style={{ width: '32px', position: 'relative', top: '10px', marginLeft: '15px', cursor: 'pointer' }}
          />
        )}
      </div>
      {selectedCity && (
        <div>
          <h3>Data for {selectedCity}</h3>
          <table className='dataForCity'>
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

export default WeatherData;
