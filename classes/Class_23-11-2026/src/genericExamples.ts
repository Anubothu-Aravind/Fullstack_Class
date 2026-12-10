//write a generic function to display some message/value 

function disp<T>(a:T):void{ 

    console.log("the value is :"+a); 

} 

disp("welcome"); //disp<string>(“welcome”); 
disp(true); // disp<boolean>(true);
disp(123); // disp<number>(123);
 
// create a generic function which take 2 values and concatenates them 
// normal function
// function add(a:number,b:number):void{
//     let sum:number=a+b;
//     console.log("the sum is :"+sum);
// } 
// add(10,20); 


// generic function
function addGeneric<T>(a:T,b:T):void{
    console.log("the sum is :"+a+b);
} 

addGeneric(10,20);  
// addGeneric<number>(10,20); 
addGeneric("hello","world"); 

interface Student<T>{
    sno:T,
    sname:string,
}
let s1:Student<number>={sno:112,sname:"aravind"};
let s2:Student<string>={sno:"113",sname:"Teja"};

console.log(s1);
console.log(s2);

//create an interface department which contains dno(genric),dname(string)
// create 2 objects and pass data : 105,cse and D108,csit
interface department<T>{
    dno:T,
    dname:string,
}

let d1:department<number>={dno:105,dname:"cse"};
let d2:department<string>={dno:"D108",dname:"csit"};

console.log(d1);
console.log(d2);

