import React from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Footer from './components/Footer'
import Auction from './components/Auction'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {


  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Auction></Auction>
      <ToastContainer/>

      <Footer></Footer>
    </>
  )
}

export default App
