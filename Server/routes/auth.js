const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Login route working!');
    console.log('Auth route accessed');

});

module.exports = router; 
