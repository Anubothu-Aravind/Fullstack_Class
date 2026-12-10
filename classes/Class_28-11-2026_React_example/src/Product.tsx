interface ProductProps{
    pno:number,
    pname:string;
    
}
function Product(props:ProductProps) {
  return (
    <div>
        <h1>Product Details</h1>
        <p>Product Number: {props.pno}</p>
        <p>Product Name: {props.pname}</p>
    </div>
  )
}

export default Product