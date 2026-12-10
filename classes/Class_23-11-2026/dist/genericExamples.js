"use strict";
//write a generic function to display some message/value 
Object.defineProperty(exports, "__esModule", { value: true });
function disp(a) {
    console.log("the value is :" + a);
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
function addGeneric(a, b) {
    console.log("the sum is :" + a + b);
}
addGeneric(10, 20);
// addGeneric<number>(10,20); 
addGeneric("hello", "world");
