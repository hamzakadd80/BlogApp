import "./sidebar.css";
import {useEffect,useState} from "react";
import api from "../../components/interceptor/interceptor";
import {Link} from "react-router-dom";

function Sidebar() {
    const [categorie, setCategorie] = useState([]);

    useEffect(()=>{
        const getCategorie =async ()=>{
    
            const res = await api.get("/categorie");
            setCategorie(res.data);
        }
        getCategorie();
    },[])
    return (
        <div className="sidebar">
            <div className="sidebarItems">
                <span className="sidebarTitle">ABOUT ME</span>
                <img src="https://tse4.mm.bing.net/th/id/OIP.SZ0hkYd7T01Rdd7znC332AHaFj?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"
                    alt="" className="sidebarImg" />
                <p>
                    Passionné par le développement web
                    et les nouvelles technologies,
                    j’aime créer des applications
                    modernes et intuitives.
                    Curieux et motivé, je suis toujours à la recherche
                    de nouveaux défis pour progresser et partager mes connaissances.
                </p>
            </div>
            <div className="sidebarItems">
                <span className="sidebarTitle">CATEGORIES</span>
                <ul className="sidebarList">
                    {categorie.map((c)=>(
                        <Link to={`/?catego=${c.name} `}  className="link" key={c._id}>
                            <li className="sidebarListItems" >{c.name}</li>
                        </Link>
                        
                    ))}
                </ul>
            </div>
            <div className="sidebarItems">
                <span className="sidebarTitle">FOLLOW US</span>
                <div className="sideSocial">
                    <i className="sidebarIcon fa-brands fa-facebook"></i>
                    <i className="sidebarIcon fa-solid fa-x"></i>
                    <i className="sidebarIcon fa-brands fa-instagram"></i>
                    <i className="sidebarIcon fa-brands fa-whatsapp"></i>
                </div>

            </div>

        </div>
    );
}

export default Sidebar;