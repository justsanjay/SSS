const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/data_mining_db').then(async () => {
  console.log('Connected to MongoDB');
  // Load initial data if collection is empty
  const count = await Data.countDocuments();
  if (count === 0) {
    const initialData = JSON.parse(fs.readFileSync('data.json', 'utf8'));
    await Data.insertMany(initialData);
    console.log('Initial data loaded');
  }
}).catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Define a schema
const dataSchema = new mongoose.Schema({
  name: String,
  age: Number,
  income: Number,
  score: Number
});

const Data = mongoose.model('Data', dataSchema);

// Routes
app.get('/api/data', async (req, res) => {
  try {
    const data = await Data.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/data', async (req, res) => {
  try {
    const newData = new Data(req.body);
    await newData.save();
    res.json(newData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});