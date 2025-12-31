import React from 'react'
import Home from './Pages/Home'
import { ToastContainer, toast } from 'react-toastify';
import Footer from './Components/Footer';


const App = () => {
  return (
    <div>
      <Home />
      <Footer />
      <ToastContainer />
    </div>
  )
}

export default App