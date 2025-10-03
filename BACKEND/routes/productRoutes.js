
import { getKey, paymentVerification } from '../controller/productController.js';
import express from 'express';
import { processPayment } from '../controller/productController.js';

const router = express.Router();


router.route("/payment/process").post(processPayment);
router.route("/getKey").get(getKey);
router.route("/paymentVerification").post(paymentVerification)

export default router;