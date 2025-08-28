const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const routerAuth=require('./routes/auth')
const routerProducts=require('./routes/products')

dotenv.config();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((err) => {
  console.log('Error connecting to MongoDB:', err);
});

app.use('/api/auth', routerAuth);
app.use('/api/products',routerProducts);

app.get('/', (req, res) => {
  res.send('hello');
});

const port = process.env.PORT || 50001;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
