import { Link } from 'react-router'

function Header() {

  return (
    <div>
      <Link to="/">This is a link for home</Link>
      <Link to="/cart">This is a link for the shopping cart</Link>
    </div>
  )
}

export default Header;