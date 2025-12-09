import React from 'react';
import {useForm} from 'react-hook-form';

function Studentform() {
   const{register,handleSubmit,formState:{errors}} = useForm();
   function handle(){
    console.log("Form submitted")
   }

  return (
    <>
   <div>
    <h1>Studentform</h1>
    <form onSubmit={handleSubmit(handle)}>
      <label>Name:</label>
      <input type= "text" {...register("studentname",{required:true})}/><br/>
      {errors.studentname && <p>This field is mandatory</p>}
      <label>Age:</label>
      <input type= "number" {...register("studentage",{required:true})}/><br/>
      {errors.studentage && <p>This field is mandatory</p>}
      <label>ID:</label>
      <input type="number" {...register("studentid",{required:true})}/><br/>
      {errors.studentID && <p>This field is mandatory</p>}
      <label>Class:</label>
      <input type="number"></input><br/>
      <label>Address:</label>
      <input type="text"></input><br/>
      <button>Submit</button>
    </form>
    </div>
    </>
  )
}

export default Studentform
