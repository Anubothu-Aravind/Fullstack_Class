function stu<T>(sno:T,sname:string){
    console.log(sno);
    console.log(sname);
}
stu<number>(101,"Raju");
stu<string>("S102","Sandhya");

//function with different generic types
function stu2<T,U> (eno:T,ename:U){
    console.log(eno);
    console.log(ename);
}
stu2<number,string>(101,"Raju");
stu2<string,string>("S102","Sandhya");

// write a program to read employee info eno,enmae,esal,isHaikeThere
// create a generic function with 4 generic types
function emp<T,U,V,W> (eno:T,ename:U,esal:V,isHaikeThere:W){
    console.log(eno);
    console.log(ename);
    console.log(esal);
    console.log(isHaikeThere);
}
emp<number,string,number,boolean>(101,"Aravind",1000,true);
emp<string,string,string,string>("S102","Sandhya","1000","true");

//generic arrary
let dept:Array<string> = ["HR","IT","CSE","ECE","EEE"];
console.log(dept);
for(let i of dept){
    console.log(i);
}

// generic classes
class Employee<T>{
    eno:T;
    // eno:number = 0;
    constructor(eno:T){
     this.eno = eno;   
    }
    // set(eno:T){
    //     this.eno = eno;
    // }
    display():void{
        console.log("eno:"+this.eno);
    }
}
let e = new Employee<number>(101);
e.display();
// let e = new Employee();
// e.set(102);
// e.display();
let e1 = new Employee<string>("S102");
e1.display();
let e2 = new Employee<boolean>(true);
e2.display();


class Employee1<T>{
    eno:T;
    ename:string;
    
    constructor(eno:T,ename:string){
        this.eno = eno;
        this.ename = ename;
    }
    display():void{
        console.log("eno:"+this.eno);
        console.log("ename:"+this.ename);
    }
}
let e3=new Employee1<number>(101,"Aravind");
let e4=new Employee1<string>("S102","Sandhya");
e3.display();
e4.display();

class Employee2<T,U>{
    eno:T;
    ename:U;
    
    constructor(eno:T,ename:U){
        this.eno = eno;
        this.ename = ename;
    }
    display():void{
        console.log("eno:"+this.eno);
        console.log("ename:"+this.ename);
    }
}
let e5=new Employee2<number,string>(101,"Aravind");
let e6=new Employee2<string,string>("S102","Sandhya");
e5.display();
e6.display();


//generic interface
interface Book<T>{
    bno:T;
    bname:string;
}
let book1:Book<number> = {
    bno:101,
    bname:"Aravind",   
}
console.log(book1.bname);
console.log(book1.bno);

interface Book1<T,U>{
    bno:T;
    bname:U;
}
let book2:Book1<number,string> = {
    bno:101,
    bname:"Aravind",   
}
console.log(book2.bname);
console.log(book2.bno);

interface Product<U,V>{
    pno:U;
    pname:V;
    set(pno:U,pname:V):void;
    display():void;
}
let p:Product<number,string> = {
    pno:101,
    pname:"Aravind",
    set(pno:number,pname:string):void{
        this.pno = pno;
        this.pname = pname;
    },
    display():void{
        console.log("pno:"+this.pno);
        console.log("pname:"+this.pname);
    }
}
p.set(102,"Phone");
p.display();


// create an order interface with variables ono(generic),oname(generic)
// oprice(number),assign values and display the data

interface Order<T,U,V>{
    ono:T;
    oname:U;
    oprice:number;
    getOrderDetails():V;
}
let o:Order<number,string,string> = {
    ono : 101,
    oname : "Aravind",
    oprice : 1000,
    getOrderDetails():string{
        return "ono:"+this.ono+" oname:"+this.oname+" oprice:"+this.oprice;
    }
}
let op = o.getOrderDetails();
console.log(op);
// advanced types
// union types
let ename:string | number;
ename = "Aravind";
ename = 101;

// nullable types
let ename1:string | null;
ename1 = "Aravind";
ename1 = null;

// intersection types
type A = {eno:number}
type B = {ename:string}
type C = A & B 
let d:C = {
    eno:101,
    ename:"Aravind"
}
console.log(d);

// iteral types
let job: "success" | "Failure";
job = "success";
console.log(job);
// job = "notKnown" //error

