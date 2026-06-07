const express = require('express');

const cookieParser = require('cookie-parser');
const cors = require('cors');


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));


// Import routes
const authRoutes = require('./routes/auth.route');
const songRoutes = require('./routes/song.route');

// Use routes
app.use('/api/auth', authRoutes);

app.use('/api/song', songRoutes);





module.exports = app;