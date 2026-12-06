
    import chair from "./assets/chair.jfif"
    import key from "./assets/key.jfif"
    import laptop from "./assets/laptop.jfif"
    import mouse from "./assets/mouse.jfif"
    import phone from "./assets/phone.jfif"
   

    function RenderProducts(){
   const products = [
    { id: 1, name: "Laptop", price: 80000, image: laptop },
    { id: 2, name: "Mobile", price: 50000 , image: phone },
    { id: 3, name: "Keyboard", price: 3000, image: key },
    { id: 4, name: "Mouse", price: 2000, image: mouse },
    { id: 5, name: "Chair", price: 12000, image: chair }
    ]

    return(
        <Componenet products={products}/>
    )
    }

    function Componenet({products}){

        return(
            <>
      <div className="w-full min-h-screen p-6 bg-gray-100">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {products.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-md p-3">
                <img
                    className="w-full h-48 object-contain"
                    src={item.image}
                    alt={item.name}
                />
                <h1>{item.name}</h1>
                <p>Rs: {item.price}</p>
            </div>
        ))}
    </div>
</div>
            </>
        )
    }

export default RenderProducts;