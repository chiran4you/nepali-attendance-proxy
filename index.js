const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

app.post('/send-absentee-sms', async (req, res) => {
    const { to, text } = req.body;
    const AUTH_TOKEN = process.env.AAKASH_TOKEN;

    try {
        const response = await axios.post("https://sms.aakashsms.com/sms/v3/send/", new URLSearchParams({
            'auth_token': AUTH_TOKEN,
            'to': to,
            'text': text
        }));

        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Proxy running on port ${PORT}`);
});