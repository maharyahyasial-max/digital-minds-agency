const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// MongoDB Atlas Cloud Connection (Updated by Gemini)
const dbURI = 'mongodb+srv://maharyahyasial_db_user:Maharsial.5@cluster0.4okpqw3.mongodb.net/DigitalMindsDB?retryWrites=true&w=majority';

mongoose.connect(dbURI)
.then(() => console.log('🚀 Connected to MongoDB Cloud (Atlas), Sir Yahya!'))
.catch(err => console.error('❌ Cloud Connection Error:', err));
const clientSchema = new mongoose.Schema({
    name: String,
    whatsapp: String,
    email: String,
    service: String,
    date: String,
    time: String,
    submittedAt: { type: Date, default: Date.now }
});

const Client = mongoose.model('Client', clientSchema);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

app.post('/submit-appointment', async (req, res) => {
    try {
        const newClient = new Client(req.body);
        await newClient.save();
        res.send('<h1>Success!</h1><p>Appointment recorded in MongoDB Compass.</p><a href="/">Go Back</a>');
    } catch (error) {
        res.status(500).send('Database Error.');
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});