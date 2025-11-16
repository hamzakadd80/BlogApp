import { NavLink } from "react-router-dom";
import {useState} from "react";
import axios from "axios";

import "./login.css";

function Login() {
    const [email,setEmail] = useState("");
    const [password,setPass] = useState("");
    const [error,setError] = useState(false);

    const handleLogin= async (e)=>{
        e.preventDefault();
        setError(false)
        try{
            
            const res = await axios.post("/api/auth/login",
                {
                    email,
                    password,

                }
            );
            
            localStorage.setItem("token",res.data.token);
            res.data && window.location.replace("/");

        }catch(err){
            setError(true)
        }
        
    }
    return (
        <div className="login">
            <span className="loginTitle">Login</span>
            <form  className="loginForm" onSubmit={handleLogin}>

                <label >Email</label>
                <input type="email" placeholder="Enter your email..." onChange={e=>setEmail(e.target.value)}></input>
                <label >Password</label>
                <input type="password" placeholder="password" onChange={e=>setPass(e.target.value)}></input>
                <button className="loginButton">Login</button>
                <button className="loginRegister">
                    <NavLink className="link" to="/register">Register</NavLink>
                </button>
                {error && <span style={{color:"red"}}>L'email ou password Incorect</span>}
                
            </form>
            
        </div>
    );
}

export default Login;