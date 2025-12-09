import React from 'react';
import './Navbar.css';
import {Link} from 'react-router-dom';

function Navbar(){
    return(
        <>
        {/* <h1>Hello I am from Navbar</h1> */}
        <center><nav className='navbar'>
          <Link to="home">Home</Link>
          <Link to="aboutus">About Us</Link>
          <Link to="services">Services</Link>
          <Link to="contactus">Contact Us</Link>
          <Link to="Products">Products</Link>
          <Link to="Users">Users</Link>
        </nav>
        </center>
        </>
    )
}

export default Navbar;