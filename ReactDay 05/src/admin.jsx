// function Admine(){
//     let isAdmine = true;

import { useState } from "react";

//     return(
//        <>
//         <div>
//             <h1>welcom</h1>
//             {isAdmine && <p>Admin Panel</p>}
//         </div>
//        </>
//     )
// }

// export default Admine

function React(){
    const [visible,setVisible] = useState(false)

    return(
     <div>
        {visible ? (
            <h1>React is amazing!</h1>
        ) :(
            <h1>Click to see Magic</h1>
        )}
        <button className="bg-blue-600 p-1 rounded-sm" onClick={()=> setVisible(!visible)}>Show message</button>
     </div>
    )
}
export default React