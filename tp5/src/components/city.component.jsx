import React from 'react';
import meteoDataByCity from "../data/meteo-data";
import '../assets/style/dataForCity.style.css';

const City=() => {
    return(
        <div className="dataForCity">
            <h1>City</h1>
            {meteoDataByCity.map((city) => <div className="meteoData"><div className="dataCell">{city.city}</div></div>)}
        </div>
    );
}
export default City;