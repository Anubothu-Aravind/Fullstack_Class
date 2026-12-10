"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function stu(sno, sname) {
    console.log(sno);
    console.log(sname);
}
stu(101, "Raju");
stu("S102", "Sandhya");
//function with different generic types
function stu2(eno, ename) {
    console.log(eno);
    console.log(ename);
}
stu2(101, "Raju");
stu2("S102", "Sandhya");
// write a program to read employee info eno,enmae,esal,isHaikeThere
// create a generic function with 4 generic types
function emp(eno, ename, esal, isHaikeThere) {
    console.log(eno);
    console.log(ename);
    console.log(esal);
    console.log(isHaikeThere);
}
emp(101, "Aravind", 1000, true);
emp("S102", "Sandhya", "1000", "true");
//generic arrary
let dept = ["HR", "IT", "CSE", "ECE", "EEE"];
console.log(dept);
for (let i of dept) {
    console.log(i);
}
// generic classes
class Employee {
    eno;
    // eno:number = 0;
    constructor(eno) {
        this.eno = eno;
    }
    // set(eno:T){
    //     this.eno = eno;
    // }
    display() {
        console.log("eno:" + this.eno);
    }
}
let e = new Employee(101);
e.display();
// let e = new Employee();
// e.set(102);
// e.display();
let e1 = new Employee("S102");
e1.display();
let e2 = new Employee(true);
e2.display();
class Employee1 {
    eno;
    ename;
    constructor(eno, ename) {
        this.eno = eno;
        this.ename = ename;
    }
    display() {
        console.log("eno:" + this.eno);
        console.log("ename:" + this.ename);
    }
}
let e3 = new Employee1(101, "Aravind");
let e4 = new Employee1("S102", "Sandhya");
e3.display();
e4.display();
class Employee2 {
    eno;
    ename;
    constructor(eno, ename) {
        this.eno = eno;
        this.ename = ename;
    }
    display() {
        console.log("eno:" + this.eno);
        console.log("ename:" + this.ename);
    }
}
let e5 = new Employee2(101, "Aravind");
let e6 = new Employee2("S102", "Sandhya");
e5.display();
e6.display();
let book1 = {
    bno: 101,
    bname: "Aravind",
};
console.log(book1.bname);
console.log(book1.bno);
let book2 = {
    bno: 101,
    bname: "Aravind",
};
console.log(book2.bname);
console.log(book2.bno);
let p = {
    pno: 101,
    pname: "Aravind",
    set(pno, pname) {
        this.pno = pno;
        this.pname = pname;
    },
    display() {
        console.log("pno:" + this.pno);
        console.log("pname:" + this.pname);
    }
};
p.set(102, "Phone");
p.display();
let o = {
    ono: 101,
    oname: "Aravind",
    oprice: "1000",
    getOrderDetails() {
        return "ono:" + this.ono + " oname:" + this.oname + " oprice:" + this.oprice;
    }
};
let op = o.getOrderDetails();
console.log(op);
