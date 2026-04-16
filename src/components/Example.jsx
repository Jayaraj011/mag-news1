import { useState } from "react";


export const Example = () => {
  const[value,setValue]=useState({name:"jay",email:"jay@gmail.com",mobile:8870791639})
  const change=(()=>{
    setValue({
      name:"eswari",
      email:"eswari@gmail.com",
      mobile:9003383080
    })
  })
  return (
    <div>
      <h1>Student Bio-Data</h1>
      <p>Name:{value.name}</p>
      <p>Email:{value.email}</p>
      <p>Mobile:{value.mobile}</p>
      <button onClick={change}>change</button>
    </div>
  )
}
export default Example;
