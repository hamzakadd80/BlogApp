import Sidebar from "../sidebar/Sidebar";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../components/interceptor/interceptor";
import { Link } from "react-router-dom";
import "./singlepost.css";
import Assurtion from "../assurer/Assurtion";
import TopBar from "../topbar/TopBar";

function Singlepost() {
    const location = useLocation();
    const path = location.pathname.split("/")[2];
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [sur, setSur] = useState(false);

    useEffect(() => {
        
        const getPost = async () => {
            try {
                const res = await api.get("/posts/" + path)
                setData(res.data);

            } catch (err) {
                setError(err);
            }

        }
        getPost();
    },
        [path])

    if (error) return <p>Erreur: {String(error)}</p>;
    if (!data) return <p>Chargement…</p>;

    const { post, image_url } = data; // post est maintenant défini

    const handleDelete =async ()=>{
        
        try{
            const res = await api.delete("/posts/delete/"+path );
            res.data && window.location.replace("/")
        }catch(err){
            setError(err)
        }
    }

    return (<>
           
    <div className="singlepost">
            <div className="singlePostWrapper">
                <img src={image_url}
                    alt="" className="singlePostImg" />
            </div>
            <h1 className="singlePostTitle">
                {post.title}
                <div className="singlePostEdit">
                    <i className="singlePostIcon fa-solid fa-pen-to-square">

                    </i>
                    
                    <i className="singlePostIcon fa-solid fa-trash" onClick={()=>setSur(true)}></i>
                </div>
            </h1>
            <Assurtion txt="Vous voulez vraiment supprimer ce post?" sur={sur} setSur={setSur} handleDelete={handleDelete} />
            <div className="singlePostInfo">
                <span className="singlePostAuthor">
                    Author:
                    <Link to={`/?username=${post.username}`} className="link">
                        <b>{post.username}</b>
                    </Link>
                </span>
                <span className="singlePostDate">{new Date(post.createdAt).toDateString()}</span>
            </div>
            <p className="singlePostDesc">
                {post.desc}
            </p>

        </div>


</>
    );
}

export default Singlepost;