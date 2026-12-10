import express from "express";

const app = express(); // creates an express application (or server)

app.listen(8888,() => {
    console.log(`Server is running on port ${8888}`);
});

// app.get(endpoint,request&response)
// app.get("/",(req,res)=>{res.json({msg:"Welcome"})});
// app.get("/",(req,res)=>{res.json("Welcome")});

// app.get("/welcome",(req,res)=>{res.json({message:"You have reached the welcome page"})})

// app.get("/klu",(req,res)=>{res.json({message:"Welcome to KLU"})})

// // app.get("/:id",(req,res)=>{
// //     const id=req.params.id;
// //     res.json({message:`You have reached page ${id}`})
// // })

// app.get("/:id1/:id2",(req,res)=>{
//     let a = Number(req.params.id1);
//     let b = Number(req.params.id2);
//     let c = a+b;
//     res.json(`the sum is ${c}`)
// })

// // send the data as a query parameter
// // http://localhost:8888/?a=10

// app.get("/cse", (req, res) => {
//     const a = req.query.a;
//     res.json(`the value of a is ${a}`);
// });

// // post
// app.get("/insert",(req,res)=>{
    
// })

//simple GET endpoints 
app.get("/welcome",(req,res)=>{
    res.json({"message":"welcome to klu"})
})

app.get("/college",(req,res)=>{
    res.json({"message":"klu is a deemed to be university located in Vijayawada"})
})

app.get("/about",(req,res)=>{
    res.json({
        "name":"KLU",
        "message":"This is a sample response",
        "phone number :":"9876543210",
    })
})

//post example
app.use(express.json())
app.post("/insert",(req,res)=>{
    let a = req.body;
    res.json({
        "message":"The data is inserted successfully",
        "The data received is":a
    })
})


// crud operations on employee interface 
interface Employee{
    eno:number,
    ename:string
};
