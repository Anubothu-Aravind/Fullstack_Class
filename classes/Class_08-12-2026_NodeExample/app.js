// console.log('Welcome to Node.js');

// console.log('Start'); 
// setTimeout(() => console.log('Task completed'), 1000); 
// console.log('End');

// const os = require('os'); 
// console.log(os.platform());

// const add = require('./add'); 
// console.log(add(10, 20));

// synchronous communication
// console.log("Task 1"); 
// console.log("Task 2"); 
// console.log("Task 3");

// asynchronous communication
// call-back function example
// function display(){
//     console.log("Task done");
// }
// setTimeout(display,2000);

//Promise example
// console.log("Promise - 1")
const p = new Promise((resolve,reject)=>{
    let marks = 98;
    if (marks > 80){
        resolve("Pass");
    }
    else{
        reject("Fail");
    }
});
p.
then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})
// .finally(()=>console.log("Promise completed"))

// create a promise which takes employee salary.if it is > 10000,print ok other wise no
// console.log("Promise - 2")
let emp =  new Promise((resolve,reject)=>{
    let empSal = 20000;
    if (empSal > 10000){
        resolve("ok");
    }
    else{
        reject("no");
    }
});
emp.
then((result)=>console.log(result))
.catch((error)=>console.log(error))
// .finally(()=>console.log("Promise completed"))

// async/await example

function get(){
    try{

    }
    catch(error){

    }
}