
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);

    const fetchCartCount = async () => {
        const token = localStorage.getItem("access_token");

        if (!token) {
            setCartCount(0);
            return;
        }

        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/cart/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const count = response.data.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

            setCartCount(count);
        } catch (error) {
            console.error("Unable to fetch cart count:", error);
        }
    };

    useEffect(() => {
        fetchCartCount();
    }, []);

    return (
        <CartContext.Provider value={{ cartCount, fetchCartCount }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
