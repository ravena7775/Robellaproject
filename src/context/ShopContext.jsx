import { createContext, use, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
export const ShopContext = createContext();


const ShopContextProvider = (props) => {
    const currency = '$';
    const delivery_fee = 5.99;

    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartitems, setCartItems] = useState({});
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const placeOrder = () => {
        const orderData = [];
        for (const itemId in cartitems) {
            for (const size in cartitems[itemId]) {
                if (cartitems[itemId][size] > 0) {
                    orderData.push({
                        _id: itemId,
                        size,
                        quantity: cartitems[itemId][size],
                        date: new Date(), // tarix
                    });
                }
            }
        }

        setOrders(prev => [...prev, ...orderData]); 
        setCartItems({});  
        navigate('/orders');  
    };


    const addToCart = async (itemId, size) => {
        if (!size) { toast.error('Please select a size'); return; }
        let cartDataa = structuredClone(cartitems);

        if (cartDataa[itemId]) {
            if (cartDataa[itemId][size]) {
                cartDataa[itemId][size] += 1;
            }
            else {
                cartDataa[itemId][size] = 1;

            }
        }
        else {

            cartDataa[itemId] = {};
            cartDataa[itemId][size] = 1;
        }
        setCartItems(cartDataa);
    }


    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartitems) {
            for (const item in cartitems[items]) {
                if (cartitems[items][item] > 0) {
                    totalCount += cartitems[items][item];
                }


            }
        }
        return totalCount;
    }
    const updateQuantity = async (itemId, size, quantity) => {
        let cartDataa = structuredClone(cartitems);
        cartDataa[itemId][size] = quantity;
        setCartItems(cartDataa);

    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartitems) {
            let itemInfo = products.find(product => product._id === items);
            for (const item in cartitems[items]) {
                if (cartitems[items][item] > 0) {
                    totalAmount += itemInfo.price * cartitems[items][item];
                }
            }

        }
        return totalAmount;
    }
    const value = {
        products, currency, delivery_fee
        , searchQuery, setSearchQuery, showSearch, setShowSearch, cartitems,
        addToCart, getCartCount, updateQuantity, getCartAmount, navigate,placeOrder,orders
        
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>)
}

export default ShopContextProvider;


