// App.jsx
import React, { useState } from 'react';
import Chart from './chartZoneDemo.component.jsx';
import WeatherData from './weatherdata.component.jsx';

const App = () => {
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

  return (
    <div>
      <WeatherData
        selectedCity={selectedCity}
        favoriteCity={favoriteCity}
        onCitySelect={handleCitySelect}
        onToggleFavorite={toggleFavorite}
      />
      <Chart selectedCity={selectedCity} favoriteCity={favoriteCity} />
    </div>
  );
};

export default App;
