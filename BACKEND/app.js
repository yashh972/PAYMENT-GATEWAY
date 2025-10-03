import express from 'express';
import payment from './routes/productRoutes.js';


const app = express();

// Parse JSON and URL-encoded bodies before mounting routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  // to parse URL-encoded bodies (as sent by HTML forms)
app.use("/api/v1", payment);


export default app;