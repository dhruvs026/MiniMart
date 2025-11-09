//create the context
//provide the state to the context
//wrap context in root component
//consume the context using useContext

import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const ShoppingCartContext = createContext(null);

function ShoppingCartProvider({ children }) {

    const [loading, setLoading] = useState(true);
    const [listofProducts, setListofProducts] = useState([]);
    const [productDetails, setProductDetails] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate()


    async function fetchListofProducts() {
        const apiresponse = await fetch('https://dummyjson.com/products');
        const result = await apiresponse.json();

        console.log(result);

        if (result && result?.products) {
            setListofProducts(result?.products);
            setLoading(false);
        }
    }

    function handleRemoveFromCart(getProductDetails, isFullyRemoveFromCart) {
        let cpyExistingCartItems = [...cartItems];
        const findINdexOfCurrentCartItem = cpyExistingCartItems.findIndex(item => item.id === getProductDetails.id);

        if (isFullyRemoveFromCart) {
            cpyExistingCartItems.splice(findINdexOfCurrentCartItem, 1)
        } else {
            cpyExistingCartItems[findINdexOfCurrentCartItem] = {
                ...cpyExistingCartItems[findINdexOfCurrentCartItem],
                quantity: cpyExistingCartItems[findINdexOfCurrentCartItem].quantity - 1,
                totalPrice: (cpyExistingCartItems[findINdexOfCurrentCartItem].quantity - 1) * cpyExistingCartItems[findINdexOfCurrentCartItem].price
            }
        }
        localStorage.setItem('cartItems', JSON.stringify(cpyExistingCartItems))
        setCartItems(cpyExistingCartItems);
    }

    function handleAddToCart(getProductDetails) {
        console.log(getProductDetails);

        let cpyExistingCartItems = [...cartItems];
        const findINdexOfCurrentItem = cpyExistingCartItems.findIndex(cartItem => cartItem.id === getProductDetails.id);

        console.log(findINdexOfCurrentItem);

        if (findINdexOfCurrentItem === -1) {
            cpyExistingCartItems.push({
                ...getProductDetails,
                quantity: 1,
                totalPrice: getProductDetails?.price
            })
        } else {
            console.log("its coming here");
            cpyExistingCartItems[findINdexOfCurrentItem] = {
                ...cpyExistingCartItems[findINdexOfCurrentItem],
                quantity: cpyExistingCartItems[findINdexOfCurrentItem].quantity + 1,
                totalPrice: (cpyExistingCartItems[findINdexOfCurrentItem].quantity + 1) * cpyExistingCartItems[findINdexOfCurrentItem].price
            }

        }

        console.log(cpyExistingCartItems, "cpyExistingCartItems");
        setCartItems(cpyExistingCartItems);
        localStorage.setItem('cartItems', JSON.stringify(cpyExistingCartItems));
        navigate("/cart")



    }
useEffect(() => {
  fetchListofProducts();
  setCartItems(JSON.parse(localStorage.getItem("cartItems") || "[]"));
}, []);



    console.log(cartItems);


    return <ShoppingCartContext.Provider value={{
        listofProducts,
        loading,
        setLoading,
        productDetails,
        setProductDetails,
        handleAddToCart,
        cartItems,
        handleRemoveFromCart
    }}>
        {children}
    </ShoppingCartContext.Provider>

}

export default ShoppingCartProvider;