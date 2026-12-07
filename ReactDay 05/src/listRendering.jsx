// function List(){
//     const courses = ["HTML","CSS","JAVASCRIPT","REACT"]
//     return(
//       <div>
//           {courses.map((item)=>{
//             return(
//                 <h1>{item}</h1>
//             )
//         })}
//       </div>
//     )
// }
// export default List;

// function Product(){
//     const Products = [
//   { id: 1, name: "laptop", price: 118 },
//   { id: 2, name: "keyboard", price: 2220 },
//   { id: 3, name: "mouse", price: 1119 }
// ];

// return(
//     <div>
//         {Products.map((item)=>{
//             return(
//                 <div key={item.id}>
//                     <h1>{item.name}</h1>
//                     <p>{item.price}</p>
//                 </div>
//             )
//         })}
//     </div>
// )
// }
// export default Product;

//
function ProductCard(){
          const products = [
    { id: 1, name: "Laptop", price: 118 },
    { id: 2, name: "Keyboard", price: 2220 },
    { id: 3, name: "Mouse", price: 1119 },
    { id: 4, name: "pin", price: 119 }
  ];

  return(
    <ChildCard  products={products}/>
  )
}

function ChildCard({ products }){
    return(
        <div className="flex gap-5 flex-col mt-5 ml-4">
            <h1>Resuable component</h1>
            {products.map((item)=>{
                return(
                    <Product key={item.id} name={item.name} price={item.price} />
                )
            })}
        </div>
    )
}

function Product({name,price}){
    return(
        <div className="bg-gray-700 w-50 text-white p-2 rounded-sm">
            <h1>{name}</h1>
            <p>{price}</p>

        </div>
    )
}

export default ProductCard