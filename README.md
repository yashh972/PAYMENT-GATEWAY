#  Payment Gateway Integration (Razorpay)

A fully demonstrating Razorpay payment gateway integration 
Built with **, Express, React, Node.js** and **Razorpay API** for handling online payments

## 🚀 Features
- Razorpay Test Mode integration for safe payments.
- Backend with Express and Razorpay SDK.
- Frontend built using React + React Router.
- Environment variables managed with dotenv.



---

## 🛠️ Tech Stack
**Frontend:** React, React Router DOM, Axios  
**Backend:** Node.js, Express, Razorpay SDK  
**Other:** dotenv, nodemon  

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
```
### 🔑 Environment Variables (very important step and do in this  order only)
#### Go to PAYMENT-GATEWAY/BACKEND/config/config.env and  add your :
RAZORPAY_KEY_ID=your_key_id  
RAZORPAY_KEY_SECRET=your_key_secret   
PORT=8000

---

### 2.Install BACKEND dependancies
```
cd PAYMENT-GATEWAY/BACKEND
npm install
npm start


```
### 3.Install Frontend dependancies
#### open new terminal
```
cd PAYMENT-GATEWAY/Frontend/example_frontend
npm install
npm run dev
```


## 🧪 Testing Payments

#### Use Razorpay Test Mode with sample cards:

Card: 4111 1111 1111 1111
Expiry: Any future date
CVV: Any 3 digits

IF YOU WANT TO TRY UPI WAY IN TEST MODE API 
try -succes@razorpay

---
## 📌 Future Improvements

Add MongoDB to store transaction history.

Implement JWT authentication for secure user flow.

Deploy on Render / Vercel with Razorpay live keys.
---




### 📄 License

This project is licensed under the MIT License.
Feel free to fork and use it for learning purposes.



