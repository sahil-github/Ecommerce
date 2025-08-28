const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Products route is working');
    console.log('Products route accessed'); 
});

module.exports = router;
