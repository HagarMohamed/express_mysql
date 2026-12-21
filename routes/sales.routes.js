
const express = require('express');
const router = express.Router();
const db = require('../db');

//Retrieve all sales
router.get("/", async(req, res) =>{

    try {
    const [rows] = await db.query('SELECT * FROM sales');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Create a sale
router.post("/", async(req, res) =>{

   try{
     let {quentity_sold = null, sold_date = null, product_id = null} = req.body || {};

    const [result] = await db.query(
      'INSERT INTO sales (QuantitySold, SaleDate, ProductID) VALUES (?, ?, ?)',
      [quentity_sold, sold_date, product_id]
    );
    res.status(201).json({
      message: 'Sales added successfully',
      id: result.insertId,
    });
   }catch (err) {
    res.status(500).json({ error: err.message });
  }


});


//Retrieve a sales by product id
router.get("/:id", async(req, res) =>{
    try{
        const id = req.params.id
        const [rows] = await db.query('SELECT * FROM sales WHERE SaleID = ?', [id]);

        if (rows.length === 0) {
      return res.status(404).json({ message: 'Sales not found' });
    }
    res.status(200).json(rows[0]);

    }catch (err) {
    res.status(500).json({ error: err.message });
  }

});





module.exports = router;