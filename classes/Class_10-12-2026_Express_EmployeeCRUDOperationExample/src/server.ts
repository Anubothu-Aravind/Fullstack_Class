import express from "express";
let app = express()
app.listen(9999, () => {
    console.log("server started at port 9999")
})
interface Employee {
    eno: number,
    ename: string
};

let emp: Employee[] = []; // emplyoee table
app.get("/", (req, res) => {
    res.json({ "msg": "this is get method from main " })
})
// post
app.use(express.json()); // to parse the incoming data into json
app.post("/insert_emp", (req, res) => {
    const a: Employee = req.body;
    emp.push(a);
    res.send("employee inserted successfully");
})
app.get("/getall", (req, res) => {
    res.json(emp)
})

// retreive one emp details
app.get("/getemp/:eno", (req, res) => {
    const a = Number(req.params.eno)
    const b = emp.find((e) => e.eno === a)
    if (!b) {
        res.json({ message: "employee not found" })
    }
    res.json(b)
})
// put example for updating emp details
app.put("/updateemp/:eno", (req, res) => {
    const eno1 = Number(req.params.eno);
    const index = emp.findIndex(e => e.eno === eno1);
    if (index === -1) {
        res.json("not found to update")
    }
    emp[index] = { eno: eno1, ename: "Raju" }
    res.json({ msg: "updated" })
})

// delete emp details
app.delete("/students", (req, res) => {
    const eno = Number(req.query.eno);
    const oldLength = emp.length;
    emp = emp.filter(e => e.eno !== eno);
    if (emp.length === oldLength) {
        return res.json({ message: 'emp not found' });
    }
    res.json({ message: 'emp deleted successfully' });
})


