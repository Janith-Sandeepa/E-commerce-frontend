import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { useAppContext } from './context/AppContext'
import Login from './components/Login'
import AllProducts from './pages/AllProducts'

const App = () => {
  const location = useLocation()
  const isSellerPath = location.pathname.includes('/seller')
  const {showUserLogin} = useAppContext();
  

  return (
    <div>
      {/* Hide Navbar on seller pages */}
      {!isSellerPath && <Navbar />}
      {showUserLogin && <Login /> }

      <Toaster/>

      <div className={`${!isSellerPath ? 'px-6 md:px-16 lg:px-24 xl:px-32' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
         
        </Routes>
      </div>
      {!isSellerPath && <Footer />}
    </div>
  )
}
 
export default App
