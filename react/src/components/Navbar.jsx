import React from "react";

const Navbar = ({state,setState}) => {
  
  return (
    <div>
  <div className='main-card'>

    <div>
        <img className='img-style' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs-fpOk3t9twxz1z6roJPJ_Y0GCjQMXXLOQdiUjeRVrw&s" alt="img" />
        
    </div>
    <div className='nav-info'>
       <ul>
        <li>Location</li>
        <li>cold icecream</li>
        <li>hot icecream</li>
        <li><button className='login-style'onClick={()=>{setState(!state)}}>{state?"Login":"Logout"}</button></li>
       </ul>
    </div>

  </div>
  </div>
  )
}

export default Navbar