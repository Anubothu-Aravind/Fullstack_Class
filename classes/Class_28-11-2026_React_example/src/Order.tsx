import { useState } from "react"

function Order() {
    const [ono,setOno] = useState(0);
    function Change(){
        setOno(500);
    }
  return (
    <div>
        <b>the order number is : {ono}</b>
        <button onClick={Change}>Change Order Number</button>
    </div>
  )
}

export default Order