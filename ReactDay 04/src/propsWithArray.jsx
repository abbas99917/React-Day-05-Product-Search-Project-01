function Parent(){
    const skills = ["HTML","CSS","JAVASCRIPT","REACT","TAILWINDCSS"]

    return(
        <Child skills={skills} />
    )
}

function Child({skills}){
    return(
        <>
        {skills.map((skill,index)=>{
           return(
             <p key={index}>{skill}</p>
           )
        })}
        </>
    )
}
export default Parent;