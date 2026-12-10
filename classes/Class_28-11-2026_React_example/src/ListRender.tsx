import React from 'react'
function ListRender() {
let marks:number[] = [10,20,30,40,50];
interface Student{
    id:number,
    name:string,
    branch:string,
}
const students:Student[] = [
{
    id:1,
    name:"Ravi",
    branch:"CSE"
},
{
    id:2,
    name:"Kiran",
    branch:"ECE"
},
{
    id:3,
    name:"Lohith",
    branch:"EEE"
},
{
    id:4,
    name:"Anirudh",
    branch:"CSE"
}
    
];
return (
    <div>
        {students.map((s,index)=>(<div key={index}>{s.id} {s.name} {s.branch}</div>))}
    </div>
  )
}

export default ListRender


// const students:string[] = [
//     "Ravi",
//     "Teja",
//     "Kiran",
//     "Lohith",
//     "Anirudh"
// ];

// students.map((student,index)=>(<div key = {index}>{student}</div>))

interface Student{
    id:number,
    name:string,
    branch:string,
}


const students:Student[] = [
{
    id:1,
    name:"Ravi",
    branch:"CSE"
},
{
    id:2,
    name:"Kiran",
    branch:"ECE"
},
{
    id:3,
    name:"Lohith",
    branch:"EEE"
},
{
    id:4,
    name:"Anirudh",
    branch:"CSE"
}
    
];

students.map((s,index)=>{<div key={index}>{s.id} {s.name} {s.branch}</div>;})

students.map((s,index)=>(<div key = {s.id}>{s.id}{s.name}{s.branch}</div>))