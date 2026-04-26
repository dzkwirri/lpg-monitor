const express = require('express');
const app = express();

app.use(express.json());
app.use(require('cors')());
app.use(express.static(__dirname));

// 🔥 STORE HISTORY
let history = [];

app.post('/data', (req, res) => {
    const entry = {
        gas: req.body.gas,
        weight: req.body.weight,
        time: new Date().toLocaleTimeString()
    };

    history.push(entry);

    // keep last 50 readings
    if (history.length > 50) history.shift();

    res.send("OK");
});

app.get('/data', (req, res) => {
    res.json(history[history.length - 1] || { gas: 0, weight: 0 });
});

app.get('/history', (req, res) => {
    res.json(history);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));