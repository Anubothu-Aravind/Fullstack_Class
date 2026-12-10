
import React, { useState } from 'react'

function FormSubmit() {
    // declare 2 variables sno, sname
    const [sno, setSno] = useState<number>();
    const [sname, setSname] = useState<string>("");

    // declare boolean variable result
    const [result, setResult] = useState<boolean>(false);

    // write a function get
    const get = () => {
        if (sno !== undefined && sname.trim() !== "") {
            setResult(true);
        } else {
            alert("Please enter both SNo and SName");
            setResult(false);
        }
    };

    return (
        <div>
            <form>
                <div>
                    SNo
                    <input
                        type="number"
                        value={sno ?? ""}
                        onChange={(e) => setSno(Number(e.target.value))}
                    />
                </div>

                <div>
                    SName
                    <input
                        type="text"
                        value={sname}
                        onChange={(e) => setSname(e.target.value)}
                    />
                </div>

                <button type="button" onClick={get}>
                    Submit
                </button>

                {
                    result && <p>{sno} {sname}</p>
                }
            </form>
        </div>
    )
}

export default FormSubmit
