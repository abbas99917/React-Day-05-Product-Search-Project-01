function ObjectParent(){
    const students = {
        name: "Abbas",
        course: "Web Development",
        city: "Peshawar"
    }
    return(
        <ObjectChild students={students} />
    )
}
// destructuring
function ObjectChild({students: {name,course,city}}){

   return(
    <>
    <h1>{name}</h1>
    <p>{course}</p>
    <p>{city}</p>
    </>
   )
}
export default ObjectParent;