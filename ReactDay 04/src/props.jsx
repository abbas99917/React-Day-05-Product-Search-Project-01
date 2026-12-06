// //  props with distructuring

// function Parent(){
//     return(
//         <Child name="Abbas" course="Design" city="Peshawar"/>
//     )
// }

// function Child({name,course,city}){
//     return(
//         <>
//       <h1>{name}</h1>
//       <p>{course}</p>
//       <p>{city}</p>
//         </>
//     )
// }
// export default Parent;

// defaults props

function ParentDefault(){
    return(
        <ChildDefault  course="Design"/>
    )

}


function ChildDefault({name="guest",course="web",city="peshawar"}){
    return(
        <>
        <h1>Hello {name}</h1>
        <p>{course}</p>
        <p>{city}</p>
        </>
    )
}

export default  ParentDefault;