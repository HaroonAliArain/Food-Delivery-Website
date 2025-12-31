import React, { createContext, useState } from 'react'
import { food_items } from '../food';

export const dataContext = createContext();

const UserContext = ({ children }) => {
    const [input, setInput] = useState("");
    const [categories, setCategories] = useState(food_items);
    const [showCart, setShowCart] = useState(false);

    const data = { input, setInput, categories, setCategories, showCart, setShowCart };

    return (
        <dataContext.Provider value={data}>
            {children}
        </dataContext.Provider>
    )
}

export default UserContext;
