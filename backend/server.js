const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Laptop', price: 899.99 },
  { id: 2, name: 'Headphones', price: 199.99 },
  { id: 3, name: 'Keyboard', price: 99.99 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
