import React from 'react'

const Body = ({icename,img}) => {
  return (
   <div>
    <div className='ice-card'>
        <div>
            <img className='ice-style' src={img}alt="img"/>
        </div>
        <div style={{paddingLeft:"20px"}}>
            <h3>{icename}</h3>
            <p>⭐4.6 DINING</p>
            <p>Ice Cream, Desserts</p>
            <p>jaynagar,bangalore</p>

            <button style={{backgroundColor:"green",border:"none",padding:"20px",borderRadius:"15px",fontSize:"40px"}}>View Details</button>
        </div>
    </div>
   </div>
  )
}

export default Body