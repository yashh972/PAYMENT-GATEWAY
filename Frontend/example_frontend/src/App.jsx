import React from 'react'
import Products from './components/Products'
import data from './components/data.js'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PaymentSuccess from './components/PaymentSuccess'

const App = () => {
  return (
  //   <div>
  //     <Products data={data}/>
  //   </div>
  // )

  <Router>
    <Routes>
      <Route path='/' element={<Products data={data}/>}/>
      <Route path='/paymentSuccess' element={<PaymentSuccess/>}/>
    </Routes>
  </Router>
  )
}

export default App
