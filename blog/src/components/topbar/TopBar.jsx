import "./topbar.css";
import {NavLink} from "react-router-dom";
import {useEffect,useState} from "react";
import api from "../../components/interceptor/interceptor";

import Clique from "../clique/Clique";
import Assurtion from "../assurer/Assurtion";

function TopBar() {
    
    const [id,setUserId] =useState(null);
    const [image,setImage] =useState(null);
    const [open,setOpen] =useState(false);
    const [sur,setSur] =useState(false)

    useEffect(()=>{
        const userFetch=async ()=>{
            
            const res= await api.get("/user/userid")
            
            setUserId(res.data.user._id);
            setImage(res.data.image_url)
        }
        userFetch();
        
        
    },[])

    const handleLogout = async(e)=>{
            e.preventDefault();
            try{
                await api.post("/auth/logout");
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                
                window.location.replace("/login");
            }catch(err){
                console.log(err);
            }
        }
    
    return (
        <div className="topbar">
            <div className="topLeft">
                <NavLink to="https://www.facebook.com/kdr.hamza.3">
                    <i className="topIcon fa-brands fa-facebook"></i>
                </NavLink>
                <i className="topIcon fa-solid fa-x"></i>
                <i className="topIcon fa-brands fa-instagram"></i>
                <i className="topIcon fa-brands fa-whatsapp"></i>
            </div>
            <div className="topCenter">
                <ul className="topList">
                    <li className="topListIcon">
                        <NavLink className="link" to="/">HOME</NavLink>
                    </li>
                    <li className="topListIcon">
                        <NavLink className="link" to="/about">ABOUT</NavLink>
                    </li>
                    <li className="topListIcon">
                        <NavLink className="link" to="/contact">CONTACT</NavLink>
                    </li>
                    <li className="topListIcon" >
                        <NavLink className="link" to="/write">WRITE</NavLink>
                    </li>
                    <li className="topListIcon">
                        {/* <span className="link" onClick={handleLogout}>LOUGOUT</span> */}
                        <span onClick={()=>setSur(true)}>LOUGOUT</span>
                    </li>
                </ul>
            </div>
            <Assurtion  txt="vous voulez vraiment sortir?" sur={sur} setSur={setSur} handleLogout={handleLogout}/>
            <div className="topRight">
                <img src={image||"https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"}
                 alt="" className="topImage" onClick={()=>setOpen(true)}/>
                {/* <NavLink to={`/settings/${id}`}>
                    <img src={image||"https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"} alt="imageblog" className="topImage" />
                </NavLink> */}
                <i className="topSearch fa-solid fa-magnifying-glass"></i>
            </div>
            <Clique open={open} setOpen={setOpen} />
        </div>
    );
}

export default TopBar;