const express = require('express');
const router = express.Router();
const db = require('../db');



//total Quentity
router.get('/reports/total-sold', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM product p
      LEFT JOIN sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


//highest stock
router.get('/reports/highest-stock', async (req, res) => {
  try {
    const [maxResult] = await db.query(
      'SELECT MAX(StockQuantity) AS maxStock FROM product'
    );
    const maxStock = maxResult[0].maxStock;

    if (maxStock === null) {
      return res.status(404).json({ message: 'No products found' });
    }

    const [products] = await db.query(
      'SELECT * FROM product WHERE StockQuantity = ?',
      [maxStock]
    );

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// supplier starts with F
router.get('/reports/suppliers-f', async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM suppliers WHERE SupplierName LIKE 'F%'");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//product never sold
router.get('/reports/never-sold', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.* FROM product p
      LEFT JOIN sales s ON p.ProductID = s.ProductID
      WHERE s.ProductID IS NULL
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//all sales 
router.get('/reports/sales-details', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM sales s
      JOIN product p ON s.ProductID = p.ProductID
    `);

    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;