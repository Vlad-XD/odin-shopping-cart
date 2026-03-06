import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'

import './styles/normalize.css';
import './styles/reset.css';
import './styles/global.css';
import './main.css';

import App from './App.jsx'
import Error from './pages/Error/Error.jsx'
import Home from './pages/Home/Home.jsx'
import Shop from './pages/Shop/Shop.jsx'
import Cart from './pages/Cart/Cart.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {index: true, element: <Home />},
      {path: "shop", element: <Shop />},
      {path: "cart", element: <Cart />}
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
