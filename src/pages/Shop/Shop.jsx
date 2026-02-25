import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router'
import Header from '../../components/Header/Header.jsx'
import ShopItemCard from './ShopItemCard/ShopItemCard.jsx'
import styles from './Shop.module.css'

// helper function to extract relevant data from fetched data
function extractShopData(data) {
  return data.filter((obj) => obj.category === "electronics"); 
}

function Shop() {

    const [shopData, setShopData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const { cartQty, addToCart, isInCart } = useOutletContext();
    
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch("https://fakestoreapi.com/products");

          if (!response.ok) {
            throw new Error("Failed to fetch");
          }
          const itemData = await response.json();
          const techItemData = extractShopData(itemData);
          setShopData(extractShopData(techItemData));
        } catch (error) {
          setError(error);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, []);
  

  // render page content based on results of fetch
  let content;

  if (loading) {
    content = <p>Loading items...</p>;
  } else if (error) {
    content = <p>Error fetching items! Please try again.</p>;
  } else {
    content = <div className={styles.shopItemContainer}>
      {shopData.map(function(item) {
        return <ShopItemCard key={item.id} title={item.title} price={item.price} imageURL={item.image} isInCartFn={isInCart} addToCartFn={addToCart}></ShopItemCard>
      })}
    </div>
  }

  return (
    <>
    <Header cartQty={cartQty}></Header>
    <div className={styles.contentContainer}>
      {content}
    </div>
    </>
  )
}

export default Shop;