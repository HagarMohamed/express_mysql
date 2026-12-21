

const express = require('express');
const db = require('./db');


const app = express();
app.use(express.json());

const productRoutes = require('./routes/product.routes');
const supplierRoutes = require('./routes/supplier.routes');
const salesRoutes = require('./routes/sales.routes');
const reportRoutes = require('./routes/report.routes')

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
  app.use('/report', reportRoutes);



//Init Data
  app.post('/init-data', async (req, res) => {
  try {
   
    const [supplierResult] = await db.query(
      'INSERT INTO suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      ['FreshFoods', '01001234567']
    );
    const freshFoodsId = supplierResult.insertId;

   
    const [productsResult] = await db.query(
      'INSERT INTO product (ProductName, Price, StockQuantity, SupplierID) VALUES ?',
      [
        [
          ['Milk', 15.00, 50, freshFoodsId],
          ['Bread', 10.00, 30, freshFoodsId],
          ['Eggs', 20.00, 40, freshFoodsId],
        ],
      ]
    );

  
    const milkId = productsResult.insertId;

  
    await db.query(
      'INSERT INTO sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, Now())',
      [milkId, 2]
    );

    res.status(201).json({
      message: 'Supplier, products, and sale record inserted successfully.',

    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});