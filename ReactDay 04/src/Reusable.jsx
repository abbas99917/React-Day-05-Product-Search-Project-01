// function ParentComponent(){
//     return(
//         <>
//         <ChildComponent name="laptop" price={8000} />
//         <ChildComponent name="mobile" price={5000} />
//         <ChildComponent name="keyboard" price={3000} />
//         </>
//     )
// }

// function ChildComponent({name,price}){
//     return(
//         <>
//     <div className="flex gap-4 justify-between w-full items-center">
//         <div className="bg-gray-400 w-80  text-white">
//          <p>{name}</p>
//         <p>{price}</p>
//        </div>

//     </div>
//         </>
//     )
// }
// export default ParentComponent;

// Next challenge: Reusable Components + Array + map()

function Products(){
    const products = [
    { id: 1, name: "Laptop", price: 80000,
        image: ""
     },
    { id: 2, name: "Mobile", price: 50000 ,
        image: ""
    },
    { id: 3, name: "Keyboard", price: 3000,
        image: ""
     }
    ]
    return(
        <RenderPro products={products} />
    )
}

function RenderPro({products}){
    return(
     <>
        {products.map((pro)=>{
            return(
                <>
             <div key={pro.id} className="flex flex-col bg-blue-950 w-80  text-white">

                      <p>{pro.name}</p>
                      <p>Rs: {pro.price}</p>
              
             </div>
                </>
            )
        })}
     </>
    )
}
export default Products;