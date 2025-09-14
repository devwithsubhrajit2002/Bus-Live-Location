const express = require('express');
const bodyParser = require('body-parser');
const app = express();

let locations = [];

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/update-location', (req, res) => {
    const { latitude, longitude } = req.body;
    locations.push({ latitude, longitude });
    res.json({ success: true });
});

app.get('/get-locations', (req, res) => {
    res.json({ locations });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
