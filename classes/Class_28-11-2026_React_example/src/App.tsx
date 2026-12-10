import Book from "./Book";
import Employee from "./Employee";
import EventExamples from "./EventExamples";
import Order from "./Order";
import Product from "./Product";
import Student from "./student";
import FormSubmit from "./FormSubmit";
import ListRender from "./ListRender";
function App() {
const sno:number = 101;
const name:string = "aravind";
  

  return (
    <>
      <b>Welcome to react</b>
      
      <b>my name is aravind</b>
      <p> my s.no is {sno}</p>
      <p> my name is {name}</p>

      <Employee msg="data is sent from app to employee" eno={10}/>
      {/* <Employee></Employee> */}
      {/* <Book/> */}
      <Book bno={1} bname={"Reactjs"} bprice={450}/>
      <Product pno={101} pname={"Macbook"}/>
      <Order/>
      <Student/>
      <EventExamples/>
      <FormSubmit/>
      <ListRender/>
    </>
  )
}

export default App
