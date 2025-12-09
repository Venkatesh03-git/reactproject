import React from 'react';
import data from './Data.js';
import {Link} from 'react-router-dom';
import '../App.css';

function User() {
  return (
    <>
      <center><h3>I am from users page</h3></center>
      <div className='outerdiv'>
      {
        data.map((item)=>(
            <div className='innerdiv'>
            <p>ID:{item.id}</p>
            <p>username:{item.username}</p>
            <p>Name:{item.name}</p>
            <p>Email:{item.email}</p>
            <Link to={`/more/${item.id}`}><button type='button'>Know More!</button></Link>
            </div>
        )
      ) 
      }
    </div>
    </>
  )
}

export default User
