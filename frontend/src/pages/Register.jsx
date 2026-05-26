import { useState } from "react";

import axios from "axios";
function Register(){
    const [formData ,setFormData] =useState({
        name:"",
        email:"",
        password:""
    });

    const handlechange =(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value


        })
    }

    const hundleSubmit =async (e) =>{
        e.preventDefault();
        try{
              await axios.post("http://localhost:3000/register",
                formData

              )
              
              alert("registration successfully")
        }
        catch(err){
            console.log(err)
        }
    }
    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={hundleSubmit}>
                <input type="text"
                name="name"
                placeholder="enter your name"
                value={formData.name}
                onChange={handlechange}
                />
                <br /><br />
                <input type="email"
                 name="email"
                 placeholder="enter your email"
                 value={formData.email}
                 onChange={handlechange}
                 />
                 <input type="password"
                  name="password"
                   placeholder="enter your password to login"
                   value={formData.password}
                   onChange={handlechange}
                   />
                   <button type="submit">Register</button>
            </form>
        </div>
    )

}

export default Register;