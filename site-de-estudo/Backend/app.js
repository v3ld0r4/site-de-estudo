Js 

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Rotas //
const userRoutes = require('./routes/users');
app.use('/api/users', usersRoutes);

MediaSourceHandle.exports = app;
