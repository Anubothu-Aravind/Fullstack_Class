import axios from "axios";
import { useState } from "react"
interface UserData{
  id:number;
  name:string;
  email:string;
}
function User() 
{
  const [data,setData] = useState<UserData[]>([])
  function getUsers(){
    // it goes to placeholder to get api
    // store the retrived data in one state variable
    axios.get("https://jsonplaceholder.typicode.com/users")
         .then(response=>{setData(response.data)})
         .catch(error => console.log(error))
  }
  return (
    <div>
        <h1>User Details</h1>
        <button onClick={getUsers}>Submit to get Users</button>
        {
          // data.map((user) => (
          //   <div key={user.id}>
          //     <h2>{user.name}</h2>
          //     <h2>{user.email}</h2>
          //   </div>
          // ))
          data.map((user) => (
            <div key={user.id}>
              <h2>{user.id}</h2>
              <h2>{user.name}</h2>
              <h2>{user.email}</h2>
            </div>
          ))
        }
    </div>
  )
}

export default User