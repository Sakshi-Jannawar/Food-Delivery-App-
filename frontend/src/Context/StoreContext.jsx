import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { food_list as staticFoodList } from "../assets/assets";
export const StoreContext = createContext(null)

export const StoreContextProvider = ({ children }) => {

    const [cartItem, setCartItem] = useState({});
    const url= "http://localhost:4000"
    const [token,setToken] = useState(localStorage.getItem("token"))
    const [foodList,setFoodList] = useState([])

    const addToCart = (itemId) => {
        setCartItem(prev => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1,
        }));
        if (token) {
            axios.post(url + "/api/cart/add", {
                itemId,
                quantity: 1
            }, {
                headers: {
                    Authorization: "Bearer " + token
                }
            })
            .then(response => {
                console.log(response.data)
            })
            .catch(error => {
                console.log(error)
            })
        }
    };

    const removeFromCart = async (itemId) => {
        setCartItem(prev => {
            if (!prev[itemId]) return prev;
            const next = { ...prev };
            next[itemId] = Math.max(0, (next[itemId] || 0) - 1);
            if (next[itemId] === 0) {
                delete next[itemId];
            }
            return next;
        });
        if (token) {
            axios.delete(url + "/api/cart/remove", {
                itemId
            }, {
                headers: {
                    Authorization: "Bearer " + token
                }
            })
            .then(response => {
                console.log(response.data)
            })
            .catch(error => {
                console.log(error)
            })
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const [id, qty] of Object.entries(cartItem)) {
            if (qty > 0) {
                const itemInfo = foodList.find((f) => String(f._id) === String(id));
                if (itemInfo) {
                    totalAmount += itemInfo.price * qty;
                }
            }
        }
        return totalAmount;
    }

    const fetchFoodList = async () => {
        setFoodList(staticFoodList)
    }

    const loadCartData = async () => {
        const response = await axios.get(url + "/api/cart/list", {
            headers: {
                Authorization: "Bearer " + token
            }
        })
        setCartItem(response.data.data || {})
    }

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const saved = localStorage.getItem("token");
            if (saved) setToken(saved);
            if (token) await loadCartData();
        }
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const contextValue = {
        food_list: foodList,
        cartItem,
        setCartItem,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;
