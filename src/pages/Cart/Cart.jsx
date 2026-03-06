import { useOutletContext } from 'react-router'

import Header from '../../components/Header/Header.jsx'
import CartItemCard from './CartItemCard/CartItemCard.jsx'
import styles from './Cart.module.css'

// helper function to produce formatted prices
function formatPrice(price) {

  const formattedCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  }).format(price);

  return formattedCurrency;

}

function Cart() {

  // variable intializations
  const taxPercentage = 0.07;
  const shippingCost = 9.99;

  const { cart, cartQty, addToCart, removeFromCart, getCartTotal } = useOutletContext();

  return (
    <>
    <Header cartQty={cartQty}></Header>
    <div className={styles.contentContainer}>
      <div className={styles.itemContainer}>
      <h3 className={styles.itemContainerTitle}>Shopping Cart</h3>
      {cart.map((item) => (
        <CartItemCard key={item.name} title={item.name} price={item.price} quantity={item.quantity} imageURL={item.imageURL}  addToCartFn={addToCart} removeFromCartFn={removeFromCart} ></CartItemCard>
      ))}
      </div>
      <div className={styles.totalContainer}>
        <h3 className={styles.totalContainerTitle}>Order Summary</h3>
        <div className={styles.subtotalContainer}>
          <div className={styles.totalLine}>
            <p>Subtotal</p>
            <p className={styles.priceLabel} >{formatPrice(getCartTotal())}</p>
          </div>
          <div className={styles.totalLine}>
            <p>Shipping</p>
            <p className={styles.priceLabel} >{formatPrice(shippingCost)}</p>
          </div>
          <div className={styles.totalLine}>
            <p>Est. Sales Tax</p>
            <p className={styles.priceLabel} >{formatPrice(taxPercentage*getCartTotal())}</p>
          </div>
        </div>
        <div className={`${styles.totalLine} ${styles.checkoutLine}`}>
          <p>Total</p>
          <p className={styles.priceLabel}>{formatPrice(getCartTotal()+taxPercentage*getCartTotal()+shippingCost)}</p>
        </div>  
        <button className={styles.checkoutButton} type="button">Checkout</button>  
      </div>
    </div>
    </>
  )
}

export default Cart;