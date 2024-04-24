import React, { useState } from 'react';
import meteoDataByCity from '../data/meteo-data';
import starOff from '../assets/images/star_off.png';
import starOn from '../assets/images/star_on.png';

const WeatherData = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [favoriteCity, setFavoriteCity] = useState(null);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
  };

  const toggleFavorite = (city) => {
    if (favoriteCity === city) {
      setFavoriteCity(null);
    } else {
      setFavoriteCity(city);
    }
  };

  const isFavorite = (city) => {
    return favoriteCity === city;
  };

  const generateTableRows = (city) => {
    const cityData = meteoDataByCity.find((item) => item.city === city);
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
          <td>Pluviometrie</td>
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

  const generateComparisonTable = () => {
    if (!selectedCity || !favoriteCity) return null;
  
    const selectedCityData = meteoDataByCity.find((item) => item.city === selectedCity);
    const favoriteCityData = meteoDataByCity.find((item) => item.city === favoriteCity);
  
    const selectedCityAverage = calculeMoy(selectedCityData.data);
    const favoriteCityAverage = calculeMoy(favoriteCityData.data);
  
    return (
      <>
        <tr>
          <td></td>
          <td>Temp minimale</td>
          <td>Temp maximale</td>
          <td>Pluviometrie</td>
          <td>Ensoleillement</td>
          <td>Jours de gel</td>
        </tr>
        <tr>
          <td>{selectedCity}</td>
          <td>{selectedCityAverage.temp_min}°C</td>
          <td>{selectedCityAverage.temp_max}°C</td>
          <td>{selectedCityAverage.pluviometrie}mm</td>
          <td>{selectedCityAverage.ensoleillement}h</td>
          <td>{selectedCityAverage.jours_gel}j</td>
        </tr>
        <tr>
          <td>{favoriteCity}</td>
          <td>{favoriteCityAverage.temp_min}°C</td>
          <td>{favoriteCityAverage.temp_max}°C</td>
          <td>{favoriteCityAverage.pluviometrie}mm</td>
          <td>{favoriteCityAverage.ensoleillement}h</td>
          <td>{favoriteCityAverage.jours_gel}j</td>
        </tr>
      </>
    );
  };
  
  const calculeMoy = (data) => {
    const Moy = {
      temp_min: 0,
      temp_max: 0,
      pluviometrie: 0,
      ensoleillement: 0,
      jours_gel: 0,
    };
  
    data.forEach((monthData) => {
      Moy.temp_min += monthData.temp_min;
      Moy.temp_max += monthData.temp_max;
      Moy.pluviometrie += monthData.pluviometrie;
      Moy.ensoleillement += monthData.ensoleillement;
      Moy.jours_gel += monthData.jours_gel;
    });
    const numMois = data.length;
    Moy.temp_min = +(Moy.temp_min / numMois).toFixed(1);
    Moy.temp_max = +(Moy.temp_max / numMois).toFixed(1);
    return Moy;
  };
  
  
  

  return (
    <div>
      <div>
        <select value={selectedCity} onChange={(e) => handleCitySelect(e.target.value)}>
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
            <tbody>{generateTableRows(selectedCity)}</tbody>
          </table>
        </div>
      )}
      {selectedCity && favoriteCity && (
        <div>
          <table className='dataComparison'>
            <tbody>{generateComparisonTable()}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default WeatherData;
