import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app=express();
app.use(cors());
app.listen(9999,()=>{
    console.log("server started at 9999")
})
interface Employee{
    eno:number,
    ename:string
}

let emp:Employee[]=[];
app.use(express.json())

const pool = mysql.createPool(
    {
        host:'localhost',
        user:'admin',
        password:'sql123',
        database:'employee_db'
    }
)

//post method
app.post("/insertemp",async(req,res)=>{
    const emp:Employee = req.body
    await pool.execute("insert into employee values(?,?)",[emp.eno,emp.ename])
    res.send("employee inserted successfully")
})

// get
app.get("/getall",async(req,res)=>{
    const [rows] = await pool.query("select * from employee")
    res.json(rows)
})

//get one example 
app.get("/getemp/:eno",async(req,res)=>{
    const id = Number(req.params.eno)
    const [rows] = await pool.execute("select * from employee where eno = ?",[id])
    res.json(rows)

})

//put example
app.put("/update/:eno",async(req,res)=>{
    const eno = Number(req.params.eno);
    const ename = req.body.ename;
    await pool.execute("update employee set ename=? where eno=?",[ename,eno])
    res.json({"msg":"updated successfully"})
})

//delete example
app.delete("/delete/:eno",async(req,res)=>{
    const id = Number(req.params.eno)
    await pool.execute("delete from employee where eno=?",[id])
    res.json({"msg":"deleted successfully"})
})

app.patch("/patch", async (req, res) => {
    const eno = Number(req.query.eno);
    const ename = req.body.ename;

    await pool.execute(
        "UPDATE employee SET ename = ? WHERE eno = ?",
        [ename, eno]
    );

    res.send("Employee updated successfully");
});