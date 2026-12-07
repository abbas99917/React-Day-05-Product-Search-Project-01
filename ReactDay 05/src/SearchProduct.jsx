import { useState } from "react";
import chair from "./assets/chair.jfif"
import key from "./assets/key.jfif"
import laptop from "./assets/laptop.jfif"
import mouse from "./assets/mouse.jfif"
import phone from "./assets/phone.jfif"
import deco from "./assets/deco.jfif"
import fashon from "./assets/fashon.jfif"
import football from "./assets/football.jfif"
import skin from "./assets/skin.jfif"
import bag from "./assets/bag.jfif"
import bat from "./assets/bat.jfif"

function SearchProduct(){
    const [search,setSearch] = useState("")

    return(
     <>
       <nav className="bg-white sticky top-0 p-4 text-center ">
         <input className=" input" value={search} type="search" placeholder="Search" onChange={(e) =>setSearch(e.target.value)}/>
       </nav>
        <ProductArr search={search} />
     </>
    )
}


function ProductArr({search}){
    const products = [
    { id: 1, price: 4325, name: "Laptop", image: laptop, category: "Electronics"  },
    { id: 2, price: 1325, name: "Keyboard", image: key, category: "Electronics" },
    { id: 3, price: 2325, name: "Mouse", image:  mouse, category: "Electronics" },
    { id: 4, price: 5325, name: "Mobile", image:  phone, category: "Electronics"},
    { id: 5, price: 8325, name: "Chair", image:  chair, category: "Home" },
    { id: 6, price: 8325, name: "wall shelves", image:  deco, category: "Decoration" },
    { id: 7, price: 8325, name: "Clothes", image:  fashon, category: "Fashion" },
    { id: 8, price: 18325, name: "Football", image:  football, category: "Sports" },
    { id: 9, price: 325, name: "Bat", image:  bat, category: "Sports" },
    { id: 10, price: 5325, name: "Skin Care", image:  skin, category: "Beauty" },
    { id: 11, price: 2325, name: "Bag", image:  bag, category: "Accessoreis" }
];

const [category, setCategory] = useState("All");

let filterProduct = products.filter((item)=>{
    return item.name.toLowerCase().includes(search.toLowerCase()) && (category === "All" || item.category === category);
})



return (
    <div className="bg-gray-100 p-5 min-h-screen">
           <div className="flex gap-4 justify-center mb-5 flex-wrap">
            <button onClick={() => setCategory("All")}>All</button>
            <button onClick={() => setCategory("Electronics")} >Electronics</button>
            <button onClick={() => setCategory("Decoration")}>Decoration</button>
            <button onClick={() => setCategory("Fashion")} >Fashion</button>
            <button onClick={() => setCategory("Sports")} >Sports</button>
            <button onClick={() => setCategory("Beauty")}>Beauty</button>
            <button onClick={() => setCategory("Accessoreis")} >Accessoreis</button>
        </div>

        {filterProduct.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">

                {filterProduct.map((item) => (
                    <div key={item.id}className="bg-white card text-black p-3 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                        
                        <img className="w-full h-40 object-contain" src={item.image} alt={item.name}/>
                        <h1 className="font-semibold text-lg mt-2">{item.name}</h1>
                        <p className="text-gray-600 mb-3">Rs: {item.price}</p>
                        <p className="bg-blue-500 text-black-700 p-1 w-25 mb-2 rounded-sm">{item.category}</p>
                        <button >Buy Now</button>

                    </div>
                ))}

            </div>
        ) : (
            <p className="text-center text-xl font-semibold text-red-600 mt-10">
                No Products Found!
            </p>
        )}

    </div>
);
}
export default SearchProduct;