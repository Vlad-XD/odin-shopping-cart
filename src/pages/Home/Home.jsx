import { Link, useOutletContext } from 'react-router'
import Header from '../../components/Header/Header.jsx'
import styles from './Home.module.css'

function Home() {

  const { cartQty } = useOutletContext();

  return (
    <div className={styles.homeContainer}>
    <Header cartQty={cartQty}></Header>
    <div className={styles.content}>
      <h1 className={styles.title}>TechDeals</h1>
      <p className={styles.description}>Find the best online deals on the latest tech</p>
      <Link className={styles.shopBtn} to="/shop">Shop now</Link>      
    </div>

    </div>
  )
}

export default Home;