const express = require('express');
const server = express();
const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT || 3000;

server.get('/', (req, res) => {
    res.send('Kiddies World!');
})

server.get('/user', (req, res) => {
    res.send('database');
})

server.get('/user/auth/login/', (req, res) => {
    res.send('database');
})

server.get('/user/auth/create', (req, res) => {
    res.send('database');
})


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})