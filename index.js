

const express = require('express');
const db = require('./db');


const app = express();
app.use(express.json()); 

// Test DB connection on startup
db.getConnection()
  .then((conn) => {
    console.log('Connected to MySQL database!');
    conn.release();
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
  });

//Retrieve all products
app.get("/product", async(req, res) =>{

    try {
    const [rows] = await db.query('SELECT * FROM product');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

//Create a product
app.post("/product", async(req, res) =>{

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
app.delete("/product/:id", async(req, res) =>{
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
app.get("/product/:id", async(req, res) =>{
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
app.patch("/product/:id", async(req, res) =>{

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


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});