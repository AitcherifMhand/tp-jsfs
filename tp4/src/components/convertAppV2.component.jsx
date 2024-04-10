import '../assets/style/currency.css';
import '../assets/style/app.css';
import React, { useState, useEffect } from "react";
import currencies from "../data/currencies.js";

const ConvertAppV2 = () => {
    const [euro, setEuro] = useState("1");
    const [currenciesList, setCurrenciesList] = useState([]);

    useEffect(() => {
        setCurrenciesList(currencies);
    }, []);

    const handleEuroChange = (e) => {
        setEuro(e.target.value);
    }

    return (
        <div className='App'>
            <input 
                type="text" 
                value={euro} 
                onChange={handleEuroChange} 
            />

            {currenciesList.map(currency => (
                <Currency 
                    key={currency.code} 
                    euro={parseFloat(euro)} 
                    {...currency} 
                />
            ))}
        </div>
    );
}

const Currency = ({ code, rate, symbol, euro }) => {
    const convertedValue = (parseFloat(euro) * rate).toFixed(2);

    return (
        <div className='currency'>
            <span>{convertedValue} {symbol}</span>
        </div>
    );
}

export default ConvertAppV2;
