

const express = require('express');
const router = express.Router();
const db = require('../db');

//Retrieve all suppliers
router.get("/", async(req, res) =>{

    try {
    const [rows] = await db.query('SELECT * FROM suppliers');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Create a supplier
router.post("/", async(req, res) =>{

   try{
     let {supplier_name, phone_number} = req.body

    const [result] = await db.query(
      'INSERT INTO suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      [supplier_name, phone_number]
    );
    res.status(201).json({
      message: 'Supplier added successfully',
      id: result.insertId,
    });
   }catch (err) {
    res.status(500).json({ error: err.message });
  }


});

//Delete a supplier
router.delete("/:id", async(req, res) =>{
    try{
        const id = req.params.id;
        const [result] = await db.query('DELETE FROM suppliers WHERE SupplierID = ?', [id]);

        if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    res.status(200).json({ message: 'Supplier deleted successfully' });
    }
    catch (err) {
    res.status(500).json({ error: err.message });
  }


});

//Retrieve a supplier by ID
router.get("/:id", async(req, res) =>{
    try{
        const id = req.params.id
        const [rows] = await db.query('SELECT * FROM suppliers WHERE SupplierID = ?', [id]);

        if (rows.length === 0) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    res.status(200).json(rows[0]);

    }catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Update a supplier
router.patch("/:id", async(req, res) =>{

    try{
        const id = req.params.id
        const { supplier_name = null, phone_number = null} = req.body || {};

        const [result] = await db.query(
      `UPDATE suppliers 
       SET SupplierName = COALESCE(?, SupplierName), 
           ContactNumber = COALESCE(?, ContactNumber) 
       WHERE SupplierID = ?`,
      [supplier_name, phone_number, id]
    );
   if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    res.status(200).json({ message: 'Supplier updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Change ContactNumber to VARCHAR(15)
router.patch('/alter/contact-number', async (req, res) => {
  try {
    await db.query('ALTER TABLE suppliers MODIFY COLUMN ContactNumber VARCHAR(15)');
    res.status(200).json({ message: 'ContactNumber changed to VARCHAR(15) successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;