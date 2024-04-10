import '../assets/style/currency.css';
import '../assets/style/app.css';
import React, { useState, useEffect } from "react";
import currencies from "../data/currencies.js";

const ConvertAppV3 = () => {
    const [euro, setEuro] = useState("1");
    const [currenciesList, setCurrenciesList] = useState([]);

    useEffect(() => {
        setCurrenciesList(currencies);
    }, []);

    const handleEuroChange = (newEuro) => {
        setEuro(newEuro);
    }

    return (
        <div className='App'>
            {currenciesList.map(currency => (
                <CurrencyWithInput 
                    key={currency.code} 
                    euro={euro} 
                    onEuroChange={handleEuroChange} 
                    {...currency} 
                />
            ))}
        </div>
    );
}

const CurrencyWithInput = ({ code, rate, symbol, euro, onEuroChange }) => {
    const [value, setValue] = useState(euro * rate);

    useEffect(() => {
        setValue((euro * rate));
    }, [euro, rate]);

    const handleValueChange = (newValue) => {
        setValue(newValue);
        const newEuro = (newValue / rate);
        onEuroChange(newEuro);
    }

    return (
        <div className='currency'>
            <span>{value} {symbol}</span>
            <input 
                type="float" 
                value={value} 
                onChange={(e) => handleValueChange(e.target.value)} 
            />
        </div>
    );
}

export default ConvertAppV3;
