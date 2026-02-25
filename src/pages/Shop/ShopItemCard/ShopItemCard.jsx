import { Link } from 'react-router'
import styles from './ShopItemCard.module.css'

// helper function to produce formatted prices
function formatPrice(price) {

  const formattedCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  }).format(price);

  return formattedCurrency;

}


function ShopItemCard({title, price, imageURL, isInCartFn, addToCartFn}) {

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img className={styles.image} src={imageURL} alt="product image"></img>
      </div>
      <p className={styles.title}>{title}</p>
      <p className={styles.price}>{formatPrice(price)}</p>
      {!isInCartFn(title) ?   <button className={styles.cartBtn} type="button" onClick={() => {addToCartFn(title, price, imageURL)}}>Add to cart</button> : <Link to="/cart" className={styles.inCartBtn} >In cart</Link>}
    </div>
  )
}

export default ShopItemCard;