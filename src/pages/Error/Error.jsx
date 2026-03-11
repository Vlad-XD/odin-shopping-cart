import { Link } from 'react-router'
import Header from '../../components/Header/Header.jsx'
import styles from './Error.module.css'

function Error() {

  return (
    <>
    <Header cartQty={0}></Header>
    <div className={styles.contentContainer}>
      <p className={styles.errorMessage}>How did we end up here?</p>
      <Link to="/" className={styles.errorBtn}>Go back</Link>
    </div>
    </>
  )
}

export default Error;