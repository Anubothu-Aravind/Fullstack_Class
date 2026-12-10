
import axios from "axios";
import { useState } from "react";

function DeleteExample() {
    const [sno, setSno] = useState<number>(0);

    function deleteData() {
        axios.delete('https://jsonplaceholder.typicode.com/users/' + sno)
        .then((response) => {
            console.log(response.data);
            alert("Data Deleted Successfully");
        })
        .catch((error) => {
            console.log(error);
        });
    }

    return (
        <div>
            <h1>Delete Example</h1>

            Enter Sno: <input
                type="number"
                onChange={(e) => { setSno(Number(e.target.value)) }}
            /><br />

            <button onClick={deleteData}>Delete</button>
        </div>
    );
}

export default DeleteExample;
