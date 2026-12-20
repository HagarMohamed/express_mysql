
const express = require('express');
const router = express.Router();
const db = require('../db');

//Retrieve all products
router.get("/", async(req, res) =>{

    try {
    const [rows] = await db.query('SELECT * FROM product');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Create a product
router.post("/", async(req, res) =>{

   try{
     let {name, price, quentity, supplier_id} = req.body

    const [result] = await db.query(
      'INSERT INTO product (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      [name, price, quentity, supplier_id]
    );
    res.status(201).json({
      message: 'Product added successfully',
      id: result.insertId,
    });
   }catch (err) {
    res.status(500).json({ error: err.message });
  }


});

//Delete a product
router.delete("/:id", async(req, res) =>{
    try{
        const id = req.params.id;
        const [result] = await db.query('DELETE FROM product WHERE ProductID = ?', [id]);

        if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
    }
    catch (err) {
    res.status(500).json({ error: err.message });
  }


});

//Retrieve a product by ID
router.get("/:id", async(req, res) =>{
    try{
        const id = req.params.id
        const [rows] = await db.query('SELECT * FROM product WHERE ProductID = ?', [id]);

        if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(rows[0]);

    }catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Update a product
router.patch("/:id", async(req, res) =>{

    try{
        const id = req.params.id
        const { name = null, price = null, quantity = null } = req.body || {};

        const [result] = await db.query(
      `UPDATE product 
       SET ProductName = COALESCE(?, ProductName), 
           Price = COALESCE(?, Price), 
           StockQuantity = COALESCE(?, StockQuantity) 
       WHERE ProductID = ?`,
      [name, price, quantity, id]
    );
   if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

module.exports = router;