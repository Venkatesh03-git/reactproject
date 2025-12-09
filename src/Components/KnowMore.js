import React from 'react';
import data from './Data.js';
import {useParams,useNavigate} from 'react-router-dom'; 
import {Link} from 'react-router-dom';
import '../App.css';

function KnowMore() {
    const {id} = useParams();
    const navigate = useNavigate();
    function handle(){
        navigate("/users");
    } 
    const updateuser=data.find((item)=>item.id===parseInt(id))

    if(updateuser==null){
        return(
        <div><h1>User not found!!!</h1></div>
        )
    }

  return (
    <div>
      <h1>I am from Knowmore page!</h1>
      <div classname="more">
      <p><b>ID:</b>{updateuser.id}</p>
      <p><b>Name:</b>{updateuser.name}</p>
      <p><b>Username:</b>{updateuser.username}</p>
      <p><b>city:</b>{updateuser.address.city}</p>
      <p><b>street:</b>{updateuser.address.street}</p>
      <p><b>zipcode:</b>{updateuser.address.zipcode}</p>
      {/* <Link to="/users"><button>Go Back!</button></Link> */}
      <button onClick={handle}>Go Back!</button>
      </div>
    </div>
  )
}

export default KnowMore;
