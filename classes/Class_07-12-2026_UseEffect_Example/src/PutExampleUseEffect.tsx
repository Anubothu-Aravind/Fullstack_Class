import React, { useState, useEffect } from 'react';
import axios from 'axios';
function PutExampleUseEffect() {
    const [sname, setSname] = useState<string>("");
    useEffect(() => {
        if (sname !== "") {
            const student = { name: sname };
            axios.put("https://jsonplaceholder.typicode.com/users/1", student)
                .then(response => {
                    console.log(response.data);
                    alert("Data Updated");
                })
                .catch(error => {
                    console.log(error);
                });
        }
    }, [sname]);
    return (
        <div>
            <h1>Update User</h1>
            Enter SName:
            <input
                type="text"
                value={sname}
                onChange={(e) => setSname(e.target.value)}
            />
        </div>
    );
}
export default PutExampleUseEffect;