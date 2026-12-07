function FilterPro(){
    const products = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Chair", category: "Furniture" },
    { id: 3, name: "Mobile", category: "Electronics" },
    { id: 4, name: "Table", category: "Furniture" }
];

let filterProducts = products.filter((item)=>{
    return item.category === "Furniture"
})
return(
<div>
        {filterProducts.map((item)=>{
    return(
        <div key={item.id}>
            <h1>{item.name}</h1>
            <h1>{item.category}</h1>
        </div>
    )
})}
</div>
)
}

export default FilterPro;
