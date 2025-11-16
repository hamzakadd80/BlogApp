import { NavLink } from "react-router-dom";
import "./register.css";
import {useState} from "react";
import axios from "axios"

function Register() {
    const [username,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPass] = useState("");
    const [error,setError] = useState(false);


    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError(false)
        try{
            const res = await axios.post("/api/auth/register",{
            username,
            email,
            password,
        })
        res.data && window.location.replace("/login");
        

        }catch(err){
            setError(true)
        }
        
    }

    return (
        <div className="register">
            <span className="registerTitle" >Register</span>
            <form  className="registerForm" onSubmit={handleSubmit}>
                <label >Username</label>
                <input type="text" placeholder="Enter your username..." onChange={e=>setName(e.target.value)}></input>
                <label >Email</label>
                <input type="email" placeholder="Enter your email..." onChange={e=>setEmail(e.target.value)}></input>
                <label >Password</label>
                <input type="password" placeholder="password" onChange={e=>setPass(e.target.value)} ></input>
                <button className="registerButton">Register</button>
                <button className="loginRegister" type="submit">
                    <NavLink className="link" to="/login">Login</NavLink>
                </button>
                {error && <span style={{color:"red", marginTop:"10px" }}>Something went wrong!</span>}
                
            </form>
            
        </div>
    );
}

export default Register;