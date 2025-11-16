import "./home.css";
import Header from "../../components/header/Header";
import Sidebar from "../../components/sidebar/Sidebar";
import Posts from "../../components/posts/Posts";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "../../components/interceptor/interceptor";
import TopBar from "../../components/topbar/TopBar";


function Home() {
    const [Post, setPost] = useState([]);
    const { search } = useLocation();


    useEffect(() => {
        const postFetch = async () => {
            
            const res = await api.get("/posts" + search);
            
            setPost(res.data);
        }
        postFetch();
    }, [search])


    return (<>
        <TopBar />
        <Header />
        <div className="home">
            <Posts posts={Post} />
            <Sidebar />
        </div>


    </>

    );
}

export default Home;