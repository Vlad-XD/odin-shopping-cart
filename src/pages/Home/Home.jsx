import { Link } from 'react-router'
import Header from '../../components/Header/Header.jsx'

function Home() {

  return (
    <>
    <Header></Header>
    <p>This is the home page.</p>
    <Link to="/shop">Click here to head to the shop</Link>
    </>
  )
}

export default Home;