import { useState } from 'react';
import { Link } from "react-router";
import styles from "./CartItemCard.module.css";

// helper function to produce formatted prices
function formatPrice(price) {
  const formattedCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

  return formattedCurrency;

}

function CartItemCard({
  title,
  price,
  quantity,
  imageURL,
  addToCartFn,
  removeFromCartFn,
}) {
  // variable initializations
  const itemLimit = 10;

  // item card uses state to set cart quantity input and validating input
  const [cartQty, setCartQty] = useState(quantity);

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img className={styles.image} src={imageURL} alt="product image"></img>
      </div>
      <p className={styles.title}>{title}</p>
      <div className={styles.qtyContainer}>
        <input
          className={styles.qtyInput}
          type="number"
          min="0"
          max={itemLimit}
          increment="1"
          value={cartQty}
          onChange={(e) => setCartQty(e.target.value)}
          onBlur={function (e) {

          let qty;

          // if a non-number input, set quantity to 1
          if (e.target.value === "") {
            qty = 1;
          } else {
            qty = Number(e.target.value);
          }

          // round up number if decimal
          qty = Math.ceil(qty);

          // if input is less than 0, set quantity to 1
          if (qty < 0) {
            qty = 1;
          }

          // if value was set to 0, remove item from cart
          if (qty === 0) {
            removeFromCartFn(title);
            return;
          } 
          
          // if quantity is above max limit, set it to max limit
          if (qty > itemLimit) {
            qty = itemLimit;
          }

          // once input has been validated/sanitized, update cart
          setCartQty(qty);
          addToCartFn(title, price, imageURL, qty);

         } }

        />
        <p className={styles.qtyLimitLabel}>Limit: {itemLimit}</p>
        <button
          className={styles.removeBtn}
          type="button"
          onClick={() => {
            removeFromCartFn(title);
          }}
        >
          Remove
        </button>
      </div>
      <div className={styles.totalContainer}>
        <p className={styles.totalPriceLabel}>
          {formatPrice(price * quantity)}
        </p>
        {quantity > 1 && (
          <p className={styles.totalEachLabel}>({formatPrice(price)} each)</p>
        )}
      </div>
    </div>
  );
}

export default CartItemCard;
