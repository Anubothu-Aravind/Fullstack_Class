import express from "express";
import cookieParser from "cookie-parser";

const PORT = 9999;
const app = express();
app.use(express.json());
app.use(cookieParser());

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
    res.json({ "msg": "Cookie Example" });
})
app.get("/login", (req, res) => {
    res.cookie("username", "admin", { httpOnly: true, maxAge: 60000 })
    res.json({ "msg": "Cookie set successfully" })
})

app.get("/about", (req, res) => {
    const a = req.cookies.username;
    res.json("cookie values is " + a);
})
app.get("/logout", (req, res) => {
    res.clearCookie("username");
    res.json({ "msg": "cookie is cleared" });
})

app.get("/loginapp", (req, res) => {
    res.cookie("username", "admin", { httpOnly: true, maxAge: 60000 });
    res.cookie("password", "123456", { httpOnly: true, maxAge: 60000 });
    res.json({ "msg": "Cookie set successfully" })
})

app.get("/logincredentials", (req, res) => {
    const a = req.cookies.username;
    const b = req.cookies.password;
    if (a && b) {
        res.json("cookie values is " + a + " " + b);
    }
    else {
        res.json("no cookies set");
    }
})

app.get("/logoutapp", (req, res) => {
    res.clearCookie("username");
    res.clearCookie("password");
    res.json({ "msg": "cookie is cleared" });
})

app.post("/login1", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "welcome") {
        res.cookie("user", JSON.stringify({ username: username, role: "studentuser" }),
            { httpOnly: true, maxAge: 60000 }
        );
    }
    res.json({ msg: "login successful" });
});

app.get("/about1", (req, res) => {
    const user = req.cookies.user;
    res.json({ 
        user: JSON.parse(user).username, 
        role: JSON.parse(user).role 
    });
})

app.get("/delete1", (req, res) => {
    res.clearCookie("user");
    res.json({ msg: "cookie is cleared" });
})