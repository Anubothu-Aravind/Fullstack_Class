import axios from "axios"
import { useState } from "react"
function PostExample() {
    const [sno,setSno] = useState<number>(0);
    const [sname,setSname] = useState<string>('');
    const [result,setResult] = useState<any>(null);
    function insert(){
        const student = {id: sno, name : sname}
        axios.post('https://jsonplaceholder.typicode.com/posts',student)
        .then((response)=>{
            console.log(response.data)
            setResult(response.data)
            alert("Data added Successfully")
        })
        .catch((error)=>{
            console.log(error);
        })
    }
  return (
    <div>
        <h1>Post example</h1>
        Enter Sno: <input type="text" onChange={(e)=>{setSno(Number(e.target.value))}}/><br/>
        Enter Sname: <input type="text" onChange={(e)=>{setSname(e.target.value)}} /><br/>
        <button onClick={insert}>Post</button>
        <br />the data is
        {result && (<div> {result.id} {result.name} </div>)}
    </div>
  )
}

export default PostExample