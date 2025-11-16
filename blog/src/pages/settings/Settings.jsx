import "./settings.css";
import Sidebar from "../../components/sidebar/Sidebar";
import { useState, useEffect } from "react"
import api from "../../components/interceptor/interceptor";
import { useLocation } from "react-router-dom"
import TopBar from "../../components/topbar/TopBar";

function Settings() {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);
    const [id, setUserid] = useState(null);
    const [file, setFile] = useState(null);
    const [image, setImage] = useState(null);
    const [error, setError] = useState(null);
    const data = new FormData();



    const handleProfile = async (e) => {
        e.preventDefault();


        try {
            
            
            data.append("id", id);
            data.append("username", username);
            data.append("email", email);
            data.append("password", password);
            if (file) {
                data.append("image", file)
            }
            const res = await api.put(`/user/update/${id}`,
                data
            )
            console.log(res)
            res.data && window.location.replace("/login");
        } catch (err) {
            setError(err)
        }
    }

    useEffect(() => {
        const userFetch = async () => {
            try {
                
                const res = await api.get("/user/userid")

                setUser(res.data.user)
                setUserid(res.data.user._id)
                setImage(res.data.image_url)
            } catch (err) {
                setError(err)
            }

        }
        userFetch();
    }, [])

    if (error) return <p>Erreur: {String(error)}</p>;
    if (!data) return <p>Chargement…</p>;

    return (<>
        <TopBar />
        <div className="settings">
            <div className="settingsWrapper">
                <div className="settingsTitle">
                    <span className="settingTitleUpdate">Update Your Account</span>
                    <span className="settingTitleDelete">Delete Account</span>
                </div>
                <form className="settingsForm" onSubmit={handleProfile}>
                    <label>Profile Picture</label>
                    <div className="settingsPP">
                        
                            <img src={file?URL.createObjectURL(file) :image|| "https://images.pexels.com/photos/6685428/pexels-photo-6685428.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"}
                                alt="image" className="writeImg" />
                        
                        <label htmlFor="fileInput">
                            <i className="settingsPPIcon fa-solid fa-user"></i>
                        </label>
                        <input type="file" id="fileInput"
                            style={{ display: "none" }} className="settingsPPInput" onChange={e => setFile(e.target.files[0])} />
                    </div>
                    <label>Username</label>
                    <input type="text" placeholder="Your Name" name="name" onChange={e => setUsername(e.target.value)}></input>
                    <label>Email</label>
                    <input type="email" placeholder="safak@gmail.com" name="email" onChange={e => setEmail(e.target.value)}></input>
                    <label>Password</label>
                    <input type="password" name="password" onChange={e => setPassword(e.target.value)}></input>
                    <button className="settingPPbutton" >
                        Update
                    </button>
                </form>
            </div>
            <Sidebar />
        </div>


    </>
    );
}

export default Settings;