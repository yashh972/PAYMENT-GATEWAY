import { instance } from '../server.js';
import crypto from 'crypto';
import express from 'express';


export const processPayment = async (req, res) => {
    const options = {
        amount: Number(req.body.amount * 100),
        //cents
        currency: "INR",
    }
    const order = await instance.orders.create(options)


    res.status(200).json({
        success: true,
        order
    });
}


export const getKey = async (req, res) => {
    res.status(200).json({
        key: process.env.RAZORPAY_APIKEY,
    });
}

export const paymentVerification = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_SECRETKEY).update(body.toString()).digest('hex');
    
    console.log(`Razorpay_Signature: ${razorpay_signature}`);
    console.log(`Expected_signature: ${expectedSignature}`);

    const isAuthentic = expectedSignature === razorpay_signature;
    if (isAuthentic){
        return res.redirect('http://localhost:5173/paymentSuccess?reference=${razorpay_payment_id}');

    }
    else{
        res.status(404).json({
            success: false,
            message: 'Invalid signature'
        });
    }

    res.status(200).json({ success: true });

}
