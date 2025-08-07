import React from 'react'
import { Routes } from 'react-router'
import Home from './pages/Home.jsx'
import { Route } from 'react-router-dom'
import Orders from './pages/Orders.jsx'
import PlaaceOrder from './pages/PlaaceOrder.jsx'
import Product from './pages/Product.jsx'
import Collection from './pages/Collection.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import SearchBar from './components/SearchBar.jsx'
  import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Privacy from './pages/Privacy.jsx'
import Delivery from './pages/Delivery.jsx'
const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] '>
      <ToastContainer/>
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/place-order" element={<PlaaceOrder />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/collection" element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/delivery' element={<Delivery />} />
  

        <Route path="*" element={<h1>Page Not Found</h1>} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
