import app from "./app.js";
import dotenv from 'dotenv';
import Razorpay from "razorpay";
import express from "express";


dotenv.config({path:"./BACKEND/config/config.env"});

app.use(express.json());

export const instance = new Razorpay({
    key_id: process.env.RAZORPAY_APIKEY,
    key_secret: process.env.RAZORPAY_SECRETKEY,
});

// expose instance on the express app to avoid circular imports
app.locals.instance = instance;






// Try listing orders for debugging (will log or print error)
if (instance && typeof instance.orders?.all === 'function') {
    instance.orders.all().then(console.log).catch(console.error);
}

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is working at ${PORT}`);
});

export default instance;
