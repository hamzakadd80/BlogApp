import "./post.css";
import {Link} from "react-router-dom";

function Post({post}) {
    if (!post) return null;
    return (
        <div className="post">
            <img src={post.image_url||"https://tse2.mm.bing.net/th/id/OIP.anyP9qveveQJasZv8P3iYgHaE0?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"}
                alt="image" className="postImg" />
            <div className="postInfo">
                <div className="postCats">
                    {post.categorie.map((c)=>(
                        <span key={c.name} className="postCat">{c.name}</span>
                    ))}
                </div>
                <Link to={`/posts/${post._id}`} className="link">
                    <span className="postTitle">{post.title}</span>
                </Link>
                
                <hr />
                <span className="postDate">{new Date(post.createdAt).toDateString()}</span>
            </div>
            <p className="postDesc">{post.desc}
            </p>

        </div>
    );
}

export default Post;