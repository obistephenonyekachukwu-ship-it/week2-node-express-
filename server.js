require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    console.log('Received data:', { name, email });
    // Check for missing data
    if (!name || !email) {
        return res.status(400).json({
            error: "Name and email are required"
        })
    }
    // Send successful responds
    res.status(200).json({
        message: `Hello, ${name}!`,
        name: name,
        email: email
    });
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;

    res.status(200).json({
        message: `User  ${userId} profile`,
    });
});

