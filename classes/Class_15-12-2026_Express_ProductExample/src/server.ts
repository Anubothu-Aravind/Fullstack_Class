import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
const app = express()

app.listen("9999",() => {
    console.log("App is running on port 9999")
})

interface Product{
    pno:number,
    pname:string,
    price:number,
    quantity:number
}

let product:Product[] = []
app.use(cors());
app.use(express.json())

const pool = mysql.createPool({
    host:"localhost",
    user:"admin",
    password:"sql123",
    database:"product_db",
})

app.get("/",(req,res)=>{
    res.json({"msg":"Product Example"})
})
//get all
app.get("/getall",async(req,res)=>{
    const [rows] = await pool.execute("select * from products")
    res.json(rows)
})
// get one product
app.get("/getpro/:id",async(req,res)=>{
    const id = req.params.id
    const [rows] = await pool.execute("select * from products where pno = ?",[id])
    res.json(rows)
})
//post
app.post("/insertproduct",async(req,res)=>{
    let product:Product = req.body;
    const [rows] = await pool.query("INSERT INTO product_db.products VALUES (?, ?, ?, ?)", [product.pno, product.pname, product.price, product.quantity]);
    res.json({"msg":"Product inserted successfully"})
})
//put example
app.put("/updatepro",async(req,res)=>{
    const id = req.query.id;
    const {pname,price,quantity} = req.body;
    const [rows] = await pool.query("UPDATE products SET pname = ?, price = ?, quantity = ? WHERE pno = ?", [pname, price, quantity, id])
    res.json({"msg":"Product updated successfully"})
})
//patch
app.patch("/patchproduct/:id",async(req,res)=>{
    const id = req.params.id;
    const {price} = req.body;
    const [rows] = await pool.query("UPDATE products SET price = ? WHERE pno = ?", [price,id])
    res.json({"msg":"Product price updated successfully"})
})

//delete
app.delete("/deletepro",async(req,res)=>{
    const id = req.query.id;
    const [rows] = await pool.query("DELETE FROM products WHERE pno = ?", [id])
    res.json({"msg":"Product deleted successfully"})
})