import React,{ useState } from "react";
function student() {
    const [sno,setSno] = React.useState<number>(101);
    const [sname,setSname] = useState<string>("Ravi");
    const [sdept,setSdept] = useState<string>("CSE");
    // function get(){
    //     setSno(105);
    //     setSname("Aravind");
    // }
    // let get = () =>{
    //     setSno(105);
    //     setSname("Aravind");
    // }
  return (
    <div>
        {sno} - {sname}<br/>
        {/* <button onClick={get}>Submit</button> */}
        {/* <button onClick={get}>Submit</button> */}
        <button onClick={() =>{
            setSno(105);
            setSname("Aravind");
            } 
        }>Submit</button><br/>
        <input type="text" value={sdept} onChange={(e)=>{
            setSdept(e.target.value);
        }}></input><br/>
        {sdept}
    </div>
  )
}

export default student