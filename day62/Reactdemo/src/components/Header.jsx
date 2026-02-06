import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className="main-parent">
        <h1>DOG IMAGE</h1>
        
          <div className="box1">
            
          <img className="image-style" src="https://th.bing.com/th/id/OIP.7w9plCJUsHiAXxpeVE3KxgHaE8?w=262&h=180&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3" alt="" />

        </div>
        
        <div>
          <p>login</p>
          <p>Account</p>
          <p>Wishlist</p>
        </div>
    </div>
  )
}

export default Header