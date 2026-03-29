const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: "T-Shirt", price: 300, image: "/images/shirt1.jpg" },
    { id: 2, name: "Jeans", price: 600, image: "/images/jeans.jpg" },
    { id: 3, name: "Jacket", price: 900, image: "/images/jacket.jpg" },
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
    { id: 4, name: "Dress", price: 750, image: "/images/dress.jpg" }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});