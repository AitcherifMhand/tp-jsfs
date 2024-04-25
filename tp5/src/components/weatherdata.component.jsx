import React, { useState, useEffect  } from 'react';
import meteoDataByCity from '../data/meteo-data';
import starOff from '../assets/images/star_off.png';
import starOn from '../assets/images/star_on.png';
import '../assets/style/dataCell.style.css';
import '../assets/style/dataForCity.style.css';
import '../assets/style/dataComparison.style.css';

const WeatherData = ({ selectedCity, favoriteCity, onCitySelect, onToggleFavorite }) => {
  useEffect(() => {
    if (meteoDataByCity.length > 0) {
      if (!selectedCity) {
        onCitySelect(meteoDataByCity[0].city);
        onToggleFavorite(meteoDataByCity[0].city);
      }
    }
  }, [selectedCity, onCitySelect, onToggleFavorite]);

  const handleCitySelect = (city) => {
    onCitySelect(city);
  };

  const toggleFavorite = (city) => {
    onToggleFavorite(city);
  };

  const isFavorite = (city) => {
    return favoriteCity === city;
  };

  const generateTableRows = (city) => {
    const cityData = meteoDataByCity.find((item) => item.city === city);
    if (!cityData) return null;

    const months = cityData.data.map(month =>
      <div className="meteoData">
        <div className="dataCell text">{month.pour}</div>
        <div className="dataCell temperature">{month.temp_min}</div>
        <div className="dataCell temperature">{month.temp_max}</div>
        <div className="dataCell mm">{month.pluviometrie}</div>
        <div className="dataCell h">{month.ensoleillement}</div>
        <div className="dataCell">{month.jours_gel}</div>
      </div>
    );

    months.unshift(
      <div className="meteoData">
        <div className="dataCell"></div>
        <div className="dataCell">Temp minimale</div>
        <div className="dataCell">Temp maximale</div>
        <div className="dataCell">Pluviometrie</div>
        <div className="dataCell">Ensoleillement</div>
        <div className="dataCell">Jours de gel</div>
      </div>
    );

    return (
      <div className="dataForCity">
        {months}
      </div>
    );
  };

  const generateComparisonTable = () => {
    if (!selectedCity || !favoriteCity) return null;

    const selectedCityData = meteoDataByCity.find((item) => item.city === selectedCity);
    const favoriteCityData = meteoDataByCity.find((item) => item.city === favoriteCity);
  
    const selectedCityAverage = calculeMoy(selectedCityData.data);
    const favoriteCityAverage = calculeMoy(favoriteCityData.data);
  
    return (
      <div className="dataComparison">
        <div className="meteoData">
          <div className="dataCell"></div>
          <div className="dataCell">Temp minimale</div>
          <div className="dataCell">Temp maximale</div>
          <div className="dataCell">Pluviometrie</div>
          <div className="dataCell">Ensoleillement</div>
          <div className="dataCell">Jours de gel</div>
        </div>
  
        <div className="meteoData">
          <div className="dataCell">{selectedCity}</div>
          <div className="dataCell">{selectedCityAverage.temp_min}°C</div>
          <div className="dataCell">{selectedCityAverage.temp_max}°C</div>
          <div className="dataCell">{selectedCityAverage.pluviometrie}mm</div>
          <div className="dataCell">{selectedCityAverage.ensoleillement}h</div>
          <div className="dataCell">{selectedCityAverage.jours_gel}j</div>
        </div>
  
        <div className="meteoData favorite">
          <div className='dataCell'>{favoriteCity}</div>
          <div className='dataCell'>{favoriteCityAverage.temp_min}°C</div>
          <div className='dataCell'>{favoriteCityAverage.temp_max}°C</div>
          <div className='dataCell'>{favoriteCityAverage.pluviometrie}mm</div>
          <div className='dataCell'>{favoriteCityAverage.ensoleillement}h</div>
          <div className='dataCell'>{favoriteCityAverage.jours_gel}j</div>
        </div>
      </div>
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
          {generateTableRows(selectedCity)}
        </div>
      )}
      {generateComparisonTable()}
    </div>
  );
};

export default WeatherData;
