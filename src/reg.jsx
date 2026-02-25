import { BrowserRouter, Route } from "react-router-dom"
import axios from "axios"

import { useState } from "react"


function reg()
{

  const[data,setdata]=useState(
  {
    username:"",
    email:"",
    password:""


  }
)



const changeName=(e)=>
{
  setdata({...data,[e.target.name]:e.target.value})

}







const submit=async ()=>
  {
    try
    {
      const res=await axios.post("http://localhost:8080/reg",data)
      alert(res.data)

    }
    catch(xyz)
    {
      alert(xyz.response.data)
 
    }

}





  return(
  <>
  <h1>I am App</h1>
  <input onChange={changeName} name="username" placeholder="Username"></input>
  <input onChange={changeName} name="email" placeholder="email"></input>
  <input onChange={changeName} name="password" placeholder="Password"></input>
  <button onClick={submit}>Register</button>

  </>
)

}
export default reg