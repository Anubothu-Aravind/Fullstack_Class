function Book(props:{bno:number,bname:string,bprice:number}) {
  return (
    <div>
        <h1>Book Details</h1>
        <p>Book number: {props.bno}</p>
        <p>Book name: {props.bname}</p>
        <p>Book price: {props.bprice}</p>
    </div>
  )
}

export default Book