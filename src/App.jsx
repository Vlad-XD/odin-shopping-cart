import { useState } from 'react'
import { Outlet } from 'react-router'

function App() {

  // app will use an array of objects to keep track of shopping cart
  const [cart, setCart] = useState([]);
  const cartQty = cart.length;

  // callback functions to pass along as context

  // adds an item to the cart, with an optional parameter for quantity
  function addToCart(itemName, itemPrice, itemImageURL, itemQty = 1) {
    // make a copy of the cart
    const newCart = [...cart];
 
    // search cart to see if item is in there
    for (const item of newCart) {
      if (item.name === itemName) {
        item.quantity = itemQty;

        // update state and exit function
        setCart(newCart);
        return;
      }

    }

    // otherwise, add item to cart
    newCart.push({name: itemName, price: itemPrice,  imageURL: itemImageURL, quantity: itemQty});
    setCart(newCart);

  }

  // removes an item from the cart
  function removeFromCart(itemNameToBeRemoved) {
    const newCart = cart.filter((item) => (item.name !== itemNameToBeRemoved));
    setCart(newCart);
  }

  // returns true if the object is found in the cart
  function isInCart(itemName) {
    // search cart to see if item is in there
    for (const item of cart) {
      if (item.name === itemName) {
        // if found, return true
        return true;
      }
    }

    // otherwise, return false
    return false;
  }

  // returns total of all items in a passed cart object
  function getCartTotal() {

    const cartTotal = cart.reduce(function (total, item) {
      return total += item.price*item.quantity;
    }, 0);

    return cartTotal;
  }

  return (
    <>
      <Outlet context={{cart, setCart, cartQty, addToCart, removeFromCart, isInCart, getCartTotal}}/>
    </>
  )
}

export default App