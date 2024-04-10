import '../assets/style/currency.css';
import '../assets/style/app.css';
import React, { useState, useEffect, useRef } from "react";
import currencies from "../data/currencies.js";

const ConvertAppV1 = () => {
    const [euro, setEuro] = useState("1");
    const [currenciesList, setCurrenciesList] = useState([]);
    const inputRef = useRef(null);

    useEffect(() => {
        setCurrenciesList(currencies);
    }, []);

    const handleButtonClick = () => {
        setEuro(inputRef.current.value);
    }

    return (
        <div className='App'>
            <input 
                type="text" 
                defaultValue={euro} 
                ref={inputRef} 
            />

            <button onClick={handleButtonClick}>OK</button>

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

export default ConvertAppV1;
