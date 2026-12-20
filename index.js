

const express = require('express');
const db = require('./db');


const app = express();
app.use(express.json());

const productRoutes = require('./routes/product.routes');
const supplierRoutes = require('./routes/supplier.routes');
const salesRoutes = require('./routes/sales.routes');

// Test DB connection on startup
db.getConnection()
  .then((conn) => {
    console.log('Connected to MySQL database!');
    conn.release();
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
  });


  app.use('/product', productRoutes);
  app.use('/supplier', supplierRoutes);
  app.use('/sales', salesRoutes);



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});