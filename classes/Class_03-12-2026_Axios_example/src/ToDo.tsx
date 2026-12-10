import axios from "axios"
import { useState } from "react";
interface ToDoData{
    userId:number;
    id:number;
    title:string;
    completed:boolean;
}
function ToDo() {
    const [data,setData] = useState<ToDoData[]>([]);
    async function getData(){
        await axios.get("https://jsonplaceholder.typicode.com/todos")
        .then((response)=>{
            setData(response.data);
        })
        .catch(()=>{
            console.log("error")    
        })
    }
  return (
    <div>
        <h1>ToDo Endpoint</h1>
        <button onClick={getData}>Submit the request</button>
        {
            data.map((item)=>(
                <div key={item.id}>
                    {item.id} - {item.title} - {item.completed ? "Done":"Pending"}
                </div>
            ))
        }
    </div>
  )
}

export default ToDo