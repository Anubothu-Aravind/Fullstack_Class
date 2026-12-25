import express from "express";
import session from "express-session";
const app = express();

app.use(express.json());
app.use(session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 80000
    }
}))
let PORT = 9999;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});

app.get("/",(req,res)=>{
    res.json("Welcome to the session example")
})

app.get("/login",(req,res)=>{
    req.session.username = "Aravind";
    res.json("Logged in")
})

app.get("/about",(req,res)=>{
    const a = req.session.username;
    res.send(`Hello ${a}, welcome to about page`)
})

app.get("logout",(req,res)=>{
 req.session.destroy((err)=>{
    if(err){
        return res.send("Error while logging out");
    }
    else{
        res.send("Logged out")
    }
 })   
})