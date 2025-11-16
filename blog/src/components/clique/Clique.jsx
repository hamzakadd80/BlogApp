import "./clique.css";
import {useState,useEffect} from "react";
import {NavLink} from "react-router-dom"
import api from "../../components/interceptor/interceptor";


function Clique({open,setOpen}) {
    const [image,setImage] =useState(null);
    const [id,setUserId] = useState(null);
    useEffect(()=>{
            const userFetch=async ()=>{
                
                const res= await api.get("/user/userid")
                
                setUserId(res.data.user._id);
                setImage(res.data.image_url)
            }
            userFetch();
            
            
        },[])
    
    return (<>
        {open && <div className="overlay" onClick={()=>setOpen(false)}></div>}
        <div className={`container ${open?"open":""}`} >
            <NavLink to={`/settings/${id}`}>
                <img src={image||"https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"}
             alt="" className="profileImg" />
            </NavLink>
            
            <div className="user">
                <span className="name">hamza</span>
                <span className="email">kdrhamza@gmail.com</span>
            </div>
            
        </div>
        </>
    );
    
}

export default Clique;