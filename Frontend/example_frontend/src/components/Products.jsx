import React from 'react'
import '../styles/Products.css'
import axios from 'axios'

const Products = ({ data = [] }) => {
    console.log(data);


    const checkoutHandler = async (amount) => {


  const { data: keyData } = await axios.get('/api/v1/getKey');
        const { key } = keyData
        console.log(key);

        const { data: orderData } = await axios.post('/api/v1/payment/process', { amount });
        const { order } = orderData
        console.log(order);

        // Open Razorpay Checkout
      const options = {
        key: key, // Replace with your Razorpay key_id
        amount: order?.amount || amount, // use order amount (paise) if provided
        currency: 'INR',
        name: 'Acme Corp',
        description: 'Test Transaction',
        order_id: order?.id, // This is the order_id created in the backend
          // client-side handler will receive payment details after successful payment
         
          callback_url: '/api/v1/paymentVerification', // Your success URL (optional server-side)
        prefill: {
          name: 'Gaurav Kumar',
          email: 'gaurav.kumar@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

  const rzp = new window.Razorpay(options);
      rzp.open();
    }
    
    return (
        <div className='products-container'>
            {
                data.map((item) => (
                    <div className='product-card' key={item.id}>
                        <img src={item.image} alt="product" className='product-image' />
                        <h3 className='product-title'>{item.title}</h3>
                        <p className='product-price'><strong>{item.price}</strong> Rs.</p>
                        <button className='pay-button' onClick={() => checkoutHandler(item.price)}>Pay {item.price} /-</button>
                    </div>
                ))
            }

        </div>


    )
}

export default Products
