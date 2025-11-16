import "./write.css";
import api from "../../components/interceptor/interceptor";
import {useState }from "react";
import TopBar from "../../components/topbar/TopBar";

function Write() {
    
    const [title,setTitle] =useState("");
    const [desc,setTxt] =useState("");
    const [file,setFile]= useState(null);




    const handlePost = async (e) =>{
        e.preventDefault();
        
        
        try{
            const data = new FormData();
            data.append("title",title);
            data.append("desc",desc);
            if(file){
                data.append("image",file);
            }
            const res = await api.post("/posts/newpost",
                data
            )
            console.log(res);
            res.data && window.location.replace("/posts/"+res.data._id);
        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className="write">
            <TopBar />
            {file ?
            <img src={URL.createObjectURL(file)||"https://images.pexels.com/photos/6685428/pexels-photo-6685428.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"}
                 alt="image" className="writeImg" />
                 :<img src="https://images.pexels.com/photos/6685428/pexels-photo-6685428.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
                 alt="image" className="writeImg" />
            }
            <form className="writeForm" onSubmit={handlePost}>
                <div className="writeFormGroup">
                    <label htmlFor="fileinput" >
                        <i className="writeIconAdd fa-solid fa-plus"></i>
                    </label>
                    <input id="fileinput" type="file" style={{ display: "none" }} onChange={e=>setFile(e.target.files[0] || null)}></input>
                    <input type="text" className="writeInput"
                        placeholder="Title" autoFocus={true} onChange={e=>setTitle(e.target.value)}/>
                </div>
                <div className="writeFormGroup">
                    <textarea type="text" placeholder="Tell your story..." autoFocus={true}
                     className="writeInput writeText" onChange={e=>setTxt(e.target.value)}></textarea>
                </div>
                <button className="writeSubmit" type="submit">Publish</button>

            </form>
        </div>
    );
}

export default Write;