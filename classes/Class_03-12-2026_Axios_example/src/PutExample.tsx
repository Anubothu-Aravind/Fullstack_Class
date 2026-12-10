import axios from "axios"
import { useState } from "react"

function PutExample() {
    const [sno, setSno] = useState<number>(0);
    const [sname, setSname] = useState<string>('');

    function update() {
        const student = {name: sname }

        axios.put('https://jsonplaceholder.typicode.com/users/' + 10, student)
        .then((response) => {
            console.log(response.data)
            alert("Data Updated Successfully")
        })
        .catch((error) => {
            console.log(error);
        })
    }

    return (
        <div>
            <h1>Put Example</h1>

            Enter Sname: <input type="text" onChange={(e) => { setSname(e.target.value) }} /><br />

            <button onClick={update}>Put</button>
        </div>
    )
}

export default PutExample