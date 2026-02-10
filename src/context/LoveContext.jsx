import React, { createContext, useState, useContext } from 'react';

const LoveContext = createContext();

export const useLove = () => useContext(LoveContext);

export const LoveProvider = ({ children }) => {
    const [bouquet, setBouquet] = useState([]);
    const [selectedGift, setSelectedGift] = useState(null);
    const [loveLetter, setLoveLetter] = useState('');

    const addToBouquet = (flower) => {
        setBouquet((prev) => [...prev, flower]);
    };

    const removeFromBouquet = (flowerId) => {
        setBouquet((prev) => prev.filter(f => f.id !== flowerId));
    };

    return (
        <LoveContext.Provider value={{
            bouquet,
            addToBouquet,
            removeFromBouquet,
            selectedGift,
            setSelectedGift,
            loveLetter,
            setLoveLetter
        }}>
            {children}
        </LoveContext.Provider>
    );
};
