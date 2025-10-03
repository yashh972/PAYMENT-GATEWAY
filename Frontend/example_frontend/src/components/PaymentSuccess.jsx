import React from 'react'
import "../styles/PaymentSuccess.css"
import { useLocation } from 'react-router-dom'

const PaymentSuccess = () => {
    const query = new URLSearchParams(useLocation().search);
    const reference = query.get('reference');
  return (
    <div className='payment-success-container'>
      <div className='payment-success-card'></div>
        <h1 className='payment-success-title'>Payment Successful!</h1>
        <p className='payment-success-message'>Thank you for your purchase. Your payment has been processed successfully.</p>
        {
            reference && (
                <p className='payment-success-reference'>Payment Reference ID: <strong>{reference}</strong></p>
            )
        }
    </div>
  )
}

export default PaymentSuccess
