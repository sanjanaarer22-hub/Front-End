import React from 'react'

const Footer = () => {
  return (
   <div>
    <div className='footer-card'>
        <div>
            <img className='icecreamlogo' src="https://th.bing.com/th/id/OIP.iK3Q_9mD_ykYNrQVzfvh6wHaHa?w=171&h=180&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3" alt="img" />
        </div>
        <div>
            <ul style={{listStyle:"none"}}>
                <li><h3>About Zomato</h3></li>
                <li>Who We Are</li>
                <li>Blog</li>
                <li>Work With Us</li>
                <li>Investor Relations</li>
                
            </ul>
        </div>
        <div>
            <ul style={{listStyle:"none"}}>
                <li><h3>legal</h3></li>
                <li>Terms & Conditions</li>
                <li>Policy</li>
                <li>Partner with us</li>
              
                
            </ul>
            
        </div>
        <div>
              <ul style={{listStyle:"none"}}>
                <li><h3>Company</h3></li>
                <li>About us</li>
                <li>Carrer</li>
                <li>Team</li>
                <li>Contact us</li>
              
                
            </ul>

        </div>
    </div>
   </div>
  )
}

export default Footer