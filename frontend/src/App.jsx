import React, { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import { Home } from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaseOrder from './Pages/PlaceOrder/PlaseOrder'

import { createBrowserRouter ,RouterProvider, Outlet } from 'react-router-dom'
import Footer from './Components/Footer/Footer'
import LoginPopup from './Components/LoginPop/LoginPopup'


const RootLayout = () => {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <div className='app'>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <Navbar setShowLogin={setShowLogin} />
      <Outlet/>
      <Footer/>
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/home', element: <Home /> },
      { path: '/cart', element: <Cart /> },
      { path: '/place-order', element: <PlaseOrder /> },
      { path: '/verify', element: < verify /> }
    ]
  }
])

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}
export default App
