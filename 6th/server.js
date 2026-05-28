const express = require('express');

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/submit', (req, res) => {
    console.log("Received Data:", req.body);

    res.send("Data received successfully via Ajax!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

// npm install express
// npm init -y
// node server.js