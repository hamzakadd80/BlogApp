import "./assurtion.css";

function Assurtion({txt,sur,setSur,handleLogout,handleDelete}) {
    
    return (<>
    {sur && <div className="overlay" onClick={()=>setSur(false)}></div>}
    <div className={`sur ${sur?"open":""}`}>
            <span className="Text">{txt}</span>
            <div className="maButton">
                <button className="butt buttonGauche" onClick={()=>setSur(false)}>Cancel</button>
                <button className="butt buttonDroite" onClick={(e)=>{
                    if(handleLogout) handleLogout(e)
                    if(handleDelete)handleDelete(e)} }>Yes</button>
            </div>
            
        </div>
    </>
        
    );
}

export default Assurtion;