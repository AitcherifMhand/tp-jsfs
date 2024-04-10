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
                type="float" 
                value={euro} 
                onChange={handleEuroChange} 
            />

            {currenciesList.map(currency => (
                <Currency 
                    key={currency.code} 
                    euro={euro} 
                    {...currency} 
                />
            ))}
        </div>
    );
}

const Currency = ({ code, rate, symbol, euro }) => {
    const convertedValue = (euro * rate);

    return (
        <div className='currency'>
            <span>{convertedValue} {symbol}</span>
        </div>
    );
}

export default ConvertAppV2;
