// server.js
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/mpesa/stkpush', async (req, res) => {
  const { phone, amount } = req.body;

  // ⚠️ Get token first (simplified here)
  const accessToken = "MPESA_ACCESS_TOKEN";

  const response = await axios.post(
    'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
    {
      BusinessShortCode: "174379",
      Password: "BASE64_ENCODED_PASSWORD",
      Timestamp: "YYYYMMDDHHMMSS",
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: "174379",
      PhoneNumber: phone,
      CallBackURL: "https://yourdomain.com/callback",
      AccountReference: "FinanceApp",
      TransactionDesc: "Subscription"
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  );

  res.json(response.data);
});

app.listen(3000);
