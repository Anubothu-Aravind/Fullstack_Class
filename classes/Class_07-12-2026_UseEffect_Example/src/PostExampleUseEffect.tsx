import React, { useState, useEffect } from 'react'
import axios from 'axios';
function PostExampleUseEffect() {
    const [sno, setSno] = useState<number>(0);
    const [sname, setSname] = useState<string>("");
    const [submit, setSubmit] = useState<boolean>(false);
    useEffect(() => {
        if (submit) {
            const student = { id: sno, name: sname };
            axios.post("https://jsonplaceholder.typicode.com/posts", student)
                .then(response => {
                    console.log(response.data);
                    alert("Data inserted");
                })
                .catch(error => {
                    console.log(error);
                })
                .finally(() => {
                    setSubmit(false);
                });
        }

    }, [submit]);

    function insert() {
        setSubmit(true);
    }

    return (
        <div>
            <h1>Post Example</h1>

            Enter SNo:
            <input
                type="text"
                value={sno}
                onChange={(e) => setSno(Number(e.target.value))}
            />
            <br />

            Enter SName:
            <input
                type="text"
                value={sname}
                onChange={(e) => setSname(e.target.value)}
            />
            <br />

            <button onClick={insert}>Add</button>
        </div>
    )
}

export default PostExampleUseEffect;