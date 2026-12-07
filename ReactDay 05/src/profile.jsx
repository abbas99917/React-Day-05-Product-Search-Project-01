import { useState } from "react";

function Profile(){
    const [profile,setProfile] = useState(false)

    return(
      <>
        <div className="bg-gray-400 w-70 h-70 flex flex-col  ">
            {profile ? (
           <>
            <div className="w-20 h-20 rounded-4xl bg-white "></div>
            <h1>Muhammad Abbas</h1>
           </>
            ) : (
            null
            )
            }
           
        </div>
            <button className="bg-blue-700 mt-2" onClick={() =>setProfile(!profile)}>show/hide</button>
      </>
    )
}
export default Profile